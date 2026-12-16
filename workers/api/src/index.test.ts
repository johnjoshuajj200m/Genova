/// <reference types="@cloudflare/workers-types" />
import { describe, expect, it } from 'vitest'
import worker from './index'
import type { GenovaEnv } from './env'
import { createMemoryD1 } from './test/memoryD1'

function mockEnv(overrides: Partial<GenovaEnv> = {}): GenovaEnv {
  return {
    APP_ENV: 'development',
    AUTH_ENABLED: 'false',
    DB: createMemoryD1(),
    ...overrides,
  }
}

/** Simulates a deployment with no D1 binding (what the stray top-level deploy had). */
function envWithoutD1(overrides: Partial<GenovaEnv> = {}): GenovaEnv {
  const env = { APP_ENV: 'development', AUTH_ENABLED: 'false', ...overrides }
  return env as unknown as GenovaEnv
}

const AUTH_ROUTES: Array<[string, string]> = [
  ['POST', '/auth/register'],
  ['POST', '/auth/login'],
  ['POST', '/auth/logout'],
  ['GET', '/me'],
]

function call(method: string, path: string, env: GenovaEnv): Promise<Response> {
  return worker.fetch(
    new Request(`https://api.example${path}`, {
      method,
      headers: { 'content-type': 'application/json' },
      body: method === 'POST' ? JSON.stringify({}) : undefined,
    }),
    env,
  )
}

describe('genova-api health', () => {
  it('returns 200 and reports a real D1 binding with auth disabled by default', async () => {
    const response = await call('GET', '/health', mockEnv())
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({
      service: 'genova-api',
      status: 'ok',
      env: 'development',
      auth: 'disabled',
      d1: 'bound',
    })
  })

  it('returns 503 and d1:"missing" when the DB binding is absent', async () => {
    const response = await call('GET', '/health', envWithoutD1())
    expect(response.status).toBe(503)
    const body = (await response.json()) as { status: string; d1: string }
    expect(body.status).toBe('degraded')
    expect(body.d1).toBe('missing')
  })

  it('does not treat a non-D1 value as a binding', async () => {
    const response = await call('GET', '/', mockEnv({ DB: {} as D1Database }))
    expect(response.status).toBe(503)
    expect(((await response.json()) as { d1: string }).d1).toBe('missing')
  })

  it('reports missing D1 even when auth is enabled', async () => {
    const response = await call('GET', '/health', envWithoutD1({ AUTH_ENABLED: 'true' }))
    expect(response.status).toBe(503)
    expect(((await response.json()) as { auth: string }).auth).toBe('enabled')
  })

  it('returns 404 for unknown routes', async () => {
    const response = await call('GET', '/nope', mockEnv())
    expect(response.status).toBe(404)
  })
})

describe('authentication fails closed', () => {
  it.each(AUTH_ROUTES)('%s %s returns 404 when AUTH_ENABLED is false', async (method, path) => {
    const response = await call(method, path, mockEnv({ AUTH_ENABLED: 'false' }))
    expect(response.status).toBe(404)
    expect(response.headers.get('Set-Cookie')).toBeNull()
  })

  it.each(AUTH_ROUTES)('%s %s returns 404 when AUTH_ENABLED is unset', async (method, path) => {
    const env = mockEnv()
    delete env.AUTH_ENABLED
    const response = await call(method, path, env)
    expect(response.status).toBe(404)
  })

  it.each(['TRUE', '1', 'yes', ' true', 'true '])(
    'treats AUTH_ENABLED=%j as disabled (exact "true" only)',
    async (value) => {
      const response = await call('POST', '/auth/login', mockEnv({ AUTH_ENABLED: value }))
      expect(response.status).toBe(404)
    },
  )

  it.each(AUTH_ROUTES)('%s %s returns 503 when enabled but D1 is missing', async (method, path) => {
    const response = await call(method, path, envWithoutD1({ AUTH_ENABLED: 'true' }))
    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({ error: 'service_unavailable' })
    expect(response.headers.get('Set-Cookie')).toBeNull()
  })

  it('never throws for auth routes when D1 is missing and auth is disabled', async () => {
    for (const [method, path] of AUTH_ROUTES) {
      const response = await call(method, path, envWithoutD1())
      expect(response.status).toBe(404)
    }
  })

  it('still answers CORS preflight without touching D1', async () => {
    const response = await worker.fetch(
      new Request('https://api.example/auth/login', {
        method: 'OPTIONS',
        headers: { Origin: 'http://localhost:5173' },
      }),
      envWithoutD1({ CORS_ORIGINS: 'http://localhost:5173' }),
    )
    expect(response.status).toBe(204)
  })
})
