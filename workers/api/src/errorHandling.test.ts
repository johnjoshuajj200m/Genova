/// <reference types="@cloudflare/workers-types" />
import { afterEach, describe, expect, it, vi } from 'vitest'
import worker from './index'
import type { GenovaEnv } from './env'
import { createMemoryD1 } from './test/memoryD1'
import { TEST_CLIENT_IP, rateLimitBindings } from './test/rateLimit'

const ORIGIN = 'http://localhost:5173'
const EVIL = 'https://evil.example'

function envWith(db: D1Database, overrides: Partial<GenovaEnv> = {}): GenovaEnv {
  return {
    DB: db,
    APP_ENV: 'development',
    AUTH_ENABLED: 'true',
    CORS_ORIGINS: ORIGIN,
    SESSION_TTL_SECONDS: '3600',
    SESSION_COOKIE_SAMESITE: 'Lax',
    ...rateLimitBindings(),
    ...overrides,
  }
}

/** D1 stand-in whose statements throw a message that must not reach the client. */
function failingD1(): D1Database {
  const fail = () => {
    throw new Error('D1_ERROR: no such table: users; secret=/var/internal')
  }
  return {
    prepare() {
      return {
        bind() {
          return { first: fail, run: fail, all: fail }
        },
        first: fail,
        run: fail,
        all: fail,
      }
    },
    batch: fail,
  } as unknown as D1Database
}

function post(path: string, body: unknown, origin = ORIGIN): Request {
  return new Request(`https://api.example${path}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      Origin: origin,
      'CF-Connecting-IP': TEST_CLIENT_IP,
    },
    body: JSON.stringify(body),
  })
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('unexpected errors', () => {
  it('returns a generic 500 when a route throws', async () => {
    const logged = vi.spyOn(console, 'error').mockImplementation(() => {})
    const response = await worker.fetch(
      post('/auth/login', { email: 'reader@genova.test', password: 'secure-pass-1' }),
      envWith(failingD1()),
    )
    const text = await response.text()
    expect(response.status).toBe(500)
    expect(JSON.parse(text)).toEqual({ error: 'internal_server_error' })
    expect(text).not.toContain('D1_ERROR')
    expect(text).not.toContain('no such table')
    expect(text).not.toContain('secret=')
    expect(text).not.toContain('stack')
    expect(response.headers.get('cache-control')).toBe('no-store')
    expect(logged).toHaveBeenCalled()
    const loggedText = JSON.stringify(logged.mock.calls)
    expect(loggedText).not.toContain('secure-pass-1')
    expect(loggedText).not.toContain('Cookie')
    expect(loggedText).not.toContain('D1_ERROR')
    expect(loggedText).not.toContain('no such table')
    expect(loggedText).not.toContain('secret=')
    expect(loggedText).not.toContain('/var/internal')
    const entry = logged.mock.calls[0]?.[1] as {
      requestId: string
      method: string
      route: string
      category: string
      timestamp: string
    }
    expect(entry.method).toBe('POST')
    expect(entry.route).toBe('/auth/login')
    expect(entry.category).toBe('d1')
    expect(entry.requestId.length).toBeGreaterThan(0)
    expect(Number.isNaN(Date.parse(entry.timestamp))).toBe(false)
    expect(entry).not.toHaveProperty('message')
  })

  it('returns a generic 500 for an unexpected D1 failure on register', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const response = await worker.fetch(
      post('/auth/register', {
        email: 'reader@genova.test',
        password: 'secure-pass-1',
        handle: 'reader_one',
        displayName: 'Reader One',
      }),
      envWith(failingD1()),
    )
    expect(response.status).toBe(500)
    expect(await response.json()).toEqual({ error: 'internal_server_error' })
  })

  it('adds CORS headers to a 500 for an allowed origin', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const response = await worker.fetch(
      post('/auth/login', { email: 'reader@genova.test', password: 'secure-pass-1' }, ORIGIN),
      envWith(failingD1()),
    )
    expect(response.status).toBe(500)
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(ORIGIN)
    expect(response.headers.get('Access-Control-Allow-Credentials')).toBe('true')
  })

  it('does not grant CORS to an untrusted origin on a 500', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const response = await worker.fetch(
      new Request('https://api.example/me', {
        headers: { Origin: EVIL, Cookie: '__Host-genova_session=should-not-be-logged' },
      }),
      envWith(failingD1()),
    )
    expect(response.status).toBe(500)
    expect(response.headers.get('Access-Control-Allow-Origin')).toBeNull()
    expect(await response.json()).toEqual({ error: 'internal_server_error' })
  })
})

describe('expected errors stay on their status codes', () => {
  it('preserves 400, 401, 403, 404, 409 and 415', async () => {
    const db = createMemoryD1()
    const env = envWith(db)

    const invalidJson = await worker.fetch(
      new Request('https://api.example/auth/login', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          Origin: ORIGIN,
          'CF-Connecting-IP': TEST_CLIENT_IP,
        },
        body: '{',
      }),
      env,
    )
    expect(invalidJson.status).toBe(400)
    expect(await invalidJson.json()).toEqual({ error: 'invalid_json' })

    const unauthorized = await worker.fetch(
      post('/auth/login', { email: 'nobody@example.com', password: 'secure-pass-1' }),
      env,
    )
    expect(unauthorized.status).toBe(401)
    expect(await unauthorized.json()).toEqual({ error: 'Invalid email or password.' })

    const forbidden = await worker.fetch(
      post('/auth/login', { email: 'nobody@example.com', password: 'secure-pass-1' }, EVIL),
      env,
    )
    expect(forbidden.status).toBe(403)
    expect(await forbidden.json()).toEqual({ error: 'forbidden_origin' })
    expect(forbidden.headers.get('cache-control')).toBe('no-store')

    const missing = await worker.fetch(new Request('https://api.example/nope'), env)
    expect(missing.status).toBe(404)
    expect(await missing.json()).toEqual({ error: 'not_found' })
    expect(missing.headers.get('cache-control')).toBe('no-store')

    const user = {
      email: 'reader@genova.test',
      password: 'secure-pass-1',
      handle: 'reader_one',
      displayName: 'Reader One',
    }
    expect((await worker.fetch(post('/auth/register', user), env)).status).toBe(201)
    const conflict = await worker.fetch(post('/auth/register', user), env)
    expect(conflict.status).toBe(409)
    expect(((await conflict.json()) as { error: string }).error).toBe('conflict')

    const unsupported = await worker.fetch(
      new Request('https://api.example/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'text/plain', Origin: ORIGIN },
        body: 'email=a',
      }),
      env,
    )
    expect(unsupported.status).toBe(415)
    expect(await unsupported.json()).toEqual({ error: 'unsupported_media_type' })
  })

  it('leaves OPTIONS preflight unchanged', async () => {
    const response = await worker.fetch(
      new Request('https://api.example/auth/login', {
        method: 'OPTIONS',
        headers: { Origin: ORIGIN },
      }),
      envWith(createMemoryD1()),
    )
    expect(response.status).toBe(204)
    expect(await response.text()).toBe('')
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(ORIGIN)
    expect(response.headers.get('Access-Control-Allow-Methods')).toBe('GET, POST, OPTIONS')
  })

  it('still returns 404 for auth routes when authentication is disabled', async () => {
    const response = await worker.fetch(
      post('/auth/login', { email: 'reader@genova.test', password: 'secure-pass-1' }),
      envWith(failingD1(), { AUTH_ENABLED: 'false' }),
    )
    expect(response.status).toBe(404)
    expect(await response.json()).toEqual({ error: 'not_found' })
  })
})
