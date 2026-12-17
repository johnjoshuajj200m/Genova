# Security Policy — GENOVA

## Principle

Privacy and safety are fundamental. Genova serves a potentially vulnerable
community. **Never assume frontend restrictions provide security.**

## Requirements (architecture baseline)

- Pseudonymous public identities
- Private profile settings and protected personal information
- Server-side authorization on every privileged API
- Secure sessions (HttpOnly / Secure / SameSite cookies)
- Rate limiting on auth, messaging, posting, reporting
- Account deletion
- Blocking and reporting
- Moderation tooling
- Secure file access (no open private R2 buckets)

## Current baseline (development Worker deployed; authentication disabled)

- Secrets are not embedded in frontend source.
- `.env` files and `.dev.vars` are gitignored; `.env.example` contains non-secret placeholders only.
- Worker config lives in `workers/api/wrangler.jsonc` (ADR-015, ADR-017). Auth routes fail closed: 404 unless `AUTH_ENABLED` is exactly `"true"` (set `"false"` in both environments), 503 when D1 is missing. A stray top-level `genova-api` Worker (no D1) exists from an earlier mistaken deploy; it is not modified here.
- Development Worker `genova-api-dev` is deployed with D1 `genova-dev`.
  Identity, cookie, Origin/JSON, error-boundary and rate-limit code is live
  there. Authentication remains disabled. Session issuance and logout were not
  live-tested.
- Login and registration IP rate-limit bindings are deployed on
  `genova-api-dev`. Live 429 behaviour was not tested, because disabled auth
  routes return 404 before the limiter runs. Account-wide uniqueness of
  namespaces `2101` and `2102` remains unverified.
- Preview Pages API binding is operational. Production Pages has no API
  binding. Production Worker and D1 remain unchanged.
- D1 schema migration `0001_init.sql` is applied locally in verify and on remote
  **`genova-dev` only**. `genova-prod` remains unmigrated until approved.
- No live authentication. Member UI still uses labelled **illustrative preview sessions**
  (ADR-013/014). Google OAuth remains disabled (`docs/AUTH_SETUP.md`).
- Admin console UI does not grant privileges; `user_roles` is server-trusted only.
- R2 is not activated; `media_objects` reserves private-by-default metadata.
- CircleCI must stay green; do not store production secrets in CI yet.

## Authentication & sessions

1. Passwords hashed on the server with **PBKDF2-SHA-256** at **100k iterations**
   (temporary). Format:
   `pbkdf2-sha256$v1$<iterations>$<saltHex>$<hashHex>` (ADR-016). Verification
   uses the **stored** iteration count. Legacy `salt:hash` remains accepted.
2. **Security limitation:** 100k is below OWASP’s 600k PBKDF2-HMAC-SHA-256
   recommendation; hosted Workers currently cap PBKDF2 at 100k, and Workers Free
   has a **10 ms CPU** limit that may not absorb stronger KDFs. Prefer Argon2id
   or a higher PBKDF2 work factor when the platform/plan allows.
3. **Deployment restriction:** Do not serve production auth traffic on this KDF
   until the limitation is accepted explicitly or upgraded.
4. Opaque session tokens in `__Host-genova_session` cookies (`Path=/`,
   `HttpOnly`, `Secure`, no `Domain`); only SHA-256 token hashes stored in
   `sessions`. `SameSite` comes from `SESSION_COOKIE_SAMESITE` and must be
   exactly `None`, `Lax` or `Strict`. Development Worker config uses `Lax`.
   Authentication POSTs also require an exact allow-listed `Origin` and
   `Content-Type: application/json` (ADR-019). CORS and `SameSite` alone are not
   treated as CSRF protection. Cookie code is deployed on `genova-api-dev`.
   Live cookie issuance and logout were not tested.
5. Email verification before elevated social/publishing powers (delivery not in 3A).
6. Password reset token tables exist; reset/email flows not activated in 3A.
7. Neutral login failures (`Invalid email or password.`) to reduce enumeration.
   Unknown, suspended and otherwise ineligible logins still run password
   verification, using a precomputed dummy hash when no usable stored hash
   exists (ADR-020). This narrows a timing oracle; it is not constant-time.
8. Roles from `user_roles` only — never from client headers/body.
9. Unexpected API failures return a generic 500. Logs record request id, method,
   route, error category and timestamp, without exception messages, cookies,
   passwords or request bodies (ADR-021).
10. Development login and registration are IP-limited after the auth gate
    (ADR-023). Bindings are live on `genova-api-dev`. Live 429 behaviour was
    not tested while authentication is disabled. Messaging, posting and
    reporting limits are not implemented.

## Authorization

- Enforce on Workers for every mutation and private read.
- Public catalogue DTOs are allow-listed field sets.
- Creator actions require ownership (or delegated role).
- Message delivery requires an accepted request or existing thread.
- Blocks suppress visibility and messaging in both directions as designed.

## Data exposure rules

| Data                        | Public API  | Owner API    | Moderator  |
| --------------------------- | ----------- | ------------ | ---------- |
| Handle / public bio         | Yes*        | Yes          | Yes        |
| Email                       | Never       | Yes          | Limited    |
| Password hashes             | Never       | Never        | Never      |
| Reading progress            | Per setting | Yes          | No         |
| Message contents            | Never       | Participants | Audit only |
| Reports (reporter identity) | Never       | Never        | Yes        |

\*Subject to profile visibility.

## Messaging privacy

Private messaging uses **message requests**. A user must not enter another
user’s private inbox without permission.

## Media

- Upload grants are authenticated and short-lived.
- Download paths check entitlement/visibility before signed URL or proxy.
- Avatars/covers intended as public still go through controlled URLs.

## Abuse & safety

- Development auth IP limits are deployed on `genova-api-dev` and are not
  live-tested for 429 responses. Rate limits on post, comment, reaction,
  message request and report remain outstanding.
- Block lists enforced server-side.
- Reports create moderation queue items; retain audit trail.
- Threat-relevant decisions recorded in `docs/DECISIONS.md`.

## Rules for contributors and AI agents

1. Never commit API keys, tokens, private keys or production credentials.
2. Never put privileged credentials in `VITE_*` variables.
3. Prefer least privilege for Worker bindings and tokens.
4. Do not implement fake authentication that stores “logged in” only in the client.
5. Do not claim a security feature complete until tested.
6. Treat unresolved security defects as blockers in `docs/KNOWN_ISSUES.md`.

## Incident posture (future)

When auth and user data exist, define reporting, rotation and disclosure steps.
Until then, any credential exposure must be rotated immediately and recorded.
