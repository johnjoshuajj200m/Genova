# GENOVA

African Queer Stories & Community.

GENOVA is a digital publishing and community platform for African queer writers,
readers and communities.

## Current milestone

**Milestone 0 — Project foundation** (GitHub connected; remote CircleCI setup pending)

Application product features (bookstore, social, messaging, payments, AI) are
intentionally not started.

Repository: [github.com/johnjoshuajj200m/Genova](https://github.com/johnjoshuajj200m/Genova)

CI/GitHub status: [`docs/CI_GITHUB_STATUS.md`](./docs/CI_GITHUB_STATUS.md)

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- Vitest + React Testing Library
- Oxlint + Prettier
- CircleCI (config present; prove with a real pipeline run)
- Cloudflare Workers / D1 / R2 (prepared, not activated)

## Getting started

```bash
npm install
npm run dev
```

## Quality commands

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
npm run verify
```

## Documentation

Start with [`AI_INSTRUCTIONS.md`](./AI_INSTRUCTIONS.md) and
[`docs/PROJECT_STATUS.md`](./docs/PROJECT_STATUS.md).
