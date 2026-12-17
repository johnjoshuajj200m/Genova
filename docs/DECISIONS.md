# Decisions — GENOVA

Architecture Decision Records (ADRs). Append-only; supersede with a new ADR.

## ADR-001 — Clean repository restart

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Start GENOVA as a completely new codebase. Do not reuse, copy or
import code from previous Genova repositories.

**Why:** Prior work must not constrain a clean modular architecture or brand
implementation.

## ADR-002 — Frontend toolchain

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Use React + TypeScript + Vite + Tailwind CSS v4, with Oxlint for
linting, Prettier for formatting, and Vitest + React Testing Library for tests.

**Why:** Matches the approved technology direction, keeps dependencies lean and
aligns with the Vite 8 scaffold defaults (Oxlint).

## ADR-003 — Modular monolith

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Organize the application as a modular monolith with `app`,
`components`, `features` and `lib` boundaries.

**Why:** Clear feature separation without premature microservice complexity.

## ADR-004 — Cloudflare deferred activation

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Prepare Cloudflare Workers/D1/R2 configuration examples only.
Do not install Wrangler yet, create resources, or activate paid plans without
explicit approval. Re-verify free-tier and billing constraints immediately before
activation.

**Why:** Avoid accidental billing and keep Milestone 0 focused on foundation.

## ADR-005 — Brand tokens as source of truth

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Encode approved colours and typography in Tailwind `@theme` tokens
and `src/lib/brand.ts`. Changes require an ADR.

**Why:** Prevents drift into unapproved palettes or generic AI visual defaults.

## ADR-006 — Oxlint instead of ESLint; Playwright deferred

**Date:** 2026-12-15  
**Status:** Accepted (pending explicit override)

**Context:** Original Milestone 0 direction called for linting/formatting and
listed Vitest, React Testing Library and Playwright. The Vite 8 React-TS
scaffold ships **Oxlint** (not ESLint). Playwright was not installed because
there is no multi-page product flow yet.

**Decision:**

1. **Keep Oxlint + Prettier now.** Do not add ESLint in this remediation pass.
2. **Do not install Playwright now.** Add it when routing/UI flows exist
   (recommended: Milestone 1 or immediately after), with at least one smoke E2E.
3. Revisit ESLint only if Oxlint blocks a required rule ecosystem; prefer a
   single linter to avoid duplicate noise.

**Why:** Matches “no unnecessary dependencies,” preserves a green local/CI
gate, and avoids placeholder E2E that would invent coverage.

## ADR-007 — CircleCI free-tier executor sizing

**Date:** 2026-12-15  
**Status:** Accepted (Node image superseded by ADR-008)

**Decision:** Use `circleci/node@7.1.0` and explicitly set `resource_class: medium`
(10 credits/min) instead of the orb default `large` (20 credits/min). Stay on
CircleCI Free until paid usage is approved.

**Why:** Free plan includes monthly credits with no card required (verified
2026-12-15 on circleci.com/pricing). Medium is sufficient for current verify
jobs and conserves credits.

## ADR-008 — Node.js 22.23.4 for local and CircleCI

**Date:** 2026-12-15  
**Status:** Accepted

**Context:** First remote CircleCI run failed starting Vitest forks:

`TypeError: Cannot read properties of undefined (reading 'bind')` in
`undici/lib/interceptor/decompress.js` (zstd path).

Verified chain: Vitest jsdom env → `jsdom@31.3.0` → `undici@8.14.1` with
`engines.node >= 22.19.0`. CI used Node **22.14.0**; local used **22.23.4**.

**Decision:**

1. Run CircleCI on `cimg/node:22.23.4` (available on Docker Hub).
2. Pin local expectation via `.nvmrc` `22.23.4`.
3. Declare `engines.node: ">=22.19.0"` in `package.json`.
4. Do not downgrade jsdom/undici or weaken tests to paper over the runtime gap.

**Why:** Satisfies Undici’s documented engine requirement, keeps local and CI
aligned, and fixes the observed remote failure without unrelated upgrades.

## ADR-009 — React Router for Milestone 1 shells

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Add `react-router-dom` (MIT, free) for public / reader / creator
route shells. No backend routing or auth guards.

**Why:** Milestone 1 requires multiple interfaces and navigation without inventing
a bespoke router. Free open-source dependency; no paid activation.

## ADR-010 — Approved logo artwork asset

**Date:** 2026-12-15  
**Status:** Superseded by ADR-011

**Decision:** Ship the supplied Genova logo JPG at `public/brand/genova-logo.jpg`.
Use the full lockup on the landing hero; crop the same file to the G mark in
navigation via CSS `object-cover` (no redesign / substitute logo).

## ADR-011 — Transparent PNG logo variants (design revision)

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Keep the original JPG as the source archive. Export genuine
transparent PNGs with alpha channel for production use:

- `public/brand/genova-logo.png` — full lockup (high-resolution)
- `public/brand/genova-logo-compact.png` — mark + wordmark for hero / tight layouts
- `public/brand/genova-mark.png` — G mark for nav / favicons

Do not recreate the logo as plain text. Do not leave an ivory rectangle behind
the artwork. Favicons derive from the transparent mark.

## ADR-012 — Authenticated product architecture before backend activation

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Document the authenticated Genova product (literary social +
publishing) and ship design-system **wireframes** under `/wireframes/*` before
implementing authentication or activating Cloudflare Workers/D1/R2.

**Why:**

- Separates product architecture from premature backend spend.
- Prevents fake client-only “auth”.
- Locks navigation, privacy (message requests), and module boundaries early.
- CircleCI must stay green between phases (KI-007 closed via pipeline #6).

**Follow-ups require explicit approval:** live auth, Worker API, D1 migrations,
R2 buckets, payments.

## ADR-013 — Illustrative preview sessions for member UI (no live auth)

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Ship production-quality auth UI and member/creator/admin shells
using an explicit **illustrative preview session** (`sessionStorage` + banner).
Do not activate Cloudflare Workers/D1/R2. Do not implement fake Google OAuth —
keep the control disabled and document requirements in `docs/AUTH_SETUP.md`.

**Why:** Delivers the literary social experience for design review while
honouring security policy (no client-trusted “logged in” claims).

**Exit:** Live auth still requires a later approved milestone.

## ADR-014 — Preview acknowledgement gate + Community ≠ Following

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:**

1. Validated `/signup` and `/login` forms write a pending preview profile and
   route to `/preview-ack`. Only an explicit “Enter illustrative preview
   session” action creates the `sessionStorage` preview session. Forms never
   claim a real account was created.
2. `/app` is literary discovery (shelves). `/app/community` is the open social
   feed. `/app/following` is personalized activity only. The two feeds must
   not be mixed.

**Why:** Keeps auth honesty and makes the member product feel like a coherent
literary social platform rather than one undifferentiated dashboard feed.

**Exit:** Unchanged — live auth / Workers still require approval.

## ADR-015 — Milestone 3 Workers + D1 scaffolding on free tier

**Date:** 2026-12-15  
**Status:** Accepted  
**Supersedes (partial):** ADR-004 deferred activation — scaffolding is now approved;
remote resource creation still requires authenticated Cloudflare access.

**Decision:**

1. Add a health-only Cloudflare Worker (`genova-api`) with Wrangler environments
   `dev` and `production`, each bound to a separate D1 database name
   (`genova-dev`, `genova-prod`).
2. Stay on **Workers Free** for Phase 1–2. Do not subscribe to Workers Paid and
   do not create R2 buckets in this boundary.
3. Ship versioned D1 SQL migrations in-repo; apply locally in CI/dev. Remote
   `d1 create` / remote migrate only after `wrangler login` and an inventory
   check for duplicate resources.
4. Live authentication remains deferred until the infrastructure/database
   milestone is reviewed and approved (Phases 3+).

**Why:** Milestone 3 authorizes real backend foundations without inventing
credentials, creating paid plans, or deleting unknown existing resources.

**Exit:** Stop before live auth; stop before remote D1 create if account access
is missing.

## ADR-016 — PBKDF2-SHA-256 for Workers Free password hashing (Milestone 3A)

**Date:** 2026-12-16  
**Status:** Accepted (amended — versioned hash format)

**Decision:**

1. Hash passwords with Web Crypto **PBKDF2-HMAC-SHA-256** at **100,000**
   iterations temporarily. Hosted Cloudflare Workers currently **reject**
   PBKDF2 iteration counts above 100,000 (`NotSupportedError`). OWASP recommends
   600,000 for PBKDF2-HMAC-SHA-256 — Genova is below that floor while the
   platform cap and Workers Free **10 ms CPU** limit remain.
2. Store a **versioned** `password_hash`:
   `pbkdf2-sha256$v1$<iterations>$<saltHex>$<hashHex>`.
   Verification reads algorithm/version/iterations from the stored string.
   Legacy `saltHex:hashHex` (implied 100k) remains verifiable.
3. `password_algo` column remains `pbkdf2-sha256` for indexing/docs; the
   versioned string is authoritative for work-factor upgrades.
4. **Do not deploy** identity hashing to production traffic until either the
   platform raises the PBKDF2 cap / CPU budget is validated on Paid, or an
   approved Argon2id path exists. The hashing code is deployed on
   `genova-api-dev` with authentication still disabled. Production Worker
   traffic remains unauthorized.

**Why:** Argon2id is preferred but impractical on Workers Free without paid WASM
CPU. Versioning the hash enables raising iterations (or switching algorithms)
without breaking existing accounts once the platform allows it.

**Exit:** Identity hashing remains blocked for production traffic until
approved. Frontend preview sessions are unchanged. Development Worker deploy
does not enable authentication or complete live session testing.

## ADR-017 — Isolated, guarded API Worker deployment configuration

**Date:** 2026-12-16  
**Status:** Accepted (implemented; `genova-api-dev` deployed; production Worker unchanged)

**Context:** The Worker `genova` is Git-connected to this repository. Root
`wrangler.jsonc` (ADR-015) had a deployable top-level `name`/`main`, so Git builds
(`npx wrangler deploy` from `/`) deployed the API source under `genova`
(Cloudflare overrides the name in Workers Builds). A manual `wrangler deploy`
without `-e` then created a top-level `genova-api` Worker with no D1 binding,
and `/health` falsely reported `d1: "bound"`.

**Decision:**

1. API config lives only in `workers/api/wrangler.jsonc`: explicit `dev`
   (`genova-api-dev`, D1 `genova-dev`) and `production` (`genova-api-production`,
   D1 `genova-prod`) environments; no top-level `name`, `main` or bindings.
2. Root `wrangler.jsonc` is a **non-deployable tripwire** (no name/entry/assets).
   Any config file at the root also stops Wrangler's autoconfig from detecting the
   Vite app and deploying it under the package name `genova`. It does not stop a
   deliberate `wrangler deploy <entry>` with explicit arguments.
3. Deploys go through `scripts/worker-deploy.mjs` using only the stable Wrangler
   CLI (no unstable APIs). The guard allows exactly the two Worker names and D1
   UUIDs, rejects `--name`/`-c`/`-e`/`--assets`, refuses CI/Git-build variables
   and `WRANGLER_CI_OVERRIDE_NAME`, requires `AUTH_ENABLED="false"`, and requires
   `GENOVA_CONFIRM_PRODUCTION=genova-api-production` for production.
4. Authentication is off by default (`AUTH_ENABLED`); auth routes fail closed
   (404 disabled, 503 no D1). `/health` verifies the real binding.
5. CircleCI tests and builds only; it never deploys and holds no Cloudflare
   credentials.
6. A local dry-run is a bundling/config check only, never proof of a remote deploy.

**Consequence:** If `genova` Git builds are ever re-enabled they must use a
dedicated SPA configuration approved separately; they will not find a deployable
root config.

## ADR-018 — Development preview API proxy (Pages Function, same-origin)

**Date:** 2026-12-17  
**Status:** Accepted (Preview proxy live; production Pages unchanged)

**Context:** The SPA (`genova-web.pages.dev`) and API Worker (`workers.dev`) are on
different public-suffix domains, so cookies would be third-party. Milestone 1A
verified that a Pages Function can forward same-origin `/api/*` to a Worker through
a service binding.

**Decision:**

1. `functions/api/[[path]].ts` forwards `/api` and `/api/*` to the service binding
   named `API`, stripping the `/api` prefix (`/api` -> `/`, `/api/auth/login` ->
   `/auth/login`). Method, headers, body and query string are preserved and the
   Pages host stays in the URL. The Worker's response (status, headers, every
   `Set-Cookie`, body) is returned untouched. Redirects are not followed.
2. The binding is configured **only in the Cloudflare dashboard, on the Preview
   environment**, pointing at `genova-api-dev`. It is not declared in any Wrangler
   file; the Pages project is not configured through Wrangler (a Pages Wrangler
   config would become the source of truth and lock dashboard settings).
3. Where `API` is missing (Production, or Preview before it is configured), the
   Function fails closed: `503 {"error":"service_unavailable"}`. A thrown binding
   call returns `502 {"error":"bad_gateway"}` with no details. Paths outside `/api`
   return `404` and never reach the Worker. It never falls back to a public URL.
4. `public/_routes.json` (copied into `dist`) is `include: ["/api/*"]`, so static
   assets never invoke the Function. `wrangler pages functions build` generates the
   same include list, and a test pins the file.
5. Not changed: the API Worker, its CORS, cookie `SameSite=None`, `AUTH_ENABLED`
   (still `"false"`), D1, production resources.

**Consequence:** A Pages deploy ships the Function to Production too (Pages deploys
one bundle per deployment), where `/api/*` returns 503 until a production binding is
approved. Same-origin cookies (`SameSite=Lax`), an Origin/CSRF check and the
frontend API client are later milestones.

**Current state (2026-12-17):** The Preview `API` binding is operational on
`https://api-proxy-test.genova-web.pages.dev`. Production Pages has no API
binding. The current production Pages deployment is unchanged and does not
include the Function, so `/api/*` there still returns SPA HTML. Later
milestones deployed Origin/JSON checks and development `SameSite=Lax` cookie
code to `genova-api-dev`. Authentication remains disabled. The SPA still uses
preview sessions.

## ADR-019 — Origin and JSON checks on authentication POSTs

**Date:** 2026-12-17  
**Status:** Accepted (deployed to `genova-api-dev`; authentication remains disabled)

**Context:** At the time of this decision, session cookies were still
`SameSite=None`. CORS does not stop a cross-site form or another
non-preflighted request from being sent with those cookies. The preview SPA
calls the API through the same-origin Pages Function, which forwards the
browser `Origin` header. ADR-022 later set development cookie `SameSite` to
`Lax`.

**Decision:**

1. After the auth gate, `POST /auth/register`, `POST /auth/login` and
   `POST /auth/logout` require an `Origin` header. The value must be a well-formed
   origin and an exact member of the same allow-list used for CORS
   (`CORS_ORIGINS`). Missing, `null`, malformed, wildcard and untrusted origins
   return `403 {"error":"forbidden_origin"}`.
2. Those requests must use `Content-Type: application/json` (an optional charset
   is allowed). Other types, including `text/plain` and form encodings, return
   `415 {"error":"unsupported_media_type"}` before the body is read.
3. The development allow-list keeps the approved localhost origins and adds
   `https://api-proxy-test.genova-web.pages.dev`. The production frontend origin
   is not added. Production `CORS_ORIGINS` stays empty.
4. While `AUTH_ENABLED` is not exactly `"true"`, these routes still return 404
   and the new checks do not run. `GET /me` and `/health` are unchanged.
5. Cookie `SameSite` is unchanged in this milestone.

**Consequence:** The checks are deployed on `genova-api-dev`. While
`AUTH_ENABLED` is not exactly `"true"`, live authentication POSTs still return
404 and the Origin/JSON checks are not reached.

## ADR-020 — Dummy password verification on login failure

**Date:** 2026-12-17  
**Status:** Accepted (deployed to `genova-api-dev`; authentication remains disabled)

**Context:** Login returned the generic error immediately when the account was
missing, suspended or deleted, and only then ran PBKDF2 for other failures. That
timing difference can reveal whether an email is registered.

**Decision:**

1. Every login that passes input validation runs `verifyPassword` once.
2. A missing account, or a stored value that is not a parseable password hash,
   is verified against a precomputed dummy hash. The dummy hash uses
   PBKDF2-SHA-256 at the current 100,000 iterations and the versioned format.
   It is not generated per request and is never stored in D1.
3. A suspended or deleted account with a parseable hash is verified against that
   stored hash, then rejected with the same generic error, even if the password
   matches.
4. `pending_verification` and `active` remain the only statuses that can create
   a session, matching the previous login rule.
5. The public failure stays `401 {"error":"Invalid email or password."}`.
6. Password-hashing parameters are unchanged.

**Limitations:** This removes the early return that skipped PBKDF2. It is not a
guarantee of constant time. D1 lookup time, a stored hash with a different
iteration count, session creation on success, Worker scheduling and the Workers
Free CPU limit can still differ. Unit tests show that derivation runs; they do
not measure response time.

## ADR-021 — Central API error boundary

**Date:** 2026-12-17  
**Status:** Accepted (deployed to `genova-api-dev`; authentication remains disabled)

**Decision:**

1. The Worker `fetch` handler catches unexpected exceptions from routing,
   including D1 failures that handlers rethrow.
2. Clients receive `500 {"error":"internal_server_error"}` with
   `Cache-Control: no-store`. The body does not include the exception message,
   stack, SQL text or internal paths.
3. CORS headers are applied to that 500 only for an allow-listed Origin.
   Untrusted origins receive no `Access-Control-Allow-Origin`.
4. Expected application errors keep their existing status codes and bodies:
   400, 401, 403, 404, 409 and 415.
5. Successful `OPTIONS` preflight stays `204` with the existing CORS headers.
6. Server logs record request id, method, route, error category and timestamp.
   They do not record exception messages, stacks, cookies, passwords or request
   bodies.

**Consequence:** The boundary is deployed on `genova-api-dev`. Production Worker
and Pages remain unchanged.

## ADR-022 — Host-prefixed session cookie and local same-origin proxy

**Date:** 2026-12-17  
**Status:** Accepted (cookie code deployed to `genova-api-dev`; live issuance untested)

**Decision:**

1. The session cookie name is `__Host-genova_session`. Issue and clear paths set
   `Path=/`, `HttpOnly`, `Secure`, no `Domain`, and the configured `SameSite`.
2. `SESSION_COOKIE_SAMESITE` accepts only the exact values `None`, `Lax` and
   `Strict`. Any other value fails closed with `500 internal_server_error` and
   sets no cookie.
3. Development Worker config uses `Lax`. Production config is not changed here;
   the intended production value is `Lax` after same-origin routing.
4. Vite proxies `/api` and `/api/*` to the development API Worker so local
   browser calls stay on the frontend origin. The Pages Function proxy and the
   Preview-only service binding are unchanged.
5. Authentication remains disabled. The cookie code is deployed on
   `genova-api-dev`, but live cookie issuance and logout were not tested.

## ADR-023 — Development Worker IP rate limiting

**Date:** 2026-12-17  
**Status:** Accepted (deployed to `genova-api-dev`; live 429 untested)

**Decision:**

1. Development Worker `genova-api-dev` binds `LOGIN_IP_LIMITER` (namespace
   `2101`, 10 requests / 60s) and `REGISTER_IP_LIMITER` (namespace `2102`,
   5 requests / 60s). Production config declares no rate-limit bindings.
2. The limiter key is only Cloudflare `CF-Connecting-IP`. `X-Forwarded-For` is
   ignored.
3. Login and registration limits run after the auth gate and Origin/JSON checks,
   and before JSON parsing or password hashing.
4. An exceeded limit returns `429 {"error":"rate_limited"}`. A missing or
   invalid IP, a missing binding, or a limiter error returns
   `503 {"error":"service_unavailable"}`. Both responses use
   `Cache-Control: no-store` and do not expose the IP, limiter key or internal
   error.
5. While `AUTH_ENABLED` is not exactly `"true"`, authentication routes still
   return 404 and the limiter is not invoked.
6. The two namespace IDs differ in source. Account-wide uniqueness across the
   Cloudflare account remains unverified, because no supported read-only
   namespace inventory exists.

**Consequence:** Bindings are live on `genova-api-dev` version
`4c763cc5-d4d6-43e3-9e09-254a9d053814`. Live 429 behaviour remains untested
while authentication is disabled. Limits stay approximate and location-local.
