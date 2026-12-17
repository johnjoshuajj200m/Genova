# Master Roadmap — GENOVA

Milestones are sequential. Do not start the next milestone without explicit
approval after the current quality gate passes.

## Milestone 0 — Project foundation (complete)

Establish a clean repository, frontend toolchain, documentation system, CI
configuration and Cloudflare preparation without paid activation.

Exit criteria:

- React + TypeScript + Vite + Tailwind configured
- Lint, format, typecheck, Vitest and production build pass locally
- Documentation set and `AI_INSTRUCTIONS.md` present
- GitHub remote connected with `main` published
- CircleCI config on `main` **and** a successful remote pipeline (project linked)
- No bookstore/social/messaging/payments/AI product features

Remediation note (2026-12-15): GitHub push completed; CircleCI project linkage
still required from the repository owner (KI-001).

## Milestone 1 — Visual foundation & application shell (complete; design revision)

Public landing page, reader shell, creator studio shell, shared design system,
transparent logo PNGs, original sample covers, React Router navigation and
illustrative sample data. Design revision strengthened editorial composition and
copy without changing architecture or beginning Milestone 2.

Exit criteria:

- Landing, reader and studio interfaces implemented (no fake auth/payments)
- Transparent logo + original demonstration covers
- Design system components + tests
- Local verify green; redesign screenshots (`m1r-*`) recorded
- Stop for visual approval before Milestone 2

## Milestone 2 — Auth & identity foundations (UI complete; live auth blocked)

**Architecture (done):** Product architecture, schema proposal, security policy,
route map, user flows and `/wireframes/*`.

**UI preview (1A + member refinement, 2026-12-15):** Editorial auth screens with
`/preview-ack`, illustrative preview sessions, coherent MemberShell, literary
discovery home, separate Community vs Following, bookshelf + reader, search,
messaging/notifications UI, creator studio upgrade, separate admin console UI.
At that UI exit, live auth and Workers/D1/R2 were not yet activated. Public
landing preserved.

**Later (requires approval):** Secure authentication implementation,
pseudonymous-capable accounts and server-side authorization boundaries.

## Milestone 3 — Real backend, Cloudflare infrastructure & authentication (in progress)

**Phase 1–2 + M4 schema:** Initial Workers health scaffold, Wrangler
`dev`/`production` D1 bindings, versioned `0001_init.sql` applied on remote
`genova-dev` (Workers Free). `genova-prod` not migrated.

**Current development state (Milestone 2K):** `genova-api-dev` is deployed with
identity routes, D1 `genova-dev`, Preview Pages proxy and login/registration
rate-limit bindings. Authentication remains disabled. Live session issuance,
logout and 429 testing have not occurred. Namespace account-wide uniqueness
remains unverified. Production Worker, Pages and D1 remain unchanged. Live
auth and SPA cutover still deferred.

**Later phases (require approval):** Phase 3 auth, Phase 4 authorization,
Phase 5 R2, Phase 6 frontend session switch-over.

## Milestone 4 — Content publishing foundations (planned)

Core content models, draft/publish flows and reading experience scaffolding.

## Milestone 5 — Community safety foundations (planned)

Profiles privacy controls, blocking/reporting, moderation primitives and rate
limiting foundations.

## Milestone 6+ — Marketplace, messaging, payments, AI (planned)

Deferred. Not to be implemented until earlier milestones are complete and
approved.

## Explicitly out of scope until assigned

- Bookstore catalogue and commerce
- Social network feeds
- Messaging system
- Payment system
- AI features
- Production deployment
