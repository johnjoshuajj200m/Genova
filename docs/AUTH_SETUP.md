# Authentication setup — GENOVA

**Status:** Identity API code is deployed to development Worker `genova-api-dev`.
Authentication remains disabled (`AUTH_ENABLED="false"`). The SPA still uses
preview sessions only. Live session issuance and logout were not tested.

Do not put secrets in `VITE_*` variables.

## Current product behaviour

- `/signup` and `/login` (SPA) still validate in the browser and open an
  **illustrative preview session** via `/preview-ack`.
- The “Continue with Google” control remains **disabled**.
- No emails are sent.
- Worker identity routes are deployed on `genova-api-dev` and remain **off**:
  `AUTH_ENABLED="false"` in `workers/api/wrangler.jsonc` (both environments),
  and the deploy guard refuses configs with it set to anything else. When
  disabled the routes return 404; when enabled but D1 is missing they return 503. `/health` reports `auth: disabled|enabled` and `d1: bound|missing`
  (503 when missing). Live `/health` on `genova-api-dev` reports
  `auth: disabled` and `d1: bound`.
- Preview `https://api-proxy-test.genova-web.pages.dev` reaches that Worker
  through the Pages `API` binding. Production Pages has no API binding.
  Production Worker `genova-api-production` and D1 `genova-prod` are unchanged.

## Identity Worker endpoints (deployed on `genova-api-dev`; authentication disabled)

| Method | Path             | Purpose                                                   |
| ------ | ---------------- | --------------------------------------------------------- |
| POST   | `/auth/register` | Create user + profile + `member` role; set session cookie |
| POST   | `/auth/login`    | Verify password; set session cookie                       |
| POST   | `/auth/logout`   | Revoke session; clear cookie                              |
| GET    | `/me`            | Authenticated profile + **DB-derived** roles              |

While authentication is disabled, these routes return 404 on the live
development Worker. Session issuance and logout are covered by local tests
only and were not live-tested.

Passwords: Web Crypto PBKDF2-SHA-256 at **100,000** iterations (temporary;
ADR-016). Stored as `pbkdf2-sha256$v1$<iterations>$<saltHex>$<hashHex>`;
legacy `salt:hash` still verifies. **Below OWASP 600k** because hosted Workers
cap PBKDF2 iterations at 100k and Workers Free CPU is 10 ms/request.

**Deployment restriction:** Do not point production traffic at this KDF without
approval. The development Worker deploy does not enable authentication or
authorize production use.

Sessions: opaque token cookie; only SHA-256 token hashes in D1. Cookie name:
`__Host-genova_session`, with `Path=/`, `HttpOnly`, `Secure`, no `Domain`, and
`SameSite` from `SESSION_COOKIE_SAMESITE`. Only the exact values `None`, `Lax`
and `Strict` are accepted. Development Worker config uses `Lax`. Production
Worker config is unchanged. Clearing a cookie repeats the same name and
attributes with `Max-Age=0`. The cookie code is deployed on `genova-api-dev`.
Live cookie issuance and logout were not tested.

When authentication is enabled, `POST /auth/register`, `/auth/login` and
`/auth/logout` require an exact allow-listed `Origin` and
`Content-Type: application/json` (ADR-019). A rejected origin returns 403; an
unsupported content type returns 415. The development allow-list is the
localhost origins plus `https://api-proxy-test.genova-web.pages.dev`. The
production frontend origin is not included yet. These checks are deployed on
`genova-api-dev`. While authentication is disabled they are not reached,
because the routes return 404 first.

Login always runs password verification after input validation, including for
unknown, suspended and deleted accounts (ADR-020). Failures share one public
error. The dummy hash is precomputed, uses the current 100,000-iteration
PBKDF2 parameters, and is never stored as a user credential. Timing
equalization is partial: it is not a constant-time guarantee.

Development Worker `genova-api-dev` also binds login and registration IP rate
limits (ADR-023): `LOGIN_IP_LIMITER` namespace `2101` (10 requests / 60s) and
`REGISTER_IP_LIMITER` namespace `2102` (5 requests / 60s), keyed only on
`CF-Connecting-IP`. Account-wide uniqueness of those namespace IDs remains
unverified. While authentication is disabled the limiter is not invoked, so
live 429 behaviour was not tested.

## Required for real email/password auth

1. Authenticated Cloudflare account + remote D1 `genova-dev` / `genova-prod` created
   (see `docs/INFRASTRUCTURE_PLAN.md`).
2. Explicit approval to proceed past the infrastructure/database milestone boundary.
3. Worker identity module: register, login, Argon2id (or equivalent) password hashing.
4. HttpOnly / Secure / SameSite session cookies issued by the Worker.
5. D1 tables from `0001_init.sql` (`users`, `user_profiles`, `sessions`, token tables).
6. Transactional email provider for verification and password reset.
7. Frontend talks only to the Worker API — never stores session tokens in `localStorage`.

Items 1, 2 and 5 are in place for development. Identity routes and cookie code
exist on `genova-api-dev`, with authentication still disabled. Email delivery
and SPA cutover remain outstanding. Live session issuance is not yet tested.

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
