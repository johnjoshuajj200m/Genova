# Database Schema — GENOVA

## Current state

No application database is active in Milestone 0.

Cloudflare D1 is the planned relational store. Schema and migrations will be
introduced only when a milestone explicitly requires persistence.

## Migration discipline (mandatory once D1 begins)

1. Every schema change ships as a versioned SQL migration.
2. No silent or ad-hoc production schema edits.
3. Migrations are reviewed like application code.
4. Destructive changes require an ADR in `docs/DECISIONS.md`.
5. Authorization assumptions must be updated with schema changes.

## Planned domains (not implemented)

These entities are directional only and must be designed properly before coding:

- `users` / identity profiles (pseudonymous-capable)
- privacy and safety settings
- content / publications
- moderation reports and blocks
- media object metadata (R2 keys, not binary blobs in D1)

## Storage split (planned)

| Store | Use                                                   |
| ----- | ----------------------------------------------------- |
| D1    | Relational records, relationships, moderation state   |
| R2    | Files, covers, attachments with secure access control |

## Status

Schema design: **not started**  
Migrations directory: **not created**  
D1 binding: **example only** in `infra/cloudflare/wrangler.toml.example`
