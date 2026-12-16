# Cloudflare integration — GENOVA

Milestone 3 Phase 1 scaffolds Workers + D1. See `docs/INFRASTRUCTURE_PLAN.md`.

## Active layout

| Path                         | Purpose                                              |
| ---------------------------- | ---------------------------------------------------- |
| `workers/api/wrangler.jsonc` | Worker + env.dev / env.production D1 bindings        |
| `wrangler.jsonc` (repo root) | Non-deployable tripwire (no name/main); see ADR-017  |
| `scripts/worker-deploy.mjs`  | Only supported deploy / dry-run entry point          |
| `workers/api/`               | API Worker source (health-only until auth milestone) |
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
