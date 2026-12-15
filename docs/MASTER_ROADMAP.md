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

## Milestone 1 — Visual foundation & application shell (complete)

Public landing page, reader shell, creator studio shell, shared design system,
approved logo integration, React Router navigation and illustrative sample data.

Exit criteria:

- Landing, reader and studio interfaces implemented (no fake auth/payments)
- Design system components + tests
- Local verify green; screenshots recorded
- Stop for approval before Milestone 2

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
