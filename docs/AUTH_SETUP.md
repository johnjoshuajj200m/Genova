# Authentication setup — GENOVA

**Status:** Not activated. UI preview only. Infrastructure scaffolding in progress (ADR-015).

This document lists what is required before Google OAuth or email/password
sessions can work. Do not put secrets in `VITE_*` variables.

## Current product behaviour

- `/signup` and `/login` validate forms in the browser.
- Successful validation opens an **illustrative preview session** (`sessionStorage`)
  via `/preview-ack`.
- The “Continue with Google” control is **disabled** until the items below exist.
- No passwords are hashed or stored. No emails are sent.
- Worker health endpoint reports `auth: not_activated`.

## Required for real email/password auth

1. Authenticated Cloudflare account + remote D1 `genova-dev` / `genova-prod` created
   (see `docs/INFRASTRUCTURE_PLAN.md`).
2. Explicit approval to proceed past the infrastructure/database milestone boundary.
3. Worker identity module: register, login, Argon2id (or equivalent) password hashing.
4. HttpOnly / Secure / SameSite session cookies issued by the Worker.
5. D1 tables from `0001_init.sql` (`users`, `user_profiles`, `sessions`, token tables).
6. Transactional email provider for verification and password reset.
7. Frontend talks only to the Worker API — never stores session tokens in `localStorage`.

## Required for Google OAuth

1. Google Cloud project with OAuth 2.0 **Web** client.
2. Authorized redirect URI pointing at the **Worker** callback route
   (e.g. `https://api.example.com/auth/google/callback`) — not a public SPA secret.
3. Secrets stored as Worker secrets (examples — names TBD at activation):
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `SESSION_SECRET`
4. Worker exchanges the authorization code server-side, creates/links an account,
   sets the session cookie.
5. Frontend “Continue with Google” becomes an ordinary link/button to the Worker
   start URL — only after the above is live and tested.

## Remember me

In the preview UI, “Remember me” stores the email in `localStorage` for convenience.
On the live API, remember-me must mean a longer-lived **server** session (or refresh
rotation), never a client-trusted login flag.

## Related

- ADR-012 / ADR-013 in `docs/DECISIONS.md`
- `docs/SECURITY_POLICY.md`
- `docs/PRODUCT_ARCHITECTURE.md`
