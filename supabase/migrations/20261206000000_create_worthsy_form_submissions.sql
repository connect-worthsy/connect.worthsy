create table if not exists public.worthsy_form_submissions (
  id uuid primary key default gen_random_uuid(),
  form_type text not null check (form_type in ('career','inquiry')),
  payload jsonb not null,
  sheet_sync_status text not null default 'pending'
    check (sheet_sync_status in ('pending','synced','failed')),
  sheet_synced_at timestamptz,
  sheet_error text,
  created_at timestamptz not null default now()
);

alter table public.worthsy_form_submissions enable row level security;
revoke all on table public.worthsy_form_submissions from anon, authenticated;
grant all on table public.worthsy_form_submissions to service_role;
