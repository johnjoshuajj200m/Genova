/**
 * Guarded entry point for deploying (or dry-running) the Genova API Worker.
 *
 *   node scripts/worker-deploy.mjs dev [--dry-run]
 *   node scripts/worker-deploy.mjs production [--dry-run]
 *
 * Uses only stable Wrangler CLI behaviour (no unstable APIs). A passing dry-run is a
 * LOCAL bundling/config check; it does not prove the remote deployment will succeed.
 */
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  API_CONFIG_PATH,
  APPROVED_TARGETS,
  buildWranglerArgs,
  checkProcessEnv,
  parseArgs,
  parseJsonc,
  validateApiConfig,
  validateRootTripwire,
} from './worker-guard.mjs'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

function main() {
  const request = parseArgs(process.argv.slice(2))
  checkProcessEnv(request, process.env)

  const rootConfig = parseJsonc(readFileSync(path.join(rootDir, 'wrangler.jsonc'), 'utf8'))
  validateRootTripwire(rootConfig)

  const apiConfig = parseJsonc(readFileSync(path.join(rootDir, API_CONFIG_PATH), 'utf8'))
  validateApiConfig(apiConfig)

  const target = APPROVED_TARGETS[request.envName]
  console.log(
    `[worker-guard] ${request.dryRun ? 'DRY RUN (local only)' : 'DEPLOY'} -> Worker "${target.workerName}", D1 ${target.d1Name} (${target.d1Id})`,
  )

  const wranglerBin = path.join(rootDir, 'node_modules', 'wrangler', 'bin', 'wrangler.js')
  const result = spawnSync(process.execPath, [wranglerBin, ...buildWranglerArgs(request)], {
    cwd: rootDir,
    stdio: 'inherit',
  })
  process.exit(result.status ?? 1)
}

try {
  main()
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
