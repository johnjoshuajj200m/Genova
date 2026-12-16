# Project Status — GENOVA

**Current milestone:** Milestone 3A — identity foundation (local)  
**Status:** Implemented + local `npm run verify` green; **STOP** — not committed/deployed  
**Last updated:** 2026-12-16

## Active assignment

Worker identity module (register/login/logout/me, PBKDF2, hashed sessions) for
**local development and tests only**. Do **not** deploy Workers, migrate
`genova-prod`, wire the SPA to live auth, or touch Worker `genova` without
approval.

## Checkpoints

| Item                                            | Status                          |
| ----------------------------------------------- | ------------------------------- |
| Remote `genova-dev` schema `0001_init`          | Done                            |
| Identity foundation (local Worker code + tests) | Done — pending commit approval  |
| Deployment config repair (ADR-017)              | Done locally — pending review   |
| Deploy `genova-api-dev`                         | Blocked (needs approval)        |
| Stray top-level Worker `genova-api` (0 D1)      | Exists; untouched; decide later |
| SPA live auth cutover                           | Blocked                         |
| Google OAuth / email delivery                   | Out of scope (3A)               |
| `genova-prod` migrate                           | Blocked                         |

## Resources

| Resource      | ID                                                  |
| ------------- | --------------------------------------------------- |
| Account       | `a8095668d26a41271e86e73a776f6abe`                  |
| `genova-dev`  | `9b1d1da9-6536-4104-afae-e6cae24a85c8`              |
| `genova-prod` | `17ccbdc6-38c8-4bb6-ba50-2054d4585bda` (unmigrated) |

## Next

Await approval to commit/push 3A, then separately approve deploy or SPA wiring.
