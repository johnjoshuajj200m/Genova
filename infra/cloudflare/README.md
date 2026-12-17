# Cloudflare integration — GENOVA

Milestone 3 Phase 1 scaffolds Workers + D1. See `docs/INFRASTRUCTURE_PLAN.md`.

## Active layout

| Path                         | Purpose                                              |
| ---------------------------- | ---------------------------------------------------- |
| `workers/api/wrangler.jsonc` | Worker, D1, and development rate-limit bindings      |
| `wrangler.jsonc` (repo root) | Non-deployable tripwire (no name/main); see ADR-017  |
| `scripts/worker-deploy.mjs`  | Only supported deploy / dry-run entry point          |
| `workers/api/`               | API Worker source (health + identity; auth disabled) |
| `workers/api/migrations/`    | Versioned D1 SQL migrations                          |
| `.dev.vars` (gitignored)     | Local Worker secrets                                 |

## Commands

```bash
# Auth (required before any remote create/deploy)
npx wrangler login
npx wrangler whoami

# Local D1 migrations (no Cloudflare account required)
npm run db:migrate:local

# After login + inventory — create remote DBs only if names are free
npx wrangler d1 create genova-dev
npx wrangler d1 create genova-prod
# database_id values are already recorded in workers/api/wrangler.jsonc
```

## Deploying the API Worker (guarded)

```bash
npm run worker:dry-run            # local bundling/config check only; proves nothing about the remote
npm run worker:deploy:dev         # genova-api-dev only (needs approval; not run in CI)
npm run worker:deploy:production  # genova-api-production; also needs GENOVA_CONFIRM_PRODUCTION
```

Never run a bare `wrangler deploy`, never pass `--name`, and never connect Git
builds to the API Worker names without approval. The existing Worker `genova` is
a separate application and is not managed from `workers/api/wrangler.jsonc`.

## Cost posture

Phase 1–2 targets **Workers Free** + free-tier D1 (≤10 databases). R2 and
Workers Paid are deferred. Do not create paid resources without approval.

## Pages Function API proxy (preview only)

`functions/api/[[path]].ts` proxies `/api/*` to the `API` service binding
(`genova-api-dev`). Tests live in `tests/functions/`; typecheck with
`npm run typecheck:functions`. Do not add a Pages Wrangler config or production
binding; the binding is set in the dashboard on Preview only (ADR-018).

The Preview `API` binding is operational on
`https://api-proxy-test.genova-web.pages.dev`. Production Pages has no API
binding. The current production Pages deployment is unchanged, so `/api/*`
there still returns SPA HTML.

Development Worker `genova-api-dev` is deployed with D1 `genova-dev` and the
login/registration rate-limit bindings. Authentication remains disabled.
Session issuance, logout and live 429 behaviour were not tested. Production
Worker `genova-api-production` and D1 `genova-prod` remain unchanged.
Account-wide uniqueness of rate-limit namespaces `2101` and `2102` remains
unverified.

Local `npm run dev` uses a separate Vite proxy for `/api` to the same
development Worker. That proxy does not change Pages bindings.
