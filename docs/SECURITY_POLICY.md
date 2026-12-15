# Security Policy — GENOVA

## Principle

Privacy and safety are fundamental. Genova serves a potentially vulnerable
community. **Never assume frontend restrictions provide security.**

## Requirements (architecture baseline)

- Pseudonymous public identities
- Private profile settings and protected personal information
- Server-side authorization on every privileged API
- Secure sessions (HttpOnly / Secure / SameSite cookies — planned)
- Rate limiting on auth, messaging, posting, reporting
- Account deletion
- Blocking and reporting
- Moderation tooling
- Secure file access (no open private R2 buckets)

## Current baseline (Milestone 3 Phase 1–2)

- Secrets are not embedded in frontend source.
- `.env` files and `.dev.vars` are gitignored; `.env.example` contains non-secret placeholders only.
- Worker `genova-api` exists as **health-only** scaffolding (`wrangler.jsonc`, ADR-015).
- D1 schema migration `0001_init.sql` is applied **locally** in verify; remote D1 databases
  are not created until authenticated Cloudflare access and inventory approval.
- No live authentication. Member UI still uses labelled **illustrative preview sessions**
  (ADR-013/014). Google OAuth remains disabled (`docs/AUTH_SETUP.md`).
- Admin console UI does not grant privileges; `user_roles` is server-trusted only.
- R2 is not activated; `media_objects` reserves private-by-default metadata.
- CircleCI must stay green; do not store production secrets in CI yet.

## Authentication & sessions (planned)

1. Passwords hashed with a modern KDF (e.g. Argon2id) on the server only.
2. Session identifiers stored server-side; rotatable on privilege change.
3. Email verification before elevated social/publishing powers.
4. Password reset and recovery tokens hashed at rest, single-use, short TTL.
5. Neutral responses on login/reset to reduce account enumeration where practical.

## Authorization

- Enforce on Workers for every mutation and private read.
- Public catalogue DTOs are allow-listed field sets.
- Creator actions require ownership (or delegated role).
- Message delivery requires an accepted request or existing thread.
- Blocks suppress visibility and messaging in both directions as designed.

## Data exposure rules

| Data                        | Public API  | Owner API    | Moderator  |
| --------------------------- | ----------- | ------------ | ---------- |
| Handle / public bio         | Yes*        | Yes          | Yes        |
| Email                       | Never       | Yes          | Limited    |
| Password hashes             | Never       | Never        | Never      |
| Reading progress            | Per setting | Yes          | No         |
| Message contents            | Never       | Participants | Audit only |
| Reports (reporter identity) | Never       | Never        | Yes        |

\*Subject to profile visibility.

## Messaging privacy

Private messaging uses **message requests**. A user must not enter another
user’s private inbox without permission.

## Media

- Upload grants are authenticated and short-lived.
- Download paths check entitlement/visibility before signed URL or proxy.
- Avatars/covers intended as public still go through controlled URLs.

## Abuse & safety

- Rate limits on auth, post, comment, reaction, message request, report.
- Block lists enforced server-side.
- Reports create moderation queue items; retain audit trail.
- Threat-relevant decisions recorded in `docs/DECISIONS.md`.

## Rules for contributors and AI agents

1. Never commit API keys, tokens, private keys or production credentials.
2. Never put privileged credentials in `VITE_*` variables.
3. Prefer least privilege for Worker bindings and tokens.
4. Do not implement fake authentication that stores “logged in” only in the client.
5. Do not claim a security feature complete until tested.
6. Treat unresolved security defects as blockers in `docs/KNOWN_ISSUES.md`.

## Incident posture (future)

When auth and user data exist, define reporting, rotation and disclosure steps.
Until then, any credential exposure must be rotated immediately and recorded.
