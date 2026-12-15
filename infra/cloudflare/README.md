# Cloudflare integration (prepared, not activated)

GENOVA plans to use Cloudflare Workers, D1 and R2. Milestone 0 prepares the
repository layout and documentation only.

## What is intentionally not done yet

- No Cloudflare account resources have been created from this repository.
- No paid plan has been activated.
- Wrangler is not installed as a dependency yet (avoids unused tooling noise).
- No production deploy pipeline for Workers exists yet.

## Free-tier notes (verify before activation)

Before integrating Cloudflare services, re-check current Cloudflare free-tier
limits, billing defaults, Workers Paid plan requirements, D1/R2 quotas and any
inactivity or cleanup policies. Do not assume historical free-tier behaviour.

Document the verified constraints in `docs/DECISIONS.md` when activation is
approved.

## Planned layout

| Path                                     | Purpose                          |
| ---------------------------------------- | -------------------------------- |
| `infra/cloudflare/wrangler.toml.example` | Example Workers / D1 / R2 config |
| `workers/` (future)                      | Worker entrypoints and modules   |
| `migrations/` (future)                   | D1 SQL migrations                |

## Activation checklist (later milestone)

1. Explicit product approval to connect Cloudflare.
2. Verify current free-tier / billing constraints.
3. Add Wrangler as a controlled dependency.
4. Copy `wrangler.toml.example` → `wrangler.toml` (gitignored secrets stay out).
5. Create D1 / R2 resources only after naming and retention decisions are documented.
6. Keep privileged credentials in Worker secrets / `.dev.vars`, never in frontend `VITE_*` values.
