# Database Schema — GENOVA

## Current state

No application database is active. Cloudflare D1 is the planned relational
store. R2 holds binary objects. This document is the **Phase 2 relationship
proposal** only — no migrations created yet.

## Migration discipline (mandatory once D1 begins)

1. Every schema change ships as a versioned SQL migration.
2. No silent or ad-hoc production schema edits.
3. Migrations are reviewed like application code.
4. Destructive changes require an ADR in `docs/DECISIONS.md`.
5. Authorization assumptions must be updated with schema changes.

## Storage split

| Store | Use                                                              |
| ----- | ---------------------------------------------------------------- |
| D1    | Accounts, profiles, social graph, catalogue metadata, moderation |
| R2    | Covers, chapter files, avatars (keys stored in D1)               |

## Core entities (proposed)

```text
accounts                 private identity (email, password hash, status)
profiles                 public/pseudonymous face of an account
sessions                 server sessions
email_tokens             verify / reset / recovery (hashed tokens)
follows                  profile → profile
blocks                   account → account
posts                    social posts (optional book/chapter refs)
comments                 on posts or chapters
reactions                emoji/type on post|comment|chapter
groups                   community spaces
group_members            membership + role
message_requests         A requests to message B
message_threads          accepted conversations
messages                 thread messages
notifications            in-app notifications
books                    catalogue titles
chapters                 ordered chapter records + access tier
reading_progress         account × chapter/book
bookmarks                account × chapter/book
entitlements             future paid access (no payment processor yet)
media_objects            R2 key, owner, visibility, kind
reports                  moderation reports
moderation_actions       audit of moderator decisions
```

## Relationship highlights

- `accounts` 1—1 `profiles` (profile is public; account is private).
- `books.creator_profile_id` → `profiles`.
- `chapters.book_id` → `books` (ordered by `position`).
- `follows` / `blocks` are directed edges with uniqueness constraints.
- `message_requests` must be accepted before `message_threads` + `messages`.
- `reports` reference a target type/id; never expose reporter identity publicly.
- `media_objects.owner_account_id` required for authorization checks.

## Privacy fields (profiles)

Suggested columns:

- `handle` (unique, public)
- `display_name` (public)
- `bio` (public or limited)
- `visibility` (`public` | `private` | `followers`)
- `show_reading_activity` (bool)
- `allow_message_requests` (bool)

Private account fields (`email`, password material, recovery) stay on `accounts`
and never join into public profile DTOs.

## Chapter access (future monetization-ready)

- `access_tier`: `free` | `paid` | `subscribers` (enum TBD)
- Entitlements table reserved; **no payment processing** in near-term milestones.

## Status

| Item                 | State                              |
| -------------------- | ---------------------------------- |
| Schema design        | Proposed (this document)           |
| Migrations directory | Not created                        |
| D1 binding           | Example only (`infra/cloudflare/`) |
| R2 binding           | Example only                       |
