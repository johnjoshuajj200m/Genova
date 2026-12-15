# Architecture — GENOVA

## Style

**Modular monolith.** Keep feature modules logically separated while shipping as
one application until scale or team boundaries justify extraction.

## Current runtime (Milestone 0)

```text
Browser
  └── Vite + React + TypeScript SPA
        ├── app/            Application shell
        ├── components/     Shared presentational components
        ├── features/       Feature modules (home foundation only)
        ├── lib/            Shared pure logic / brand tokens
        └── test/           Test setup
```

Static assets live in `public/`. Build output is `dist/`.

## Planned backend (not activated)

```text
Clients
  └── Cloudflare Worker API
        ├── D1 (relational data)
        ├── R2 (object storage)
        └── Auth / authorization (server-side)
```

Preparation files live under `infra/cloudflare/`. Worker source will be added in
a later approved milestone. Do not create paid Cloudflare resources without
approval.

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
- End-to-end: Playwright (planned; not installed in Milestone 0)

## CI/CD

CircleCI config in `.circleci/config.yml` runs format, lint, typecheck, test and
build. Operational status requires a successful remote pipeline run.
