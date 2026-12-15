# Cloudflare integration — GENOVA

Milestone 3 Phase 1 scaffolds Workers + D1. See `docs/INFRASTRUCTURE_PLAN.md`.

## Active layout

| Path                         | Purpose                                              |
| ---------------------------- | ---------------------------------------------------- |
| `wrangler.jsonc` (repo root) | Worker + env.dev / env.production D1 bindings        |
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
# Then replace placeholder database_id values in wrangler.jsonc
```

## Cost posture

Phase 1–2 targets **Workers Free** + free-tier D1 (≤10 databases). R2 and
Workers Paid are deferred. Do not create paid resources without approval.
