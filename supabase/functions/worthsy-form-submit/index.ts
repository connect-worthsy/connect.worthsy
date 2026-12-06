import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = new Set(["https://worthsy.in", "https://www.worthsy.in"]);
const headersFor = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://www.worthsy.in",
  "Access-Control-Allow-Headers": "content-type, apikey, authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});
const json = (body: unknown, status: number, headers: Record<string,string>) =>
  new Response(JSON.stringify(body), { status, headers: { ...headers, "Content-Type": "application/json" } });
const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);
const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  const cors = headersFor(origin);
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, cors);
  if (origin && !allowedOrigins.has(origin)) return json({ error: "Origin not allowed" }, 403, cors);

  try {
    const body = await req.json();
    const formType = clean(body.form_type, 20).toLowerCase();
    const raw = body.fields && typeof body.fields === "object" ? body.fields : body;
    if (clean(raw._honey, 200)) return json({ ok: true }, 200, cors);
    if (formType !== "career" && formType !== "inquiry") return json({ error: "Invalid form type" }, 400, cors);

    const payload: Record<string,string> = {
      name: clean(raw.name, 120),
      email: clean(raw.email, 254).toLowerCase(),
    };
    if (formType === "career") {
      payload.phone = clean(raw.phone, 40);
      payload.location = clean(raw.location, 120);
      payload.role = clean(raw.role, 120);
      payload.resume_link = clean(raw.resume_link, 500);
      payload.message = clean(raw.message, 3000);
      if (!payload.name || !payload.role) return json({ error: "Please complete your name and role." }, 400, cors);
      if (payload.resume_link && !/^https?:\/\//i.test(payload.resume_link)) return json({ error: "Resume link must start with http:// or https://." }, 400, cors);
    } else {
      payload.asset = clean(raw.asset, 160);
      payload.message = clean(raw.message, 4000);
      if (!payload.name || !payload.asset || !payload.message) return json({ error: "Please complete all required enquiry fields." }, 400, cors);
    }
    if (!emailOk(payload.email)) return json({ error: "Please enter a valid email address." }, 400, cors);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceKey) throw new Error("Supabase server configuration is missing.");
    const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
    const { data: saved, error: insertError } = await admin.from("worthsy_form_submissions")
      .insert({ form_type: formType, payload, sheet_sync_status: "pending" })
      .select("id").single();
    if (insertError) throw insertError;

    const sheetUrl = Deno.env.get("WORTHSY_GOOGLE_SHEETS_WEBHOOK_URL");
    if (!sheetUrl) {
      return json({ ok: true, saved: true, sheets_synced: false }, 200, cors);
    }

    try {
      const form = new URLSearchParams({ form_type: formType, ...payload });
      const sheetResponse = await fetch(sheetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: form.toString(),
        redirect: "follow",
      });
      if (!sheetResponse.ok) throw new Error("Google Sheets endpoint returned HTTP " + sheetResponse.status);
      await admin.from("worthsy_form_submissions").update({
        sheet_sync_status: "synced",
        sheet_synced_at: new Date().toISOString(),
        sheet_error: null
      }).eq("id", saved.id);
      return json({ ok: true, saved: true, sheets_synced: true }, 200, cors);
    } catch (_sheetError) {
      await admin.from("worthsy_form_submissions").update({
        sheet_sync_status: "failed",
        sheet_error: "Google Sheets delivery failed"
      }).eq("id", saved.id);
      return json({ ok: true, saved: true, sheets_synced: false }, 200, cors);
    }
  } catch (_error) {
    return json({ error: "We could not submit your form right now. Please try again." }, 500, cors);
  }
});
