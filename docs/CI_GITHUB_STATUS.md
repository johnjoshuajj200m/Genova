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

## Pipeline #5 failure (Milestone 1 visual foundation / KI-007)

| Item          | Detail                                                                                                                            |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Pipeline      | [#5](https://app.circleci.com/pipelines/github/johnjoshuajj200m/Genova/5)                                                         |
| Commit        | `d4966b3` — `feat: Milestone 1 visual foundation and application shells`                                                          |
| Workflow      | `continuous-integration`                                                                                                          |
| Failed job    | `verify` ([job](https://app.circleci.com/workflow/bbce1fbc-fe73-4b78-81ca-d458772dc535/job/2056d991-7f6b-4b85-a487-956127a56edf)) |
| Failed step   | **Format check** (`npm run format:check`) — exit 1 after ~1.8s                                                                    |
| Prior green   | Pipeline **#4** on `4060588` (docs) — success (~13.5s)                                                                            |
| Root cause    | Prettier rejected `docs/screenshots/README.md` table formatting on the committed Milestone 1 tree                                 |
| Not the cause | Dependencies, Node version, lint, typecheck, tests, or build (those steps never ran)                                              |

**Evidence (CircleCI step log):**

```text
> prettier --check .
Checking formatting...
[warn] docs/screenshots/README.md
[warn] Code style issues found in the above file. Run Prettier with --write to fix.
Exited with code exit status 1
```

**Repair:** Reformat `docs/screenshots/README.md` and ship Milestone 1 design revision in commit `3b65640`.

### Remote proof (pipeline #6)

| Item         | Result                                                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Pipeline     | [#6](https://app.circleci.com/pipelines/github/johnjoshuajj200m/Genova/6)                                                     |
| Commit       | `3b65640` — `fix: recover CircleCI #5 by formatting screenshots README`                                                       |
| Workflow     | `continuous-integration` — **success**                                                                                        |
| Job          | `verify` — **success**                                                                                                        |
| GitHub check | `ci/circleci: verify` — **success**                                                                                           |
| Job URL      | [verify job](https://app.circleci.com/workflow/39e3f524-1c2a-49bc-ae1b-6de0f93e58ee/job/9aca0b9a-701b-4d77-9f32-94ce46d38d8c) |

**Operational status:** Remote CircleCI is green again after KI-007. Phase 2 architecture may proceed.

## Pipeline #7 (Phase 2 architecture checkpoint)

| Item         | Result                                                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Pipeline     | [#7](https://app.circleci.com/pipelines/github/johnjoshuajj200m/Genova/7)                                                     |
| Commit       | `74fee81` — Phase 2 architecture + wireframes                                                                                 |
| Workflow     | `continuous-integration` — **success**                                                                                        |
| GitHub check | `ci/circleci: verify` — **success**                                                                                           |
| Job URL      | [verify job](https://app.circleci.com/workflow/f53ea254-3f6e-4bf6-841b-4ca331ad1ddd/job/90832f10-dcae-4b58-96f5-797848d0b2e2) |
