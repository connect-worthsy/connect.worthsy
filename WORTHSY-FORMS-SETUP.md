# WORTHSY form submission setup

The Career and Contact/Enquiry forms post to the Supabase Edge Function
`worthsy-form-submit`. The function validates the fields and stores each
submission in `public.worthsy_form_submissions` with row-level security enabled.
Public browser clients cannot read or write this table directly.

## Google Sheets delivery

The existing Apps Script in `Code.gs` writes to the spreadsheet configured
there, using these tabs:

- `Career Applications`
- `Private Inquiries`

To enable the mirror from Supabase, add the deployed Apps Script Web App URL
as an Edge Function secret named:

`WORTHSY_GOOGLE_SHEETS_WEBHOOK_URL`

The URL is the Apps Script Web App URL ending in `/exec`. Deploy the Apps Script
to execute as the spreadsheet owner and allow the web app to receive requests.
The Edge Function posts URL-encoded form fields, including `form_type`, which
matches the existing `doPost(e)` handler.

Without this secret, submissions are still safely stored in Supabase and their
`sheet_sync_status` remains `pending`. Once the secret is configured, new
submissions are mirrored to the matching sheet tab and marked `synced`.
