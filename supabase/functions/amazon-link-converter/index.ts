import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const allowedOrigins = new Set(["https://worthsy.in", "https://www.worthsy.in", "https://connect-worthsy.github.io"]);
const affiliateTag = "worthsy0d-21";
const json = (status: number, body: Record<string, unknown>, origin: string) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": allowedOrigins.has(origin) ? origin : "https://www.worthsy.in",
      "Access-Control-Allow-Headers": "content-type",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Vary": "Origin"
    }
  });

function findAsin(url: URL): string | null {
  const path = decodeURIComponent(url.pathname || "");
  const patterns = [
    /\/dp\/([A-Z0-9]{10})(?:[/?]|$)/i,
    /\/gp\/(?:product|aw\/d)\/([A-Z0-9]{10})(?:[/?]|$)/i,
    /\/exec\/obidos\/ASIN\/([A-Z0-9]{10})(?:[/?]|$)/i,
    /\/product\/([A-Z0-9]{10})(?:[/?]|$)/i
  ];
  for (const pattern of patterns) {
    const match = path.match(pattern);
    if (match) return match[1].toUpperCase();
  }
  for (const key of ["asin", "pd_rd_i", "ASIN"]) {
    const value = url.searchParams.get(key);
    if (value && /^[A-Z0-9]{10}$/i.test(value)) return value.toUpperCase();
  }
  return null;
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") || "";
  if (req.method === "OPTIONS") return json(200, { ok: true }, origin);
  if (req.method !== "POST") return json(405, { ok: false, error: "Use POST." }, origin);
  if (origin && !allowedOrigins.has(origin)) return json(403, { ok: false, error: "Origin not allowed." }, origin);

  try {
    const body = await req.json();
    const raw = String(body.url || "").trim();
    if (!raw || raw.length > 2048) return json(400, { ok: false, error: "Paste a valid Amazon India product URL." }, origin);
    let input: URL;
    try { input = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw); }
    catch { return json(400, { ok: false, error: "That URL is not valid. Paste the full Amazon product link." }, origin); }

    const host = input.hostname.toLowerCase().replace(/^www\./, "");
    if (host !== "amazon.in" && host !== "amzn.in") {
      return json(400, { ok: false, error: "Only Amazon India product links (amazon.in or amzn.in) are supported." }, origin);
    }

    let finalUrl = input;
    let asin = findAsin(input);
    let pageTitle = "";
    if (!asin || host === "amzn.in") {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 9000);
        const response = await fetch(input.toString(), {
          method: "GET",
          redirect: "follow",
          signal: controller.signal,
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
            "Accept-Language": "en-IN,en;q=0.9"
          }
        });
        clearTimeout(timeout);
        const resolved = new URL(response.url || input.toString());
        const resolvedHost = resolved.hostname.toLowerCase().replace(/^www\./, "");
        if (resolvedHost === "amazon.in") {
          finalUrl = resolved;
          asin = asin || findAsin(resolved);
          if (response.ok) {
            const html = (await response.text()).slice(0, 1500000);
            const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
            const ogMatch = html.match(/<meta[^>]+(?:property|name)=["']og:title["'][^>]+content=["']([^"']+)["']/i)
              || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']og:title["']/i);
            pageTitle = (ogMatch?.[1] || titleMatch?.[1] || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/\s*:\s*Amazon\.in.*$/i, "").trim().slice(0, 140);
          }
        }
      } catch (error) {
        console.warn("Amazon redirect lookup did not complete:", error);
      }
    }

    if (!asin) return json(422, { ok: false, error: "Amazon did not expose a product ASIN for this link. Open the product on Amazon.in and copy its full product URL." }, origin);
    const affiliateUrl = "https://www.amazon.in/dp/" + asin + "?tag=" + affiliateTag;
    return json(200, { ok: true, asin, affiliateUrl, productName: pageTitle || "" }, origin);
  } catch (error) {
    console.error("Converter error:", error);
    return json(500, { ok: false, error: "The WORTHSY converter is temporarily unavailable. Please try again." }, origin);
  }
});