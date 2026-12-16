# Project Status — GENOVA

**Current milestone:** Milestone 4 — remote D1 development schema  
**Status:** `0001_init` applied on remote `genova-dev`; verified; **STOP** before prod migrate / auth  
**Last updated:** 2026-12-16

## Active assignment

Development D1 schema is live on Cloudflare (Workers Free). Do **not** migrate
`genova-prod`, deploy `genova-api-*`, activate authentication, or create R2
without explicit approval. Do **not** modify the existing Worker named `genova`.

## Checkpoints

| Item                                           | Status                               |
| ---------------------------------------------- | ------------------------------------ |
| Remote D1 `genova-dev` / `genova-prod` created | Done                                 |
| `wrangler.jsonc` real UUIDs                    | Done — pipeline **#23** `5657690`    |
| Remote migrate `0001_init` on `genova-dev`     | Done — applied `2026-12-16 00:12:12` |
| Post-migration verification (22 tables)        | Done                                 |
| Remote migrate `genova-prod`                   | Blocked — needs approval             |
| Live auth / OAuth                              | Blocked                              |
| R2 / Workers Paid                              | Not started                          |

## Resources

| Resource      | ID                                                           |
| ------------- | ------------------------------------------------------------ |
| Account       | `a8095668d26a41271e86e73a776f6abe`                           |
| `genova-dev`  | `9b1d1da9-6536-4104-afae-e6cae24a85c8`                       |
| `genova-prod` | `17ccbdc6-38c8-4bb6-ba50-2054d4585bda` (empty; not migrated) |

## Next

Await approval before production migration or Phase 3 authentication.
