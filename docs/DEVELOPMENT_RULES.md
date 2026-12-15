# Development Rules — GENOVA

## Workflow

1. One milestone at a time.
2. One assigned feature at a time.
3. Preserve a working Git commit before significant changes.
4. Run relevant tests before claiming completion.
5. Update documentation with every meaningful change.
6. Stop at milestone boundaries until explicitly approved to continue.

## Code quality

- Strict TypeScript.
- Consistent error handling.
- Clear feature boundaries.
- Reusable components over duplication.
- No unnecessary dependencies.
- No unnecessary refactoring.
- No overwriting working components without justification.

## Dependencies and services

- Do not install dependencies casually.
- Do not activate paid services without explicit approval.
- Before integrating an external service, verify current free-tier requirements,
  billing restrictions and inactivity policies; record results in `DECISIONS.md`.

## Testing

- Never disable tests to make builds pass.
- Never fabricate test results.
- Never mark untested features as completed.
- Never present placeholders as completed product functionality.
- Current lint tool is **Oxlint** (not ESLint). Do not add a second linter
  without an ADR.
- Playwright is planned but not installed; do not claim E2E coverage yet.

## GitHub / CI

- Remote: `origin` → `https://github.com/johnjoshuajj200m/Genova.git`
- Do not claim CircleCI operational until a real remote pipeline is green.
- Setup status and manual steps: `docs/CI_GITHUB_STATUS.md`, `docs/KNOWN_ISSUES.md`

## Database

- No silent database changes.
- Migrations are mandatory once D1 is introduced.

## Brand

Use only the approved palette and typography. Do not invent alternate identities.

## Commands

```bash
npm run dev
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
npm run verify
```
