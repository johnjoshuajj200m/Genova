# Project Status — GENOVA

**Current milestone:** Phase 2 — Authenticated product architecture & wireframes  
**Status:** Architecture + wireframes in progress; Phase 1 CI recovered (pipeline #6 green)  
**Last updated:** 2026-12-15

## Active assignment

Document the authenticated Genova product and ship design-system wireframes.
Do **not** implement live authentication or activate paid Cloudflare services
until explicitly approved after this phase’s remote CI checkpoint.

## Checkpoints

| Phase   | Item                                         | Status                   |
| ------- | -------------------------------------------- | ------------------------ |
| M1      | Visual redesign on `main` (`3b65640`)        | Done + CI green (#6)     |
| Phase 1 | CircleCI #5 Prettier failure (KI-007)        | Fixed / closed           |
| Phase 2 | Product / flows / routes / schema / security | In progress              |
| Phase 2 | Auth + dashboard wireframes (`/wireframes`)  | In progress              |
| Phase 2 | Commit → push → remote CI green              | Pending                  |
| Next    | Live auth / Workers / D1 / R2                | Blocked — needs approval |

## Quality gate checklist

| Gate                            | Status                                           |
| ------------------------------- | ------------------------------------------------ |
| Transparent PNG logo + mark     | Done (`genova-logo.png`, compact, mark; ADR-011) |
| Original sample book covers (6) | Done — distinct themes, labelled sample          |
| CircleCI remote green           | Pipeline **#6** success on `3b65640`             |
| Auth architecture docs          | In progress (`PRODUCT_ARCHITECTURE.md` et al.)   |
| Wireframes (no fake auth)       | In progress                                      |
| Live authentication             | Not started                                      |
| Payments                        | Not started                                      |

## Next

Finish Phase 2 docs/wireframes, verify locally, push, confirm remote CI, then
**STOP** for approval before implementing authentication.
