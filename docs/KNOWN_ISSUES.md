# Known Issues — GENOVA

## Open

| ID     | Severity                | Issue                         | Notes                                                                                                                |
| ------ | ----------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| KI-001 | High (Milestone 0 gate) | Remote CircleCI not yet green | Project is linked and has run; first verify job failed on Node/undici (KI-006). Fix pushed; awaiting green pipeline. |
| KI-002 | Info                    | Playwright not installed      | Original roadmap lists Playwright; deferred until UI flows exist. Recommendation: Milestone 1+.                      |
| KI-003 | Info                    | Cloudflare not activated      | Example config only; no Workers/D1/R2 resources created.                                                             |
| KI-004 | Info                    | ESLint not installed          | Vite 8 scaffold uses Oxlint; Prettier covers formatting. Recommendation: keep Oxlint for now (see ADR-006).          |
| KI-005 | Info                    | `gh` CLI missing locally      | Optional; GitHub work used `git` + REST API.                                                                         |

## Resolved

| ID     | Severity | Issue                                         | Resolution                                                                                                                                                   |
| ------ | -------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| KI-000 | Medium   | `origin/main [gone]`                          | Empty GitHub repo had no branches. Fixed 2026-12-15 by pushing `main`. Tracking is healthy.                                                                  |
| KI-006 | High     | Vitest forks failed on CircleCI (undici/zstd) | Root cause: CI Node `22.14` + `jsdom` → `undici@8.14.1` (`engines.node >= 22.19.0`). Fixed by moving CI to `cimg/node:22.23.4` (matches local). See ADR-008. |

## KI-006 — Original failure (recorded)

**Symptom:** CircleCI unit tests failed during Vitest worker init:

```text
TypeError: Cannot read properties of undefined (reading 'bind')
  at node_modules/undici/lib/interceptor/decompress.js:78:30
[vitest-pool]: Failed to start forks worker.
```

Affected files: `Button.test.tsx`, `HomePage.test.tsx`, `brand.test.ts`.

**Root cause (verified):**

| Fact                 | Value                                                                                        |
| -------------------- | -------------------------------------------------------------------------------------------- |
| CI Node (before fix) | `cimg/node:22.14` → Node 22.14.0                                                             |
| Local Node           | `v22.23.4`                                                                                   |
| Undici installer     | `jsdom@31.3.0` (devDependency of Vitest jsdom env)                                           |
| Undici version       | `8.14.1`                                                                                     |
| Undici engines       | `node: ">=22.19.0"`                                                                          |
| Failure mechanism    | `createZstdDecompress.bind(...)` when `createZstdDecompress` is undefined on Node &lt; 22.19 |

**Fix:** CI tag `22.23.4`; `package.json` `engines.node >= 22.19.0`; `.nvmrc` `22.23.4`. No test assertions removed; no unrelated dependency upgrades.

## KI-001 — Confirm green pipeline

After the Node runtime fix lands on `main`, confirm workflow `continuous-integration` / job `verify` is green, then reply with the pipeline URL so docs can mark KI-001 resolved.
