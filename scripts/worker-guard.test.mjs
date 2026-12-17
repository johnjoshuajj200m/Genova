import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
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
const read = (rel) => readFileSync(path.join(rootDir, rel), 'utf8')
const realApiConfig = () => parseJsonc(read(API_CONFIG_PATH))
const clone = (value) => JSON.parse(JSON.stringify(value))

describe('parseJsonc', () => {
  it('keeps // inside strings and removes comments and trailing commas', () => {
    const parsed = parseJsonc(`{
      // line comment
      "url": "http://localhost:5173", /* block */
      "list": [1, 2,],
    }`)
    expect(parsed).toEqual({ url: 'http://localhost:5173', list: [1, 2] })
  })
})

describe('real configuration files', () => {
  it('workers/api/wrangler.jsonc passes the guard', () => {
    expect(() => validateApiConfig(realApiConfig())).not.toThrow()
  })

  it('dev binds DB to genova-dev with the preserved UUID', () => {
    const dev = realApiConfig().env.dev
    expect(dev.name).toBe('genova-api-dev')
    expect(dev.d1_databases).toEqual([
      {
        binding: 'DB',
        database_name: 'genova-dev',
        database_id: '9b1d1da9-6536-4104-afae-e6cae24a85c8',
        migrations_dir: 'migrations',
      },
    ])
  })

  it('production keeps its UUID and Worker name; auth disabled in both envs', () => {
    const config = realApiConfig()
    expect(config.env.production.name).toBe('genova-api-production')
    expect(config.env.production.d1_databases[0].database_id).toBe(
      '17ccbdc6-38c8-4bb6-ba50-2054d4585bda',
    )
    expect(config.env.dev.vars.AUTH_ENABLED).toBe('false')
    expect(config.env.production.vars.AUTH_ENABLED).toBe('false')
  })

  it('dev declares the approved login and registration rate limits only', () => {
    const config = realApiConfig()
    expect(config.env.dev.ratelimits).toEqual([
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
    ])
    expect(config.env.production).not.toHaveProperty('ratelimits')
    expect(config.env.dev.ratelimits[0].namespace_id).toBe('2101')
    expect(config.env.dev.ratelimits[1].namespace_id).toBe('2102')
    expect(config.env.dev.ratelimits[0].namespace_id).not.toBe(
      config.env.dev.ratelimits[1].namespace_id,
    )
  })

  it('has no top-level name/main, so deploying without -e cannot target a Worker', () => {
    const config = realApiConfig()
    expect(config).not.toHaveProperty('name')
    expect(config).not.toHaveProperty('main')
    expect(config).not.toHaveProperty('d1_databases')
  })

  it('repo-root wrangler.jsonc is a non-deployable tripwire', () => {
    const root = parseJsonc(read('wrangler.jsonc'))
    expect(() => validateRootTripwire(root)).not.toThrow()
    expect(root).not.toHaveProperty('name')
    expect(root).not.toHaveProperty('main')
    expect(root).not.toHaveProperty('assets')
  })

  it('package.json has no raw wrangler deploy or --name override', () => {
    const scripts = JSON.parse(read('package.json')).scripts
    for (const [key, command] of Object.entries(scripts)) {
      expect(command, key).not.toMatch(/wrangler\s+deploy/)
      expect(command, key).not.toMatch(/--name\b/)
    }
    expect(scripts['worker:deploy:dev']).toBe('node scripts/worker-deploy.mjs dev')
    expect(scripts['worker:deploy:production']).toBe('node scripts/worker-deploy.mjs production')
    expect(scripts['worker:dry-run']).toBe('node scripts/worker-deploy.mjs dev --dry-run')
  })

  it('every package.json wrangler d1 command uses the api config and genova-dev only', () => {
    const scripts = JSON.parse(read('package.json')).scripts
    for (const [key, command] of Object.entries(scripts)) {
      if (!/wrangler\s+d1/.test(command)) continue
      expect(command, key).toContain('-c workers/api/wrangler.jsonc')
      expect(command, key).toContain('--local')
      expect(command, key).not.toContain('genova-prod')
    }
  })

  it('CircleCI never deploys', () => {
    const circle = read('.circleci/config.yml')
    expect(circle).not.toMatch(/wrangler\s+deploy|worker:deploy|CLOUDFLARE_API_TOKEN/)
  })
})

describe('validateApiConfig rejects unsafe configuration', () => {
  it.each([
    ['top-level name', (c) => (c.name = 'genova-api')],
    ['top-level main', (c) => (c.main = 'src/index.ts')],
    ['top-level assets', (c) => (c.assets = { directory: 'dist' })],
    ['top-level d1', (c) => (c.d1_databases = [])],
    ['dev named genova', (c) => (c.env.dev.name = 'genova')],
    ['dev named genova-api', (c) => (c.env.dev.name = 'genova-api')],
    ['dev renamed', (c) => (c.env.dev.name = 'genova-api-dev2')],
    ['production renamed', (c) => (c.env.production.name = 'genova')],
    ['extra environment', (c) => (c.env.staging = clone(c.env.dev))],
    [
      'dev bound to prod db',
      (c) => (c.env.dev.d1_databases[0].database_id = '17ccbdc6-38c8-4bb6-ba50-2054d4585bda'),
    ],
    ['dev binding renamed', (c) => (c.env.dev.d1_databases[0].binding = 'DATABASE')],
    ['auth enabled in dev', (c) => (c.env.dev.vars.AUTH_ENABLED = 'true')],
    ['auth enabled in production', (c) => (c.env.production.vars.AUTH_ENABLED = 'true')],
    ['route added', (c) => (c.env.dev.routes = ['genova.example/*'])],
    ['second database', (c) => c.env.dev.d1_databases.push({ binding: 'X' })],
    ['dev rate limits removed', (c) => delete c.env.dev.ratelimits],
    ['login limit changed', (c) => (c.env.dev.ratelimits[0].simple.limit = 100)],
    ['register period changed', (c) => (c.env.dev.ratelimits[1].simple.period = 10)],
    ['rate-limit namespace reused', (c) => (c.env.dev.ratelimits[1].namespace_id = '2101')],
    [
      'production rate limits added',
      (c) => (c.env.production.ratelimits = clone(c.env.dev.ratelimits)),
    ],
    ['top-level rate limits', (c) => (c.ratelimits = clone(c.env.dev.ratelimits))],
  ])('rejects %s', (_label, mutate) => {
    const config = clone(realApiConfig())
    mutate(config)
    expect(() => validateApiConfig(config)).toThrow(/Deployment guard/)
  })

  it('rejects duplicate development rate-limit namespace IDs', () => {
    const config = clone(realApiConfig())
    config.env.dev.ratelimits[1].namespace_id = config.env.dev.ratelimits[0].namespace_id
    expect(() => validateApiConfig(config)).toThrow(/namespace_id values must be unique/)
  })

  it('rejects a root tripwire that gains a name or entry point', () => {
    expect(() => validateRootTripwire({ name: 'genova' })).toThrow(/non-deployable/)
    expect(() => validateRootTripwire({ main: 'x.ts' })).toThrow(/non-deployable/)
    expect(() => validateRootTripwire({ assets: { directory: 'dist' } })).toThrow(/non-deployable/)
  })
})

describe('parseArgs', () => {
  it('accepts approved environments and --dry-run', () => {
    expect(parseArgs(['dev'])).toEqual({ envName: 'dev', dryRun: false })
    expect(parseArgs(['dev', '--dry-run'])).toEqual({ envName: 'dev', dryRun: true })
    expect(parseArgs(['production'])).toEqual({ envName: 'production', dryRun: false })
  })

  it.each([
    [[]],
    [['genova']],
    [['genova-api']],
    [['staging']],
    [['dev', 'production']],
    [['dev', '--name', 'genova']],
    [['dev', '--name=genova']],
    [['dev', '-n', 'genova']],
    [['dev', '-e', 'production']],
    [['dev', '--env', 'production']],
    [['dev', '-c', 'wrangler.jsonc']],
    [['dev', '--config=wrangler.jsonc']],
    [['dev', '--assets', 'dist']],
    [['dev', '--script', 'x.ts']],
    [['--dry-run']],
  ])('rejects %j', (args) => {
    expect(() => parseArgs(args)).toThrow(/Deployment guard/)
  })
})

describe('checkProcessEnv', () => {
  const dev = { envName: 'dev', dryRun: false }

  it('allows a local dev deploy', () => {
    expect(() => checkProcessEnv(dev, {})).not.toThrow()
  })

  it.each(['CI', 'CIRCLECI', 'WORKERS_CI', 'GITHUB_ACTIONS', 'WRANGLER_CI_MATCH_TAG'])(
    'refuses a real deploy when %s is set',
    (name) => {
      expect(() => checkProcessEnv(dev, { [name]: '1' })).toThrow(/CI/)
    },
  )

  it('allows a dry-run in CI (it never reaches Cloudflare)', () => {
    expect(() => checkProcessEnv({ envName: 'dev', dryRun: true }, { CI: 'true' })).not.toThrow()
  })

  it('always refuses WRANGLER_CI_OVERRIDE_NAME, even for dry-runs', () => {
    expect(() =>
      checkProcessEnv({ envName: 'dev', dryRun: true }, { WRANGLER_CI_OVERRIDE_NAME: 'genova' }),
    ).toThrow(/OVERRIDE_NAME/)
    expect(() => checkProcessEnv(dev, { WRANGLER_CI_OVERRIDE_NAME: 'genova' })).toThrow(
      /OVERRIDE_NAME/,
    )
  })

  it('refuses a conflicting CLOUDFLARE_ENV', () => {
    expect(() => checkProcessEnv(dev, { CLOUDFLARE_ENV: 'production' })).toThrow(/CLOUDFLARE_ENV/)
  })

  it('requires an explicit confirmation for production deploys only', () => {
    const production = { envName: 'production', dryRun: false }
    expect(() => checkProcessEnv(production, {})).toThrow(/GENOVA_CONFIRM_PRODUCTION/)
    expect(() => checkProcessEnv(production, { GENOVA_CONFIRM_PRODUCTION: 'yes' })).toThrow(
      /GENOVA_CONFIRM_PRODUCTION/,
    )
    expect(() =>
      checkProcessEnv(production, { GENOVA_CONFIRM_PRODUCTION: 'genova-api-production' }),
    ).not.toThrow()
    expect(() => checkProcessEnv({ envName: 'production', dryRun: true }, {})).not.toThrow()
  })
})

describe('buildWranglerArgs', () => {
  it('always passes the API config and an explicit environment, and never --name', () => {
    for (const envName of Object.keys(APPROVED_TARGETS)) {
      for (const dryRun of [false, true]) {
        const args = buildWranglerArgs({ envName, dryRun })
        expect(args.slice(0, 5)).toEqual([
          'deploy',
          '-c',
          'workers/api/wrangler.jsonc',
          '-e',
          envName,
        ])
        expect(args.join(' ')).not.toMatch(/--name|-n\s|--script|--assets/)
        expect(args.includes('--dry-run')).toBe(dryRun)
      }
    }
  })
})
