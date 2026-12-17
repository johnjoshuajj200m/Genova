# Architecture — GENOVA

## Style

**Modular monolith.** Keep feature modules logically separated while shipping as
one application until scale or team boundaries justify extraction.

## Current runtime

```text
Browser
  └── Vite + React + TypeScript SPA + React Router
        ├── app/              PublicShell, ReaderShell, CreatorShell, router
        ├── components/
        │     brand/          Logo (transparent PNG artwork)
        │     layout/         Headers, footers, app nav
        │     ui/             Design system primitives
        ├── features/
        │     landing/        Landing + explore
        │     reader/         Reader home shell
        │     creator/        Studio dashboard + create book placeholder
        │     legal/          About / privacy / safety copy pages
        │     auth/           Signup/login UI + preview session context
        │     member/         Literary social member shell
        │     admin/          Admin console UI (not authorization)
        │     wireframes/     Archived architecture layouts
        ├── lib/              Brand, routes, illustrative sample data
        └── test/             Test helpers
```

Static assets live in `public/`: transparent brand PNGs under `public/brand/`,
sample covers/authors/hero art under `public/images/`. Build output is `dist/`.

Authenticated product architecture (modules, schema, security, roadmap) is
documented in `docs/PRODUCT_ARCHITECTURE.md`. Wireframes: `/wireframes`.

## Backend (development Worker deployed; authentication disabled)

```text
Clients (SPA — preview sessions until approved cutover)
  ├── local Vite: browser `/api/*` -> Vite proxy -> genova-api-dev
  ├── Preview Pages: browser `/api/*` -> Pages Function -> service binding API
  │     (binding operational on api-proxy-test.genova-web.pages.dev)
  ├── Production Pages: no API binding; current `/api/*` still returns SPA HTML
  └── workers/api  (genova-api-dev live; genova-api-production not deployed)
        ├── /health
        ├── /auth/register | /auth/login | /auth/logout | /me
        │     (404 while AUTH_ENABLED is not exactly "true")
        └── D1 binding DB
              ├── genova-dev        (schema applied; bound to genova-api-dev)
              └── genova-prod       (exists; not migrated)
```

Active config: `workers/api/wrangler.jsonc` (explicit `dev` / `production` environments only; no top-level name). Root `wrangler.jsonc` is a non-deployable tripwire (ADR-017). Deploys go only through `scripts/worker-deploy.mjs`. Migrations: `workers/api/migrations/`.
Development Worker `genova-api-dev` is deployed with identity routes, cookie
policy, Origin/JSON checks, global errors and login/registration rate-limit
bindings. Authentication remains disabled. Live session issuance, logout and
429 responses were not tested. Production Worker and D1 remain unchanged.
R2 deferred. Stay on Workers Free. Do not modify the separate Worker named `genova`.

## Boundaries

| Layer                                   | Responsibility                             |
| --------------------------------------- | ------------------------------------------ |
| Presentation (`components`, feature UI) | Rendering and local interaction            |
| Feature modules (`features/*`)          | Feature-specific UI orchestration          |
| Shared lib (`lib/*`)                    | Pure helpers and constants                 |
| Future Worker modules                   | Business rules, persistence, authorization |

Business logic that protects data or enforces policy must eventually live on the
server. Frontend validation is UX only.

## Environment variables

- Browser-safe values may use `VITE_*` (see `.env.example`).
- Secrets belong in Worker secrets / `.dev.vars` (gitignored), never in frontend bundles.

## Testing layers

- Unit/component: Vitest + React Testing Library (active)
- Lint: Oxlint (active; ESLint not installed — see ADR-006)
- Format: Prettier (active)
- End-to-end: Playwright (planned; not installed — see ADR-006 / KI-002)

## CI/CD

- Config: `.circleci/config.yml` on GitHub `main`
- GitHub remote: `https://github.com/johnjoshuajj200m/Genova.git`
- CircleCI: operational; latest recovery proof is pipeline **#6** (`3b65640`)
- Policy: IMPLEMENT → local verify → commit → push → remote green → next task
