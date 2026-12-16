# Daily Progress — GENOVA

## 2026-12-16 — Deployment configuration repair (local, uncommitted)

### Incident (record)

- The Cloudflare Worker `genova` is Git-connected to this repository (Workers Builds, `npm run build` then `npx wrangler deploy` from `/`). Earlier notes saying `genova` was "untouched" were **wrong**.
- Root `wrangler.jsonc` (added in `6e41cc8`) had a deployable top-level `name`/`main`, so Git builds deployed the API source under the Worker name `genova` (name overridden by Cloudflare). Auto-builds for `genova` were then disabled manually in the dashboard.
- A later manual `wrangler deploy` (no `-e`) created a stray top-level Worker `genova-api` with **0 D1 bindings**; `/health` still said `"d1":"bound"` (hardcoded). It has not been modified or deleted.

### Repair (ADR-017)

- API config moved to `workers/api/wrangler.jsonc`: only explicit `dev` / `production` environments; no top-level `name`/`main`/bindings. `dev` binds `DB` to `genova-dev` (`9b1d1da9-…`). UUIDs unchanged.
- Root `wrangler.jsonc` is now a non-deployable tripwire (also stops Wrangler auto-configuring this Vite project under the name `genova`).
- `AUTH_ENABLED="false"` in both environments; auth routes return 404 unless it is exactly `"true"`, and 503 when D1 is missing. `/health` checks the real `env.DB` and returns 503 when absent.
- `scripts/worker-deploy.mjs` + `scripts/worker-guard.mjs`: only `genova-api-dev` / `genova-api-production`; no `--name`; refuses CI/Git-build env; production needs an explicit confirmation variable.
- A local dry-run (`npm run worker:dry-run`) proves bundling and config only. It does **not** prove a remote deploy would succeed.
- No deploy, no remote D1 writes, no migrations, no `genova-prod` access, no change to `genova` or `genova-api`.

### STOP

Await review before commit/push. Deploying `genova-api-dev` needs separate approval.

## 2026-12-16 — Milestone 3A: identity foundation (local, uncommitted)

### Implemented (Worker source only)

- PBKDF2-SHA-256 password hashing (ADR-016); opaque hashed sessions; secure cookies.
- Endpoints: `POST /auth/register|login|logout`, `GET /me`.
- CORS allow-list via `CORS_ORIGINS`; roles from `user_roles` only.
- Tests: 44 total passing under `npm run verify` (identity unit + integration).
- No deploy, no remote migrate, no SPA auth cutover, no schema migration.

### STOP

Await approval before commit/push/deploy.

## 2026-12-16 — Milestone 4: remote `genova-dev` migration verified

### Remote schema

- `0001_init.sql` applied on `genova-dev` (`9b1d1da9-6536-4104-afae-e6cae24a85c8`) at `2026-12-16 00:12:12`.
- Migration list: no pending migrations.
- Application tables: **22/22** present; named indexes present; `PRAGMA foreign_key_check` clean; row counts empty.
- `genova-prod` not migrated. No Worker deploy. Existing Worker `genova` untouched.

### Docs / CI

Documentation updated after verification; local `npm run verify` then push — record CircleCI below when green.

### STOP

Await approval before `genova-prod` migration or live authentication.

## 2026-12-15 — Milestone 3 Phase 1–2 (Workers + D1 schema)

### Audit

- No prior Cloudflare resources from this repo; Wrangler was not a dependency.
- `npx wrangler whoami` → **not authenticated** (remote create blocked).
- Free-tier posture documented in `docs/INFRASTRUCTURE_PLAN.md` (Workers Free; no Paid; no R2 yet).

### Phase 1 (`6e41cc8`, CircleCI **#19** success)

- Health-only `workers/api`, `wrangler.jsonc` env.dev / env.production, ADR-015.
- Local verify includes worker typecheck + dry-run.

### Phase 2 (`897f67b`, CircleCI **#20** success)

- `workers/api/migrations/0001_init.sql` — identity, catalogue, social, messaging, safety tables.
- Local `npm run db:migrate:local` applied successfully (56 statements).
- Schema docs + security notes updated.

### STOP

Await review + `wrangler login` before remote D1 create and before live authentication.

## 2026-12-15 — Member experience refinement (shell → discovery → social → library)

### Completed (incremental, each with remote CircleCI green)

1. **Shell/nav** (`abb5c73`, pipeline **#11**): Community + Settings routes, icon chrome, mobile bottom nav (Home / Discover / Community / Bookshelf / Profile).
2. **Home discovery** (`89c3435`, pipeline **#12**): Cover shelves + six new sample covers.
3. **Community / Following** (`b589189`, pipeline **#13**): Separate social feed vs personalized activity.
4. **Bookshelf / reader** (`ae12b6b`, pipeline **#14**): Library tabs, progress, chapter reader.
5. **Search polish** (`bbadc40`, pipeline **#15**): Unified search results; Discover/Profile/Groups polish.
6. **Preview ack** (`dd738ad`, pipeline **#16**): `/preview-ack` after signup/login validation; honesty banner on auth layouts.

### Verification (local, final feature commit)

```text
npm run verify → exit 0 (14 test files / 23 tests)
```

Public landing unchanged. No Workers/D1/R2/live auth.

### Screenshots

`docs/screenshots/m2-*` — home, community, following, bookshelf, reader, signup, mobile.

Docs closeout commit `36761cf` — CircleCI pipeline **#17** **success**. **STOP**.

## 2026-12-15 — Milestone 2 UI: auth + illustrative member experience (1A)

### Completed

- Editorial `/signup`, `/login`, `/recover`, `/verify-email`, `/onboarding`.
- Disabled Google button + `docs/AUTH_SETUP.md`; ADR-013 preview sessions.
- Member shell (desktop + mobile), feed, discover, bookshelf, following, groups,
  messages, notifications, profile.
- Creator studio upgrades; separate `/admin` console UI with server-role disclaimer.
- Public landing preserved; header CTAs → Sign up / Log in.

### Verification (local)

```text
npm run format:check  → pass
npm run lint          → pass (1 oxlint refresh warning)
npm run typecheck     → pass
npm run test          → 9 files / 14 tests passed
npm run build         → pass
npm run verify        → exit 0
```

Remote: CircleCI pipeline **#9** on `134bf7c` — **success**. **STOP**.

## 2026-12-15 — CircleCI pipeline #5 recovery (Phase 1)

### Investigation (actual)

- Pipeline **#5** / job `verify` / commit `d4966b3` **failed**.
- Previous success: pipeline **#4** on `4060588`.
- Failed step: **Format check** (`npm run format:check`), exit 1.
- Log evidence: Prettier warned on `docs/screenshots/README.md` only.
- Install, lint, typecheck, test, and build did not run after the format failure.

### Repair

- Reformatted screenshot README; local `npm ci` + `npm run verify` green.
- Documented as KI-007 in `docs/KNOWN_ISSUES.md` / `docs/CI_GITHUB_STATUS.md`.
- Pushed `3b65640` (design revision + format fix).

### Remote verification (actual)

- Pipeline **#6** on `3b65640`: workflow `continuous-integration` **success**
- Job `verify`: **success**
- GitHub status `ci/circleci: verify`: **success**
- KI-007 closed

Phase 2 (authenticated product architecture) authorized after this green result.

## 2026-12-15 — Phase 2 authenticated product architecture

### Completed (in progress toward remote checkpoint)

- Added `docs/PRODUCT_ARCHITECTURE.md`, `USER_FLOWS.md`, `ROUTE_MAP.md`.
- Updated `DATABASE_SCHEMA.md`, `SECURITY_POLICY.md`, `ARCHITECTURE.md`, ADR-012.
- Shipped design-system wireframes at `/wireframes/*` (auth + desktop/mobile dashboards).
- No live authentication; forms disabled / non-submitting.
- Local `npm run verify` green (8 tests).
- Pushed `74fee81`; CircleCI pipeline **#7** `verify` **success**.
- **STOP** — await approval before live auth / Workers.

## 2026-12-15 — Milestone 1 design revision (visual acceptance)

### Completed

- Transparent PNG logo export with alpha (`genova-logo.png`, `genova-logo-compact.png`,
  `genova-mark.png` + favicons); verified on checkerboard; ivory rectangle removed.
- Six original fictional covers + author portraits + hero/community/studio visuals.
- Landing redesigned as editorial full-bleed hero; explore/reader/studio upgraded.
- Copy rewritten for a literary publishing voice; sample content clearly labelled.
- Brand colours and Playfair Display / Inter preserved (ADR-011).
- Acceptance screenshots: `docs/screenshots/m1r-*.png`.
- Docs checkpoint updated; Milestone 2 not started.

### Verification (actual)

```text
npm run format:check  → pass
npm run lint          → pass
npm run typecheck     → pass
npm run test          → 5 files / 7 tests passed
npm run build         → pass
npm run verify        → exit 0
```

### Remains

- Await visual approval. Do not begin Milestone 2.

## 2026-12-15 — Milestone 1 visual foundation & shells

### Completed

- Integrated approved Genova logo (`public/brand/genova-logo.jpg`).
- Added `react-router-dom` for public / reader / creator shells (ADR-009).
- Built design system: Button, Card, Badge, Input, TextArea, Container,
  SectionHeading, EmptyState, LoadingState, SampleNotice, Logo, AppNav.
- Landing page with hero, CTAs, featured sample book, community, authors, footer links.
- Reader shell: feed, discovery, authors, profile empty state; Groups/Messages Coming Soon.
- Creator studio: dashboard, illustrative analytics, books/drafts, create-book placeholder;
  Publishing tools Coming Soon.
- Legal info pages: About, Privacy, Safety.
- Screenshots in `docs/screenshots/`.

### Verification (actual)

```text
npm run format:check  → pass
npm run lint          → pass
npm run typecheck     → pass
npm run test          → 5 files / 7 tests passed
npm run build         → pass
npm run verify        → exit 0
```

### Remains

- Milestone 2 awaits explicit approval.

## 2026-12-15 — CircleCI undici/Node failure repair (KI-006)

### Investigation

- CI used Node **22.14**; local Node **22.23.4**.
- Failure: `undici/.../decompress.js` `createZstdDecompress.bind` → undefined on Node &lt; 22.19.
- Dependency chain: `jsdom@31.3.0` → `undici@8.14.1` (`engines.node >= 22.19.0`).

### Fix

- CircleCI tag → `22.23.4` (matches local; Docker Hub tag exists).
- Added `engines.node >= 22.19.0` and `.nvmrc` `22.23.4`.
- No unrelated dependency upgrades; tests unchanged.

### Verification (local, actual)

```text
node -v                 → v22.23.4
npm ci                  → exit 0
npm run format:check    → pass
npm run lint            → pass
npm run typecheck       → pass
npm run test            → 3 files / 4 tests passed
npm run build           → pass
npm run verify          → exit 0
```

### Remote verification (actual)

- CircleCI pipeline **#2** on `3120d22`: workflow `continuous-integration` **success**
- Job `verify`: **success** (12s)
- GitHub status `ci/circleci: verify`: **success**
- Job: https://app.circleci.com/workflow/9e6fbb37-f646-4e51-bfe8-9bc1a552cf02/job/74feeef8-2a1f-4afb-a757-a1bf3161d0b1

## 2026-12-15 — Milestone 0 remediation (GitHub + CI)

### Completed

- Diagnosed `origin/main [gone]`: GitHub repo existed but was empty (no branches).
- Verified remote URL `https://github.com/johnjoshuajj200m/Genova.git` (public).
- Pushed `main` to origin; tracking is healthy (`main...origin/main`).
- Confirmed `.circleci/config.yml` is present on GitHub `main`.
- Reviewed CircleCI config; pinned `resource_class: medium` for free-tier credit use.
- Documented ESLint (Oxlint deviation) and Playwright deferral in ADR-006.
- Confirmed CircleCI project is **not** linked yet (API 404) — manual steps recorded.

### Verification

- GitHub contents API: `.circleci/config.yml` on `main` — OK
- `git status`: `main...origin/main` (no `[gone]`) — OK
- CircleCI project API `gh/johnjoshuajj200m/Genova` — **404** (expected until setup)

### Remains

- You must link CircleCI to the GitHub repo and obtain a green pipeline (KI-001).
- Milestone 1 still awaits explicit approval after remote CI is green.

## 2026-12-15 — Milestone 0 foundation

### Completed

- Initialized clean Vite + React + TypeScript repository (no prior Genova code reused).
- Configured Tailwind CSS v4 with approved brand colours and typography tokens.
- Configured Oxlint, Prettier, Vitest and React Testing Library.
- Created modular source layout (`app`, `components`, `features`, `lib`, `test`).
- Added foundation home page and shared UI primitives (header, footer, button).
- Created mandatory documentation set and `AI_INSTRUCTIONS.md`.
- Added CircleCI config (not claimed operational until a real pipeline run).
- Prepared Cloudflare Workers/D1/R2 example config without activating paid services.
- Fixed TypeScript 7 path config (`baseUrl` removed) and Vite alias resolution.

### Verification (actual)

```text
npm run format:check  → All matched files use Prettier code style!
npm run lint          → Found 0 warnings and 0 errors (13 files)
npm run typecheck     → tsc -b exit 0
npm run test          → Test Files 3 passed | Tests 4 passed
npm run build         → vite build OK (dist produced)
npm run verify        → exit 0
```
