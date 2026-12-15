# CI & GitHub Status — GENOVA

Last updated: **2026-12-15**

## Git remote

| Check          | Result                                                       |
| -------------- | ------------------------------------------------------------ |
| Remote URL     | `https://github.com/johnjoshuajj200m/Genova.git`             |
| Default branch | `main`                                                       |
| Tracking       | `main` → `origin/main` (healthy)                             |
| Fix commit     | `3120d22` — `fix: align CI Node to 22.23.4 for undici/jsdom` |

## CircleCI first remote failure (pipeline #1 era / KI-006)

| Item             | Detail                                                       |
| ---------------- | ------------------------------------------------------------ |
| Failure          | Vitest forks / `undici` `decompress.js` `.bind` on undefined |
| CI Node (failed) | `22.14`                                                      |
| Chain            | `jsdom@31.3.0` → `undici@8.14.1` (`engines.node >= 22.19.0`) |
| Local Node       | `v22.23.4`                                                   |

## Remediation

| Change                 | Value                 |
| ---------------------- | --------------------- |
| CircleCI executor tag  | `22.23.4`             |
| Resource class         | `medium`              |
| `package.json` engines | `"node": ">=22.19.0"` |
| `.nvmrc`               | `22.23.4`             |

## Remote pipeline result (verified)

| Item         | Result                                                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Pipeline     | [#2](https://app.circleci.com/pipelines/github/johnjoshuajj200m/Genova/2)                                                     |
| Workflow     | `continuous-integration` — **success**                                                                                        |
| Job          | `verify` — **success** (12s)                                                                                                  |
| GitHub check | `ci/circleci: verify` — **success**                                                                                           |
| Job URL      | [verify job](https://app.circleci.com/workflow/9e6fbb37-f646-4e51-bfe8-9bc1a552cf02/job/74feeef8-2a1f-4afb-a757-a1bf3161d0b1) |

**Operational status:** Remote CircleCI verify pipeline has succeeded for commit `3120d22`.
