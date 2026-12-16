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

## Backend (Milestone 3A identity foundation — local)

```text
Clients (SPA — preview sessions until approved cutover)
  └── workers/api  (source: health + identity routes; not deployed in 3A)
        ├── /auth/register | /auth/login | /auth/logout | /me
        └── D1 binding DB
              ├── genova-dev        (schema applied; identity writes when API runs)
              └── genova-prod       (exists; not migrated)
```

Active config: `workers/api/wrangler.jsonc` (explicit `dev` / `production` environments only; no top-level name). Root `wrangler.jsonc` is a non-deployable tripwire (ADR-017). Deploys go only through `scripts/worker-deploy.mjs`. Migrations: `workers/api/migrations/`.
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
