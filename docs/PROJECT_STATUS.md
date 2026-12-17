# Project Status — GENOVA

**Current milestone:** Milestone 2K — final project documentation alignment  
**Status:** `genova-api-dev` deployed; Preview proxy operational; **STOP** — not committed  
**Last updated:** 2026-12-17

## Active assignment

Development API Worker `genova-api-dev` is live with D1 `genova-dev`, the
Preview Pages `API` binding, and the Milestone 2G rate-limit bindings.
Authentication remains disabled. Do **not** enable live authentication,
migrate `genova-prod`, deploy Pages or production, or touch Worker `genova`
without approval.

## Checkpoints

| Item                                                           | Status                                                 |
| -------------------------------------------------------------- | ------------------------------------------------------ |
| Remote `genova-dev` schema `0001_init`                         | Done                                                   |
| Identity foundation                                            | Deployed to `genova-api-dev`; live auth still disabled |
| Deployment config repair (ADR-017)                             | Done                                                   |
| Preview API proxy (ADR-018)                                    | Operational on Preview `api-proxy-test`                |
| Request security, timing, errors, cookies (ADR-019 to ADR-022) | Deployed to `genova-api-dev`; auth remains disabled    |
| Development rate limiting (ADR-023)                            | Implemented and deployed to `genova-api-dev`           |
| `LOGIN_IP_LIMITER` `2101` / `REGISTER_IP_LIMITER` `2102`       | Live on `genova-api-dev`                               |
| D1 binding                                                     | `genova-dev` bound on `genova-api-dev`                 |
| Milestone 2H Preview verification                              | Passed                                                 |
| Milestone 2J documentation reconciliation                      | Done                                                   |
| Tests                                                          | 279 passed across 29 files                             |
| Authentication                                                 | Disabled                                               |
| Live session issuance, logout and 429 behaviour                | Untested while authentication is disabled              |
| Namespace account-wide uniqueness                              | Unverified                                             |
| Production Worker, Pages and D1                                | Unchanged; production Pages has no API binding         |
| Stray top-level Worker `genova-api` (0 D1)                     | Exists; untouched; decide later                        |
| SPA live auth cutover                                          | Blocked                                                |
| Google OAuth / email delivery                                  | Out of scope                                           |
| `genova-prod` migrate                                          | Blocked                                                |
| Git commit / push                                              | Awaiting review                                        |

## Live development deployment

| Item           | Value                                                   |
| -------------- | ------------------------------------------------------- |
| Worker         | `genova-api-dev`                                        |
| Version ID     | `4c763cc5-d4d6-43e3-9e09-254a9d053814`                  |
| Deployment ID  | `91d5ab1e-f0c1-4da7-89fc-4e175e85fe12`                  |
| Preview        | `https://api-proxy-test.genova-web.pages.dev`           |
| Preview proxy  | Pages `API` binding operational                         |
| Direct Worker  | `https://genova-api-dev.johnjoshuajj200.workers.dev`    |
| D1             | `genova-dev`                                            |
| Rate limits    | `LOGIN_IP_LIMITER` `2101`; `REGISTER_IP_LIMITER` `2102` |
| `AUTH_ENABLED` | `"false"`                                               |

## Resources

| Resource      | ID                                                  |
| ------------- | --------------------------------------------------- |
| Account       | `a8095668d26a41271e86e73a776f6abe`                  |
| `genova-dev`  | `9b1d1da9-6536-4104-afae-e6cae24a85c8`              |
| `genova-prod` | `17ccbdc6-38c8-4bb6-ba50-2054d4585bda` (unmigrated) |

## Next

Await review of the aligned documentation. Do not enable authentication or
deploy production without separate approval.
