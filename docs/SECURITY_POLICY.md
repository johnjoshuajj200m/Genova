# Security Policy — GENOVA

## Principle

Privacy and safety are fundamental. Genova serves a potentially vulnerable
community. Never assume frontend restrictions provide security.

## Requirements to plan for

- Pseudonymous accounts
- Private profile settings
- Protected user information
- Server-side authorization
- Secure file access
- Blocking and reporting
- Moderation capabilities
- Rate limiting
- Account deletion
- Appropriate data retention

## Milestone 0 baseline

- Secrets are not embedded in frontend source.
- `.env` files are gitignored; `.env.example` contains non-secret placeholders only.
- No authentication claims are made yet because auth is not implemented.
- Cloudflare credentials are not configured.
- CircleCI project is not linked yet; when linking, grant least privilege and do
  not store production secrets in CircleCI until a later approved milestone.
- Do not claim a security feature complete until it has been tested.

## Rules for contributors and AI agents

1. Never commit API keys, tokens, private keys or production credentials.
2. Never put privileged credentials in `VITE_*` variables.
3. Prefer least privilege for future Worker bindings and tokens.
4. Document threat-relevant decisions in `docs/DECISIONS.md`.
5. Treat unresolved security defects as blockers in `docs/KNOWN_ISSUES.md`.

## Incident posture (future)

When auth and user data exist, define reporting, rotation and disclosure steps.
Until then, any credential exposure must be rotated immediately and recorded.
