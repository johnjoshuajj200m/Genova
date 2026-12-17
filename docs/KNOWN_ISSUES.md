# Known Issues — GENOVA

## Open

| ID     | Severity | Issue                    | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------ | -------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| KI-002 | Info     | Playwright not installed | Original roadmap lists Playwright; deferred until UI flows exist. Recommendation: Milestone 1+.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| KI-003 | Medium   | Cloudflare partial       | Development Worker `genova-api-dev` is deployed with D1 `genova-dev`, Preview `API` binding and rate-limit bindings `2101`/`2102`. Authentication remains disabled. Live session issuance, logout and 429 testing have not occurred. Account-wide uniqueness of namespaces `2101` and `2102` remains unverified. Production Worker `genova-api-production`, production Pages and D1 `genova-prod` remain unchanged; production Pages has no API binding. Worker `genova` was Git-deployed with API source before ADR-017 (builds now disabled; its content/rollback state unverified). A stray top-level Worker `genova-api` exists with 0 D1 bindings (untouched). R2 unused. |
| KI-004 | Info     | ESLint not installed     | Vite 8 scaffold uses Oxlint; Prettier covers formatting. Recommendation: keep Oxlint for now (see ADR-006).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| KI-005 | Info     | `gh` CLI missing locally | Optional; GitHub work used `git` + REST API.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

## Resolved

| ID     | Severity | Issue                                         | Resolution                                                                                                            |
| ------ | -------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| KI-000 | Medium   | `origin/main [gone]`                          | Empty GitHub repo had no branches. Fixed 2026-12-15 by pushing `main`. Tracking is healthy.                           |
| KI-001 | High     | Remote CircleCI not green                     | Project linked; pipeline **#2** on commit `3120d22` succeeded (`ci/circleci: verify`).                                |
| KI-006 | High     | Vitest forks failed on CircleCI (undici/zstd) | CI Node `22.14` incompatible with `undici@8.14.1` (`>=22.19.0`). Fixed with `cimg/node:22.23.4`. Remote verify green. |
| KI-007 | High     | CircleCI pipeline #5 red                      | Format check failed on `docs/screenshots/README.md`. Fixed in `3b65640`; pipeline **#6** `verify` **success**.        |

## KI-006 — Failure record (kept for audit)

**Symptom:**

```text
TypeError: Cannot read properties of undefined (reading 'bind')
  at node_modules/undici/lib/interceptor/decompress.js:78:30
[vitest-pool]: Failed to start forks worker.
```

**Root cause:** `jsdom@31.3.0` → `undici@8.14.1` requires Node `>=22.19.0`; CI used `22.14`.

**Fix:** CircleCI tag `22.23.4`, `.nvmrc` `22.23.4`, `engines.node >= 22.19.0`.

**Remote proof:** [Pipeline #2 verify job](https://app.circleci.com/workflow/9e6fbb37-f646-4e51-bfe8-9bc1a552cf02/job/74feeef8-2a1f-4afb-a757-a1bf3161d0b1) — success (12s).
