# Known Issues — GENOVA

## Open

| ID     | Severity                | Issue                       | Notes                                                                                                                                    |
| ------ | ----------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| KI-001 | High (Milestone 0 gate) | CircleCI project not linked | Config is on GitHub `main`; CircleCI API returns 404 for `gh/johnjoshuajj200m/Genova`. Manual CircleCI setup required — see steps below. |
| KI-002 | Info                    | Playwright not installed    | Original roadmap lists Playwright; deferred until UI flows exist. Recommendation: Milestone 1+.                                          |
| KI-003 | Info                    | Cloudflare not activated    | Example config only; no Workers/D1/R2 resources created.                                                                                 |
| KI-004 | Info                    | ESLint not installed        | Vite 8 scaffold uses Oxlint; Prettier covers formatting. Recommendation: keep Oxlint for now (see ADR-006).                              |
| KI-005 | Info                    | `gh` CLI missing locally    | Optional; GitHub work used `git` + REST API.                                                                                             |

## Resolved

| ID     | Severity | Issue                | Resolution                                                                                                             |
| ------ | -------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| KI-000 | Medium   | `origin/main [gone]` | Empty GitHub repo had no branches. Fixed 2026-12-15 by pushing `main` (`840e29b` and follow-ups). Tracking is healthy. |

## KI-001 — Exact steps required from you (CircleCI)

I cannot complete these without your GitHub/CircleCI authorization in a browser.

1. Open [https://circleci.com/signup/](https://circleci.com/signup/) (or log in if you already have an account).
2. Choose **Sign up with GitHub** / connect the GitHub account that owns `johnjoshuajj200m`.
3. Approve CircleCI’s GitHub App / OAuth permissions when prompted (repo access for `Genova`).
4. In CircleCI, open **Projects** and find **Genova** (`johnjoshuajj200m/Genova`).
5. Click **Set Up Project**.
6. Select **Fastest** / use the existing config (`.circleci/config.yml` already on `main`). Do **not** replace it with a sample config.
7. Trigger the first pipeline (Set Up Project usually starts one; otherwise push an empty commit or use **Trigger Pipeline**).
8. Stay on the Free plan unless you explicitly approve paid usage (no card required for Free).
9. Wait for workflow `continuous-integration` / job `verify` to finish green.
10. Reply here with the pipeline URL (or confirm success) so documentation can mark KI-001 resolved and CircleCI operational.

Optional verification after setup:

- Pipeline should run: format check → lint → typecheck → unit tests → production build
- Artifacts should include `dist`
