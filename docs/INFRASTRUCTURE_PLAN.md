# Milestone 3 — Infrastructure audit & implementation plan

**Date:** 2026-12-15  
**Baseline:** `312184f` / CircleCI pipeline **#18** green  
**Scope for this stop:** Phase 1 (Workers + D1 scaffolding) + Phase 2 (schema migrations)  
**Out of scope until next approval:** live authentication, remote OAuth, R2 activation, SPA session switch-over

## Audit findings

| Area                  | Finding                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------ |
| Repo backend          | No Worker source; Wrangler not a dependency; only `infra/cloudflare/wrangler.toml.example` |
| Existing CF resources | **None created from this repository** (ADR-004 deferred)                                   |
| Secrets / gitignore   | `.dev.vars`, `.wrangler`, `.env*` already ignored; no credentials in tree                  |
| Wrangler CLI          | `npx wrangler@4 whoami` → **not authenticated**                                            |
| Cloudflare MCP        | Auth timed out — account inventory unavailable until login                                 |
| Frontend              | Milestone 2 member UI + labelled preview sessions (ADR-013/014) — preserve                 |
| Schema docs           | `docs/DATABASE_SCHEMA.md` proposal only; no migrations directory yet                       |

## Cost / plan constraints (verified from Cloudflare docs, 2026-12-15)

| Product | Free-tier note                                            | Paid trigger                                           |
| ------- | --------------------------------------------------------- | ------------------------------------------------------ |
| Workers | 100k req/day, 10 ms CPU/invocation                        | Workers Paid **$5/mo** minimum + usage                 |
| D1      | 5M rows read/day, 100k writes/day, 5 GB, **10 databases** | Paid raises limits; extra DBs $0.10/mo beyond included |
| R2      | 10 GB-mo, 1M Class A, 10M Class B / month                 | Usage beyond free tier                                 |

**Decision for Phase 1–2:** Stay on **Workers Free**. Create at most **two** D1 databases (`genova-dev`, `genova-prod`) when account access exists. **Do not** create R2 buckets or subscribe to Workers Paid in this milestone boundary. No expected charge for local scaffolding or empty free-tier D1 databases within the 10-database limit.

## Target architecture (Phase 1–2)

```text
Browser (Vite SPA)          — unchanged for now (preview sessions remain)
        │
        ▼ (later Phase 6)
workers/api  (Cloudflare Worker)
        └── D1 binding DB
              ├── genova-dev        (Wrangler env: dev)
              └── genova-prod       (Wrangler env: production)
```

R2 bindings are documented but **not** provisioned until Phase 5 approval.

## Environments

| Wrangler env | Worker name (effective) | D1 name       | Purpose                    |
| ------------ | ----------------------- | ------------- | -------------------------- |
| `dev`        | `genova-api-dev`        | `genova-dev`  | Local + remote development |
| `production` | `genova-api-production` | `genova-prod` | Production data only       |

Secrets: Worker secrets / `.dev.vars` only — never `VITE_*`.

## Phase 2 schema (initial migration)

Private identity vs public face remains separated:

- `users` — email, password hash, status (private)
- `user_profiles` — handle, display name, visibility (public/pseudonymous)
- `user_roles` — member / author / moderator / administrator (server-trusted)
- `sessions`, `email_verification_tokens`, `password_reset_tokens`
- Catalogue: `books`, `book_chapters`
- Social: `follows`, `community_posts`, `comments`, `likes`, `bookmarks`
- Library: `bookshelf_items`, `reading_progress`
- Messaging: `message_requests`, `conversations`, `messages` (request-before-inbox)
- Safety: `notifications`, `reports`
- Media metadata: `media_objects` (R2 keys later; no open public bucket)

**Authors:** no separate `authors` table — authorship is `user_roles.role = 'author'` plus `books.creator_profile_id`.

## Implementation increments (this boundary)

1. **Scaffold** — install Wrangler, `workers/api/wrangler.jsonc`, health-only Worker, ADR-015, this plan.
2. **Schema** — versioned SQL migrations, apply **locally**, update `DATABASE_SCHEMA` + security notes.
3. **Docs / CI** — verify → commit → push → green CircleCI → **STOP**.

## Hard stop before remote resources

Remote `wrangler d1 create` / deploy requires authenticated Cloudflare access.

**Completed:** Account authenticated; `genova-dev` and `genova-prod` created on
Workers Free; `workers/api/wrangler.jsonc` UUIDs bound; `0001_init` applied **only** on
remote `genova-dev` (verified 2026-12-16).

**Still blocked without approval:** remote migrate `genova-prod`, deploy
`genova-api-*`, live auth, R2, touching Worker `genova`.

## Explicitly deferred

- Email/password + Google OAuth (Phase 3)
- Role enforcement on API routes (Phase 4)
- R2 buckets and uploads (Phase 5)
- Removing preview-session UI (Phase 6 — only after real auth works)
