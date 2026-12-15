# AI Instructions — GENOVA

Read this file at the start of every AI coding session.

## Product

GENOVA is a digital publishing and community platform for African queer writers,
readers and communities. Brand identity: African Queer Stories & Community.

This is a long-term product. Prefer maintainability, security, stability and
disciplined engineering over speed.

## Mandatory session workflow

1. Read `AI_INSTRUCTIONS.md` (this file).
2. Read `docs/PROJECT_STATUS.md`.
3. Read relevant architecture docs (`docs/ARCHITECTURE.md`, schema, security).
4. Understand the current milestone and assigned task only.
5. Implement only the assigned task.
6. Run relevant tests (`npm run test`, plus lint/typecheck/build when touching tooling).
7. Update project documentation to match reality.
8. Record unresolved problems in `docs/KNOWN_ISSUES.md`.
9. Report exactly what was completed and what remains.

## Hard rules

- One milestone at a time. One assigned feature at a time.
- Do not reuse, copy or import code from previous Genova repositories.
- Do not invent a new brand identity or introduce unapproved colours.
- Approved colours: Forest `#253D35`, Ivory `#F7F3EB`, Terracotta `#B65E50`,
  Charcoal `#292725`, Soft Sand `#E6DDD0`.
- Typography: Playfair Display (headings), Inter (UI/body).
- Do not activate paid services or add paid dependencies without explicit approval.
- Before any external service integration, verify current free-tier, billing and
  inactivity policies; record findings in `docs/DECISIONS.md`.
- Never expose secrets or privileged credentials in frontend code.
- Never mark untested features as completed.
- Never fabricate test results.
- Never disable tests to make builds pass.
- Never present placeholder behaviour as completed product functionality.
- Do not move to the next milestone while the current quality gate fails.
- Stop after completing the assigned milestone and wait for explicit approval.

## Security posture

Genova serves a potentially vulnerable community. Privacy and safety are
fundamental. Prefer server-side authorization, least privilege, pseudonymous
accounts, private profiles, secure file access, blocking/reporting, moderation,
rate limiting, account deletion and careful retention. Frontend checks are not
security controls.

## Stack (current)

- Frontend: React, TypeScript, Vite, Tailwind CSS, React Router
- Tests: Vitest, React Testing Library (Playwright planned later — ADR-006)
- Lint/format: Oxlint, Prettier (ESLint not used — ADR-006)
- Planned backend: Cloudflare Workers, D1, R2 (not activated)
- CI: CircleCI on GitHub `main`; remote `verify` succeeded (Node 22.23.4)
- VCS: Git + GitHub (`johnjoshuajj200m/Genova`)
- Brand logo: `public/brand/genova-logo.jpg` (approved artwork — ADR-010)
- Node: `>=22.19.0` (`.nvmrc` / CI: `22.23.4`) because `jsdom` → `undici@8.14.1`
- Current milestone: see `docs/PROJECT_STATUS.md` (do not skip ahead)

## Documentation map

| File                        | Purpose                           |
| --------------------------- | --------------------------------- |
| `docs/PROJECT_OVERVIEW.md`  | Product identity and goals        |
| `docs/MASTER_ROADMAP.md`    | Milestone plan                    |
| `docs/PROJECT_STATUS.md`    | Current milestone and gate status |
| `docs/DAILY_PROGRESS.md`    | Session-by-session progress log   |
| `docs/ARCHITECTURE.md`      | Modular monolith structure        |
| `docs/DATABASE_SCHEMA.md`   | Schema plans and migration rules  |
| `docs/SECURITY_POLICY.md`   | Security and privacy requirements |
| `docs/DEVELOPMENT_RULES.md` | Engineering rules                 |
| `docs/KNOWN_ISSUES.md`      | Open problems                     |
| `docs/DECISIONS.md`         | Architecture Decision Records     |

## Quality gate before claiming work complete

Run and report actual results for:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run build
```

Or the aggregate:

```bash
npm run verify
```
