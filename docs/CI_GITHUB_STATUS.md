# CI & GitHub Status — GENOVA

Last investigated: **2026-12-15**

## Git remote

| Check                            | Result                                              |
| -------------------------------- | --------------------------------------------------- |
| Remote URL                       | `https://github.com/johnjoshuajj200m/Genova.git`    |
| Default branch                   | `main`                                              |
| Local tracking                   | `main` → `origin/main` (healthy; `[gone]` resolved) |
| `.circleci/config.yml` on `main` | Present                                             |

## CircleCI first remote failure (KI-006)

| Item                 | Detail                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------- |
| Failure stage        | Unit tests / Vitest worker start                                                                   |
| Error                | `TypeError: Cannot read properties of undefined (reading 'bind')` in `undici/.../decompress.js:78` |
| CI Node (failed run) | `22.14` (`cimg/node:22.14`)                                                                        |
| Dependency chain     | `jsdom@31.3.0` → `undici@8.14.1`                                                                   |
| Undici requirement   | `engines.node: ">=22.19.0"`                                                                        |
| Local Node           | `v22.23.4` (tests pass)                                                                            |

## Remediation applied

| Change                 | Value                   |
| ---------------------- | ----------------------- |
| CircleCI executor tag  | `22.23.4` (was `22.14`) |
| Resource class         | `medium` (unchanged)    |
| `package.json` engines | `"node": ">=22.19.0"`   |
| `.nvmrc`               | `22.23.4`               |

## Current CircleCI config review

| Item              | Assessment                                       |
| ----------------- | ------------------------------------------------ |
| Config version    | `2.1`                                            |
| Orb               | `circleci/node@7.1.0`                            |
| Node image tag    | `22.23.4` — exists on Docker Hub; matches local  |
| Resource class    | `medium`                                         |
| Steps             | format → lint → typecheck → test → build         |
| Operational claim | **Not claimed** until a remote pipeline is green |

## Pipeline status

Awaiting the post-fix CircleCI run on `main`. Do not mark Milestone 0 complete until that job passes.
