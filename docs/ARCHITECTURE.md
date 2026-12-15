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

## Backend (Milestone 3 Phase 1–2 scaffolding)

```text
Clients (SPA — preview sessions until Phase 6)
  └── workers/api  (Cloudflare Worker: health-only for now)
        └── D1 binding DB
              ├── genova-dev        (Wrangler env: dev)
              └── genova-prod       (Wrangler env: production)
```

Active config: root `wrangler.jsonc`. Migrations: `workers/api/migrations/`.
R2 and live authentication are deferred (see `docs/INFRASTRUCTURE_PLAN.md`,
ADR-015). Stay on Workers Free; do not create paid resources without approval.
Remote D1 create requires authenticated `wrangler login`.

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
