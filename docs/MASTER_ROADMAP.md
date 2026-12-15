# Master Roadmap — GENOVA

Milestones are sequential. Do not start the next milestone without explicit
approval after the current quality gate passes.

## Milestone 0 — Project foundation (current)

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

## Milestone 1 — Application shell & routing (planned)

Stable app shell, routing, shared UI primitives and accessibility baseline.
Details to be assigned after Milestone 0 approval.

## Milestone 2 — Auth & identity foundations (planned)

Secure authentication architecture, pseudonymous-capable accounts and
server-side authorization boundaries (Cloudflare activation may be required;
must be explicitly approved).

## Milestone 3 — Content publishing foundations (planned)

Core content models, draft/publish flows and reading experience scaffolding.

## Milestone 4 — Community safety foundations (planned)

Profiles privacy controls, blocking/reporting, moderation primitives and rate
limiting foundations.

## Milestone 5+ — Marketplace, messaging, payments, AI (planned)

Deferred. Not to be implemented until earlier milestones are complete and
approved.

## Explicitly out of scope until assigned

- Bookstore catalogue and commerce
- Social network feeds
- Messaging system
- Payment system
- AI features
- Production deployment
