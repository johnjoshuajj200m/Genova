# Authentication setup — GENOVA

**Status:** Milestone 3A identity API implemented in Worker **source** (local tests).
Not deployed. SPA still uses preview sessions only.

Do not put secrets in `VITE_*` variables.

## Current product behaviour

- `/signup` and `/login` (SPA) still validate in the browser and open an
  **illustrative preview session** via `/preview-ack`.
- The “Continue with Google” control remains **disabled**.
- No emails are sent.
- Worker code exposes identity routes documented below, but they are **off by
  default**: `AUTH_ENABLED="false"` in `workers/api/wrangler.jsonc` (both
  environments), and the deploy guard refuses configs with it set to anything
  else. When disabled the routes return 404; when enabled but D1 is missing they
  return 503. `/health` reports `auth: disabled|enabled` and `d1: bound|missing`
  (503 when missing).

## Milestone 3A Worker endpoints (local / undeployed)

| Method | Path             | Purpose                                                   |
| ------ | ---------------- | --------------------------------------------------------- |
| POST   | `/auth/register` | Create user + profile + `member` role; set session cookie |
| POST   | `/auth/login`    | Verify password; set session cookie                       |
| POST   | `/auth/logout`   | Revoke session; clear cookie                              |
| GET    | `/me`            | Authenticated profile + **DB-derived** roles              |

Passwords: Web Crypto PBKDF2-SHA-256 at **100,000** iterations (temporary;
ADR-016). Stored as `pbkdf2-sha256$v1$<iterations>$<saltHex>$<hashHex>`;
legacy `salt:hash` still verifies. **Below OWASP 600k** because hosted Workers
cap PBKDF2 iterations at 100k and Workers Free CPU is 10 ms/request.

**Deployment restriction:** Identity routes are for local/tests until hashing
limits are upgraded or explicitly accepted for a controlled deploy. Do not point
production traffic at this KDF without approval.

Sessions: opaque token cookie; only SHA-256 token hashes in D1. Cookie:
`HttpOnly; Secure; SameSite=None`.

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
