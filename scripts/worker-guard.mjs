/**
 * Deployment guard for the Genova API Worker (ADR-017).
 *
 * Pure functions only (no I/O, no Wrangler APIs) so they can be unit tested.
 * The guard permits exactly two Worker names and refuses everything else. It never
 * supplies `--name`; the Worker name must come from workers/api/wrangler.jsonc.
 */

/** Relative path (from repo root) of the only deployable Wrangler config. */
export const API_CONFIG_PATH = 'workers/api/wrangler.jsonc'

/** Names that must never be deployed from this repository's API config. */
export const FORBIDDEN_WORKER_NAMES = ['genova', 'genova-api']

/** The only approved targets. UUIDs are the verified Cloudflare D1 database ids. */
export const APPROVED_TARGETS = {
  dev: {
    workerName: 'genova-api-dev',
    appEnv: 'development',
    d1Name: 'genova-dev',
    d1Id: '9b1d1da9-6536-4104-afae-e6cae24a85c8',
  },
  production: {
    workerName: 'genova-api-production',
    appEnv: 'production',
    d1Name: 'genova-prod',
    d1Id: '17ccbdc6-38c8-4bb6-ba50-2054d4585bda',
  },
}

export const PRODUCTION_CONFIRM_VAR = 'GENOVA_CONFIRM_PRODUCTION'
export const PRODUCTION_CONFIRM_VALUE = 'genova-api-production'

/** Variables that indicate a Git/CI build or a name override. Real deploys refuse these. */
const CI_VARS = [
  'CI',
  'CIRCLECI',
  'WORKERS_CI',
  'GITHUB_ACTIONS',
  'WRANGLER_CI_OVERRIDE_NAME',
  'WRANGLER_CI_MATCH_TAG',
]

const FORBIDDEN_TOP_LEVEL_KEYS = [
  'name',
  'main',
  'assets',
  'd1_databases',
  'vars',
  'routes',
  'route',
  'kv_namespaces',
  'r2_buckets',
  'services',
  'durable_objects',
  'triggers',
  'site',
  'pages_build_output_dir',
  'workers_dev',
  'ratelimits',
]

const ALLOWED_ENV_KEYS = ['name', 'main', 'vars', 'd1_databases', 'ratelimits']

/** Approved development rate-limit bindings. Production must not declare any. */
export const APPROVED_DEV_RATELIMITS = [
  {
    name: 'LOGIN_IP_LIMITER',
    namespace_id: '2101',
    simple: { limit: 10, period: 60 },
  },
  {
    name: 'REGISTER_IP_LIMITER',
    namespace_id: '2102',
    simple: { limit: 5, period: 60 },
  },
]

/**
 * Parses JSONC (comments + trailing commas). String-aware, so `//` inside a URL string is kept.
 * @param {string} text
 * @returns {unknown}
 */
export function parseJsonc(text) {
  let out = ''
  let i = 0
  let inString = false
  while (i < text.length) {
    const ch = text[i]
    const next = text[i + 1]
    if (inString) {
      out += ch
      if (ch === '\\') {
        out += next ?? ''
        i += 2
        continue
      }
      if (ch === '"') inString = false
      i += 1
      continue
    }
    if (ch === '"') {
      inString = true
      out += ch
      i += 1
    } else if (ch === '/' && next === '/') {
      while (i < text.length && text[i] !== '\n') i += 1
    } else if (ch === '/' && next === '*') {
      i += 2
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i += 1
      i += 2
    } else {
      out += ch
      i += 1
    }
  }
  // Remove trailing commas outside strings.
  let cleaned = ''
  inString = false
  for (let j = 0; j < out.length; j += 1) {
    const ch = out[j]
    if (inString) {
      cleaned += ch
      if (ch === '\\') {
        cleaned += out[j + 1] ?? ''
        j += 1
      } else if (ch === '"') inString = false
      continue
    }
    if (ch === '"') {
      inString = true
      cleaned += ch
      continue
    }
    if (ch === ',') {
      let k = j + 1
      while (k < out.length && /\s/.test(out[k])) k += 1
      if (out[k] === '}' || out[k] === ']') continue
    }
    cleaned += ch
  }
  return JSON.parse(cleaned)
}

function fail(message) {
  throw new Error(`Deployment guard: ${message}`)
}

/**
 * Validates CLI arguments: exactly one approved environment, plus optional `--dry-run`.
 * Anything else (including --name, -c/--config, -e/--env, --assets, --script) is refused.
 * @param {string[]} args
 * @returns {{ envName: 'dev' | 'production', dryRun: boolean }}
 */
export function parseArgs(args) {
  const positional = []
  let dryRun = false
  for (const arg of args) {
    if (arg === '--dry-run') {
      dryRun = true
    } else if (arg.startsWith('-')) {
      fail(`argument "${arg}" is not allowed. Only an environment name and --dry-run are accepted.`)
    } else {
      positional.push(arg)
    }
  }
  if (positional.length !== 1) {
    fail('expected exactly one environment: "dev" or "production".')
  }
  const envName = positional[0]
  if (!Object.hasOwn(APPROVED_TARGETS, envName)) {
    fail(`unknown environment "${envName}". Approved: dev, production.`)
  }
  return { envName: /** @type {'dev' | 'production'} */ (envName), dryRun }
}

/**
 * Validates the process environment for the requested action.
 * @param {{ envName: 'dev' | 'production', dryRun: boolean }} request
 * @param {Record<string, string | undefined>} processEnv
 */
export function checkProcessEnv(request, processEnv) {
  if (processEnv.WRANGLER_CI_OVERRIDE_NAME) {
    fail('WRANGLER_CI_OVERRIDE_NAME is set; it would override the Worker name. Unset it.')
  }
  if (processEnv.CLOUDFLARE_ENV && processEnv.CLOUDFLARE_ENV !== request.envName) {
    fail(
      `CLOUDFLARE_ENV="${processEnv.CLOUDFLARE_ENV}" conflicts with requested environment "${request.envName}".`,
    )
  }
  if (request.dryRun) return
  const present = CI_VARS.filter((name) => processEnv[name])
  if (present.length > 0) {
    fail(`refusing to deploy from CI/Git builds (${present.join(', ')} set). Deploy locally only.`)
  }
  if (
    request.envName === 'production' &&
    processEnv[PRODUCTION_CONFIRM_VAR] !== PRODUCTION_CONFIRM_VALUE
  ) {
    fail(
      `production deploys require ${PRODUCTION_CONFIRM_VAR}=${PRODUCTION_CONFIRM_VALUE} (and explicit approval).`,
    )
  }
}

/**
 * Validates the API Wrangler config. Always checks BOTH environments so a tampered
 * production block is caught even when deploying dev.
 * @param {unknown} config parsed workers/api/wrangler.jsonc
 */
export function validateApiConfig(config) {
  if (!config || typeof config !== 'object') fail('Wrangler config is not an object.')
  const cfg = /** @type {Record<string, any>} */ (config)

  for (const key of FORBIDDEN_TOP_LEVEL_KEYS) {
    if (key in cfg) {
      fail(
        `top-level "${key}" is forbidden; every deployable setting must live in env.dev / env.production.`,
      )
    }
  }

  const envs = cfg.env
  if (!envs || typeof envs !== 'object') fail('config has no "env" block.')
  const envNames = Object.keys(envs).sort()
  if (envNames.join(',') !== 'dev,production') {
    fail(
      `environments must be exactly dev and production (found: ${envNames.join(', ') || 'none'}).`,
    )
  }

  for (const [envName, target] of Object.entries(APPROVED_TARGETS)) {
    const block = envs[envName]
    const extra = Object.keys(block).filter((key) => !ALLOWED_ENV_KEYS.includes(key))
    if (extra.length > 0) fail(`env.${envName} has unapproved keys: ${extra.join(', ')}.`)
    if (FORBIDDEN_WORKER_NAMES.includes(block.name)) {
      fail(`env.${envName}.name "${block.name}" is a forbidden Worker name.`)
    }
    if (block.name !== target.workerName) {
      fail(`env.${envName}.name must be "${target.workerName}" (found "${block.name}").`)
    }
    if (block.main !== 'src/index.ts') fail(`env.${envName}.main must be "src/index.ts".`)
    if (block.vars?.APP_ENV !== target.appEnv) {
      fail(`env.${envName}.vars.APP_ENV must be "${target.appEnv}".`)
    }
    if (block.vars?.AUTH_ENABLED !== 'false') {
      fail(
        `env.${envName}.vars.AUTH_ENABLED must be "false". Live authentication is not approved for deployment.`,
      )
    }
    const dbs = block.d1_databases
    if (!Array.isArray(dbs) || dbs.length !== 1) {
      fail(`env.${envName} must declare exactly one D1 database.`)
    }
    const [db] = dbs
    if (db.binding !== 'DB') fail(`env.${envName} D1 binding must be named "DB".`)
    if (db.database_name !== target.d1Name || db.database_id !== target.d1Id) {
      fail(`env.${envName} D1 must be ${target.d1Name} (${target.d1Id}).`)
    }

    if (envName === 'production') {
      if ('ratelimits' in block) {
        fail('env.production must not declare ratelimits.')
      }
    } else {
      validateDevRatelimits(block.ratelimits)
    }
  }
}

/**
 * Development must declare exactly the approved login and registration limiters.
 * @param {unknown} ratelimits
 */
function validateDevRatelimits(ratelimits) {
  if (!Array.isArray(ratelimits)) {
    fail('env.dev.ratelimits must be the approved login and registration bindings.')
  }
  if (ratelimits.length !== APPROVED_DEV_RATELIMITS.length) {
    fail('env.dev.ratelimits must contain exactly the approved login and registration bindings.')
  }

  const seenNames = new Set()
  const seenNamespaces = new Set()
  for (const [index, expected] of APPROVED_DEV_RATELIMITS.entries()) {
    const binding = ratelimits[index]
    if (!binding || typeof binding !== 'object') {
      fail(`env.dev.ratelimits[${index}] must be an object.`)
    }
    const extra = Object.keys(binding).filter(
      (key) => !['name', 'namespace_id', 'simple'].includes(key),
    )
    if (extra.length > 0) {
      fail(`env.dev.ratelimits[${index}] has unapproved keys: ${extra.join(', ')}.`)
    }
    if (binding.name !== expected.name) {
      fail(`env.dev.ratelimits[${index}].name must be "${expected.name}".`)
    }
    if (typeof binding.namespace_id !== 'string' || binding.namespace_id.length === 0) {
      fail(`env.dev.ratelimits[${index}].namespace_id must be a non-empty string.`)
    }
    if (seenNames.has(binding.name) || seenNamespaces.has(binding.namespace_id)) {
      fail('env.dev.ratelimits names and namespace_id values must be unique.')
    }
    seenNames.add(binding.name)
    seenNamespaces.add(binding.namespace_id)
    if (binding.namespace_id !== expected.namespace_id) {
      fail(`env.dev.ratelimits[${index}].namespace_id must be "${expected.namespace_id}".`)
    }
    if (!binding.simple || typeof binding.simple !== 'object') {
      fail(`env.dev.ratelimits[${index}].simple must be an object.`)
    }
    const simpleExtra = Object.keys(binding.simple).filter(
      (key) => !['limit', 'period'].includes(key),
    )
    if (simpleExtra.length > 0) {
      fail(`env.dev.ratelimits[${index}].simple has unapproved keys: ${simpleExtra.join(', ')}.`)
    }
    if (
      binding.simple.limit !== expected.simple.limit ||
      binding.simple.period !== expected.simple.period
    ) {
      fail(
        `env.dev.ratelimits[${index}].simple must be limit ${expected.simple.limit} and period ${expected.simple.period}.`,
      )
    }
  }
}

/**
 * The repo-root wrangler.jsonc must stay a non-deployable tripwire.
 * @param {unknown} config parsed root wrangler.jsonc
 */
export function validateRootTripwire(config) {
  if (!config || typeof config !== 'object') fail('root wrangler.jsonc is not an object.')
  const present = FORBIDDEN_TOP_LEVEL_KEYS.concat(['env']).filter((key) => key in config)
  if (present.length > 0) {
    fail(`root wrangler.jsonc must stay non-deployable but declares: ${present.join(', ')}.`)
  }
}

/**
 * Builds the exact Wrangler argument list. Never includes --name.
 * @param {{ envName: 'dev' | 'production', dryRun: boolean }} request
 * @returns {string[]}
 */
export function buildWranglerArgs(request) {
  const args = ['deploy', '-c', API_CONFIG_PATH, '-e', request.envName]
  if (request.dryRun) args.push('--dry-run', '--outdir=.wrangler/dry-run')
  return args
}
