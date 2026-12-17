# Product Architecture — GENOVA

**Status:** Product architecture remains the target design. Development API
Worker `genova-api-dev` and D1 `genova-dev` exist. Authentication remains
disabled. The SPA still uses preview sessions.  
**Not implemented:** live authentication, R2, payments.  
**Prerequisite:** CircleCI pipeline #6 green (`3b65640`).

## Product definition

Genova is a **literary social publishing platform** for African queer literature.

It combines:

- Independent digital publishing
- Bookstore / reading experience
- Social networking around books and writers
- Community discussions and groups
- Private communication (message requests)
- Future creator monetization

It must **not** feel like a generic bookstore checkout flow or a dating app. The
authenticated product should feel like a careful literary community with a
publishing studio attached.

## Experience layers

| Layer              | Audience                        | Purpose                                             |
| ------------------ | ------------------------------- | --------------------------------------------------- |
| Public website     | Visitors                        | Brand, mission, explore sample catalogue, convert   |
| Authentication     | Prospective / returning members | Register, verify, recover, onboard (pseudonymous)   |
| Reader application | Authenticated members           | Feed, discovery, bookshelf, social, messaging       |
| Creator Studio     | Authors (also full readers)     | Drafts, publish, covers, analytics, future earnings |

Public landing and brand identity remain as shipped in Milestone 1. Phase 2
added authenticated product design. Development backend services now exist:
`genova-api-dev`, D1 `genova-dev` and the Preview Pages proxy. Live
authentication is still disabled.

## Technology evaluation (keep)

| Technology            | Role                                           | Decision                                                                  |
| --------------------- | ---------------------------------------------- | ------------------------------------------------------------------------- |
| React 19 + TypeScript | SPA UI                                         | Keep                                                                      |
| Vite                  | Build / preview                                | Keep                                                                      |
| React Router          | Public, auth, app, studio route trees          | Keep; expand route map                                                    |
| Tailwind v4           | Brand tokens (Forest / Ivory / Terracotta / …) | Keep                                                                      |
| Cloudflare Workers    | API + auth edge                                | Development Worker `genova-api-dev` deployed; production Worker unchanged |
| Cloudflare D1         | Relational data                                | `genova-dev` migrated and bound; `genova-prod` unmigrated                 |
| Cloudflare R2         | Covers, chapter assets, avatars                | Planned; signed / mediated access                                         |
| CircleCI              | Verify gate on every milestone                 | Mandatory                                                                 |

No unnecessary dependencies for this architecture phase.

## Application modules (target modular monolith)

```text
apps/web (current SPA)
  features/
    public/          Landing, explore, about, privacy, safety
    auth/            Register, login, recovery, verification, onboarding UI
    app/             Authenticated reader shell (feed, discover, bookshelf…)
    social/          Posts, comments, reactions, follows, groups, blocks
    messaging/       Message requests + conversations
    books/           Catalogue, book page, chapter reader, progress
    creator/         Studio: books, chapters, analytics
    notifications/   In-app notification centre
  lib/
    api/             Typed client for Worker API (future)
    auth/            Session helpers (client UX only; server is source of truth)
    validation/      Shared Zod (or equivalent) schemas mirrored server-side

workers/api (development Worker deployed; authentication disabled)
  modules/
    identity/        Accounts, credentials, sessions, email verify
    profiles/        Public vs private profile fields
    catalogue/       Books, chapters, access rules
    social/          Graph + feed fanout boundaries
    messaging/       Requests + threads
    moderation/      Reports, blocks, rate limits
    media/           R2 upload grants + access checks
    billing/         Future coins / earnings (not now)
```

## API boundaries (Worker)

- All mutating and privileged reads require server-side authorization.
- Public endpoints expose only fields allowed for anonymous or public profiles.
- Private email, recovery data, payment identifiers never appear on public APIs.
- Media downloads go through authorization (signed URLs or Worker proxy), not open R2 buckets.
- Validation: reject unknown fields; enforce size/rate limits at the edge.

## Authentication strategy

1. Email + password registration with email verification before full access.
2. Pseudonymous **public display name / handle** separate from private account email.
3. HttpOnly, Secure, SameSite session cookies issued by Worker (no tokens in `localStorage`).
4. Password recovery and account recovery flows with time-limited, single-use tokens.
5. Onboarding: choose public identity, privacy defaults, content preferences.
6. Frontend never “fakes” a logged-in state. Identity routes exist on
   `genova-api-dev` and return 404 while `AUTH_ENABLED` is not exactly `"true"`.
   The SPA still uses illustrative preview sessions. Live session issuance and
   logout have not been tested. Email verification, recovery and OAuth remain
   outstanding.

## Authorization policies (planned)

| Action                         | Rule                                                   |
| ------------------------------ | ------------------------------------------------------ |
| Read public book metadata      | Anonymous OK                                           |
| Read paid / restricted chapter | Entitlement check server-side                          |
| Post / comment / react         | Authenticated; not blocked; not banned                 |
| Message another user           | Requires accepted message request (or existing thread) |
| Edit book / chapter            | Creator role on that book                              |
| View private profile fields    | Owner only                                             |
| Moderation actions             | Moderator role                                         |

Frontend route guards are UX only. Server denies unauthorized requests.

## File storage strategy (planned)

- R2 objects: covers, chapter assets, avatars.
- D1 stores object keys, owners, visibility, content-type, size.
- Uploads: short-lived authenticated upload grants.
- Reads: check visibility / entitlement, then signed GET or proxied stream.

## Error handling & validation

- Client: accessible inline errors; never trust client validation alone.
- API: stable error codes (`validation_error`, `unauthorized`, `forbidden`,
  `not_found`, `rate_limited`) with safe messages.
- Logging: no passwords, recovery tokens, or private profile dumps in logs.

## Security boundaries

See `docs/SECURITY_POLICY.md`. Privacy is designed into schema and APIs from the
start (pseudonyms, private profiles, blocks, reports, deletion).

## Implementation roadmap (after explicit approval)

1. **Auth foundations** — Worker identity module, sessions, verify/recovery emails.
2. **Authenticated shell** — Replace wireframes with live session-aware layouts.
3. **Catalogue & reading** — Books/chapters with progress; free chapters first.
4. **Social graph & feed** — Follows, posts, comments, reactions.
5. **Messaging** — Message requests before inbox access.
6. **Creator Studio** — Drafts, publish, cover upload, basic analytics.
7. **Safety** — Blocking, reporting, rate limits, moderation queue.
8. **Monetization prep** — Coin model design only; no payment processing yet.

## Technical risks

| Risk                                   | Mitigation                                              |
| -------------------------------------- | ------------------------------------------------------- |
| Treating SPA guards as security        | Document + enforce Worker authz; review APIs            |
| Leaking private fields via public JSON | Explicit DTO allow-lists per audience                   |
| Open R2 URLs                           | Mediated access; no public buckets for private media    |
| Feed/query cost growth                 | Modular design; delay fanout complexity until needed    |
| Pseudonym + recovery collisions        | Separate private identity from public handle uniqueness |
| Activating paid Cloudflare early       | Explicit approval gate; example config only until then  |
| Scope creep into payments              | Earnings/coins remain design-only until approved        |

## Wireframes

Interactive layout wireframes (design system, no live auth):

- `/wireframes` — index
- `/wireframes/register` … `/wireframes/onboarding` — auth flows
- `/wireframes/dashboard` — desktop authenticated shell
- `/wireframes/dashboard-mobile` — mobile authenticated shell

## Related docs

- `docs/USER_FLOWS.md`
- `docs/ROUTE_MAP.md`
- `docs/DATABASE_SCHEMA.md`
- `docs/SECURITY_POLICY.md`
- `docs/DECISIONS.md` (ADR-012)
