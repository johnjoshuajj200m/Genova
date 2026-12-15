# Decisions — GENOVA

Architecture Decision Records (ADRs). Append-only; supersede with a new ADR.

## ADR-001 — Clean repository restart

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Start GENOVA as a completely new codebase. Do not reuse, copy or
import code from previous Genova repositories.

**Why:** Prior work must not constrain a clean modular architecture or brand
implementation.

## ADR-002 — Frontend toolchain

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Use React + TypeScript + Vite + Tailwind CSS v4, with Oxlint for
linting, Prettier for formatting, and Vitest + React Testing Library for tests.

**Why:** Matches the approved technology direction, keeps dependencies lean and
aligns with the Vite 8 scaffold defaults (Oxlint).

## ADR-003 — Modular monolith

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Organize the application as a modular monolith with `app`,
`components`, `features` and `lib` boundaries.

**Why:** Clear feature separation without premature microservice complexity.

## ADR-004 — Cloudflare deferred activation

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Prepare Cloudflare Workers/D1/R2 configuration examples only.
Do not install Wrangler yet, create resources, or activate paid plans without
explicit approval. Re-verify free-tier and billing constraints immediately before
activation.

**Why:** Avoid accidental billing and keep Milestone 0 focused on foundation.

## ADR-005 — Brand tokens as source of truth

**Date:** 2026-12-15  
**Status:** Accepted

**Decision:** Encode approved colours and typography in Tailwind `@theme` tokens
and `src/lib/brand.ts`. Changes require an ADR.

**Why:** Prevents drift into unapproved palettes or generic AI visual defaults.
