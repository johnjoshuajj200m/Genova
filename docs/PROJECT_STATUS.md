# Project Status — GENOVA

**Current milestone:** Member experience refinement (shell, discovery, community, bookshelf)  
**Status:** Complete + remote CI green through pipeline **#16**; docs/screenshots closeout on this commit  
**Last updated:** 2026-12-15

## Active assignment

Polished illustrative member experience on `main`. Do **not** implement live
authentication or activate Cloudflare Workers/D1/R2 until explicitly approved.
Public landing remains preserved.

## Checkpoints

| Item                            | Status                            |
| ------------------------------- | --------------------------------- |
| Consistent MemberShell + icons  | Done — pipeline **#11** `abb5c73` |
| Home literary discovery shelves | Done — pipeline **#12** `89c3435` |
| Community ≠ Following feeds     | Done — pipeline **#13** `b589189` |
| Bookshelf + reading UI          | Done — pipeline **#14** `ae12b6b` |
| Search / profile / discover     | Done — pipeline **#15** `bbadc40` |
| Explicit `/preview-ack` gate    | Done — pipeline **#16** `dd738ad` |
| Local `npm run verify`          | Passed (23 tests)                 |
| Screenshots `m2-*`              | Captured                          |
| Live auth / Workers             | Blocked — needs approval          |

## Next

**STOP.** Await approval before connecting authentication backends.
