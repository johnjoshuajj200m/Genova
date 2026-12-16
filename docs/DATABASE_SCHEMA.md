# Database Schema — GENOVA

## Current state

Cloudflare D1 is the relational store. Initial migration:

| Item                 | State                                                                            |
| -------------------- | -------------------------------------------------------------------------------- |
| Migrations directory | `workers/api/migrations/`                                                        |
| Initial migration    | `0001_init.sql`                                                                  |
| Local apply          | `npm run db:migrate:local`                                                       |
| Remote `genova-dev`  | UUID `9b1d1da9-6536-4104-afae-e6cae24a85c8` — `0001_init` **applied** 2026-12-16 |
| Remote `genova-prod` | UUID `17ccbdc6-38c8-4bb6-ba50-2054d4585bda` — **not migrated**                   |
| R2 buckets           | Deferred; `media_objects` stores keys only                                       |

See `docs/INFRASTRUCTURE_PLAN.md` and ADR-015.

## Migration discipline

1. Every schema change ships as a versioned SQL migration.
2. No silent or ad-hoc production schema edits.
3. Migrations are reviewed like application code.
4. Destructive changes require an ADR in `docs/DECISIONS.md`.
5. Authorization assumptions must be updated with schema changes.

## Storage split

| Store      | Use                                                                                 |
| ---------- | ----------------------------------------------------------------------------------- |
| D1         | Users, profiles, roles, sessions, catalogue metadata, social, messaging, moderation |
| R2 (later) | Covers, avatars, community media binaries — keys in `media_objects`                 |

## Entity map (`0001_init`)

```text
users                        private identity (email, password hash, status)
user_profiles                public/pseudonymous face (handle, visibility)
user_roles                   member | author | moderator | administrator
sessions                     server sessions (token_hash only)
email_verification_tokens    hashed, single-use, TTL
password_reset_tokens        hashed, single-use, TTL
media_objects                R2 key metadata (no public bucket by default)
books / book_chapters        catalogue (creator_profile_id → user_profiles)
follows                      profile → profile
community_posts / comments   literary social feed
likes / bookmarks            engagement
bookshelf_items              currently_reading | want_to_read | completed | saved
reading_progress             profile × book (+ optional chapter)
message_requests             required before private inbox access
conversations / participants accepted threads
messages                     thread messages
notifications                in-app notifications (recipient = user id)
reports                      moderation queue (reporter never public)
```

**Authors:** no separate `authors` table. Authorship = `user_roles.role = 'author'`
plus `books.creator_profile_id`.

## Privacy & security implications

| Data                           | Public API                  | Owner        | Moderator  |
| ------------------------------ | --------------------------- | ------------ | ---------- |
| Handle / public bio            | Yes\*                       | Yes          | Yes        |
| Email                          | Never                       | Yes          | Limited    |
| `password_hash` / token hashes | Never                       | Never        | Never      |
| Reading progress               | Per `show_reading_activity` | Yes          | No         |
| Message bodies                 | Never                       | Participants | Audit only |
| Report reporter identity       | Never                       | Never        | Yes        |

\*Subject to `user_profiles.visibility`.

- Roles live only in `user_roles` — never trust a role claim from the client.
- Soft-delete via `deleted_at` / `status` where applicable; unique email ignores soft-deleted rows.
- `message_requests` must be `accepted` before treating a conversation as an open inbox (SECURITY_POLICY).
- `media_objects.visibility` defaults to `private`; Phase 5 must not open private R2 objects publicly.

## Environments

| Wrangler env | D1 name       | Notes                                                       |
| ------------ | ------------- | ----------------------------------------------------------- |
| `dev`        | `genova-dev`  | Local + future remote development                           |
| `production` | `genova-prod` | Production only — never point local tools at it by accident |

`workers/api/wrangler.jsonc` binds the verified remote UUIDs for both environments. Apply
further migrations to `genova-dev` first; never migrate `genova-prod` without
explicit approval.
