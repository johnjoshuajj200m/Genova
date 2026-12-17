/// <reference types="@cloudflare/workers-types" />
import { afterEach, describe, expect, it, vi } from 'vitest'
import worker from '../index'
import type { GenovaEnv } from '../env'
import { createMemoryD1 } from '../test/memoryD1'
import { TEST_CLIENT_IP, createMemoryRateLimit, rateLimitBindings } from '../test/rateLimit'

const ORIGIN = 'http://localhost:5173'
const PASSWORD = 'secure-pass-1'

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

function post(path: string, body: unknown, headers: Record<string, string> = {}): Request {
  return new Request(`https://api.example${path}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      Origin: ORIGIN,
      'CF-Connecting-IP': TEST_CLIENT_IP,
      ...headers,
    },
    body: JSON.stringify(body),
  })
}

function loginBody() {
  return { email: 'nobody@example.com', password: PASSWORD }
}

function registerBody(index: number) {
  return {
    email: `user${index}@example.com`,
    password: PASSWORD,
    handle: `user_${index}`,
    displayName: `User ${index}`,
  }
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('login and registration IP rate limits', () => {
  it('allows 10 login attempts from one IP and rejects the 11th', async () => {
    const env = envWith(createMemoryD1())
    for (let i = 0; i < 10; i += 1) {
      const response = await worker.fetch(post('/auth/login', loginBody()), env)
      expect(response.status).toBe(401)
    }
    const blocked = await worker.fetch(post('/auth/login', loginBody()), env)
    expect(blocked.status).toBe(429)
    expect(await blocked.json()).toEqual({ error: 'rate_limited' })
    expect(blocked.headers.get('cache-control')).toBe('no-store')
  })

  it('allows 5 registration attempts from one IP and rejects the 6th', async () => {
    const env = envWith(createMemoryD1())
    for (let i = 0; i < 5; i += 1) {
      const response = await worker.fetch(post('/auth/register', registerBody(i)), env)
      expect(response.status).toBe(201)
    }
    const blocked = await worker.fetch(post('/auth/register', registerBody(5)), env)
    expect(blocked.status).toBe(429)
    expect(await blocked.json()).toEqual({ error: 'rate_limited' })
    expect(blocked.headers.get('cache-control')).toBe('no-store')
  })

  it('keeps login and registration counters independent', async () => {
    const env = envWith(createMemoryD1())
    for (let i = 0; i < 10; i += 1) {
      expect((await worker.fetch(post('/auth/login', loginBody()), env)).status).toBe(401)
    }
    expect((await worker.fetch(post('/auth/login', loginBody()), env)).status).toBe(429)

    const registered = await worker.fetch(post('/auth/register', registerBody(1)), env)
    expect(registered.status).toBe(201)

    const other = envWith(createMemoryD1())
    for (let i = 0; i < 5; i += 1) {
      expect((await worker.fetch(post('/auth/register', registerBody(i)), other)).status).toBe(201)
    }
    expect((await worker.fetch(post('/auth/register', registerBody(9)), other)).status).toBe(429)
    expect((await worker.fetch(post('/auth/login', loginBody()), other)).status).toBe(401)
  })

  it('fails closed with 503 when CF-Connecting-IP is missing', async () => {
    const env = envWith(createMemoryD1())
    const response = await worker.fetch(
      post('/auth/login', loginBody(), { 'CF-Connecting-IP': '' }),
      env,
    )
    const text = await response.text()
    expect(response.status).toBe(503)
    expect(JSON.parse(text)).toEqual({ error: 'service_unavailable' })
    expect(response.headers.get('cache-control')).toBe('no-store')
    expect(text).not.toContain(TEST_CLIENT_IP)
  })

  it.each(['203.0.113.50, 198.51.100.9', '203.0.113.50 198.51.100.9', 'x'.repeat(65)])(
    'fails closed with 503 when CF-Connecting-IP is invalid: %j',
    async (value) => {
      const env = envWith(createMemoryD1())
      const response = await worker.fetch(
        post('/auth/register', registerBody(1), { 'CF-Connecting-IP': value }),
        env,
      )
      const text = await response.text()
      expect(response.status).toBe(503)
      expect(JSON.parse(text)).toEqual({ error: 'service_unavailable' })
      expect(response.headers.get('cache-control')).toBe('no-store')
      expect(text).not.toContain(value)
    },
  )

  it('ignores X-Forwarded-For when CF-Connecting-IP is missing', async () => {
    const env = envWith(createMemoryD1())
    const request = new Request('https://api.example/auth/login', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        Origin: ORIGIN,
        'X-Forwarded-For': TEST_CLIENT_IP,
      },
      body: JSON.stringify(loginBody()),
    })
    const response = await worker.fetch(request, env)
    const text = await response.text()
    expect(response.status).toBe(503)
    expect(JSON.parse(text)).toEqual({ error: 'service_unavailable' })
    expect(text).not.toContain(TEST_CLIENT_IP)
  })

  it('returns 404 for a missing client IP when authentication is disabled', async () => {
    const env = envWith(createMemoryD1(), { AUTH_ENABLED: 'false' })
    const response = await worker.fetch(
      post('/auth/login', loginBody(), { 'CF-Connecting-IP': '' }),
      env,
    )
    expect(response.status).toBe(404)
    expect(await response.json()).toEqual({ error: 'not_found' })
  })

  it('fails closed when the required binding is missing', async () => {
    const env = envWith(createMemoryD1(), { LOGIN_IP_LIMITER: undefined })
    const response = await worker.fetch(post('/auth/login', loginBody()), env)
    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({ error: 'service_unavailable' })
    expect(response.headers.get('cache-control')).toBe('no-store')
  })

  it('fails closed when the limiter throws, without exposing internals', async () => {
    const logged = vi.spyOn(console, 'error').mockImplementation(() => {})
    const env = envWith(createMemoryD1(), {
      LOGIN_IP_LIMITER: {
        async limit() {
          throw new Error(`limit failed for ${TEST_CLIENT_IP} reader@genova.test`)
        },
      },
    })
    const response = await worker.fetch(
      post('/auth/login', { email: 'reader@genova.test', password: PASSWORD }),
      env,
    )
    const text = await response.text()
    expect(response.status).toBe(503)
    expect(JSON.parse(text)).toEqual({ error: 'service_unavailable' })
    expect(text).not.toContain(TEST_CLIENT_IP)
    expect(text).not.toContain('reader@genova.test')
    expect(text).not.toContain('limit failed')
    expect(logged).not.toHaveBeenCalled()
  })

  it('runs the login limiter before PBKDF2', async () => {
    const env = envWith(createMemoryD1(), {
      LOGIN_IP_LIMITER: createMemoryRateLimit(1),
    })
    expect((await worker.fetch(post('/auth/login', loginBody()), env)).status).toBe(401)

    const derive = vi.spyOn(crypto.subtle, 'deriveBits')
    const blocked = await worker.fetch(post('/auth/login', loginBody()), env)
    expect(blocked.status).toBe(429)
    expect(derive).not.toHaveBeenCalled()
  })

  it('runs the registration limiter before PBKDF2', async () => {
    const env = envWith(createMemoryD1(), {
      REGISTER_IP_LIMITER: createMemoryRateLimit(1),
    })
    expect((await worker.fetch(post('/auth/register', registerBody(1)), env)).status).toBe(201)

    const derive = vi.spyOn(crypto.subtle, 'deriveBits')
    const blocked = await worker.fetch(post('/auth/register', registerBody(2)), env)
    expect(blocked.status).toBe(429)
    expect(derive).not.toHaveBeenCalled()
  })

  it('returns 404 for login and register when authentication is disabled', async () => {
    const env = envWith(createMemoryD1(), { AUTH_ENABLED: 'false' })
    const login = await worker.fetch(post('/auth/login', loginBody()), env)
    const register = await worker.fetch(post('/auth/register', registerBody(1)), env)
    expect(login.status).toBe(404)
    expect(register.status).toBe(404)
    expect(await login.json()).toEqual({ error: 'not_found' })
  })

  it('does not put IP addresses or limiter keys in a 429 response', async () => {
    const env = envWith(createMemoryD1(), {
      LOGIN_IP_LIMITER: createMemoryRateLimit(0),
    })
    const response = await worker.fetch(
      post('/auth/login', { email: 'reader@genova.test', password: PASSWORD }),
      env,
    )
    const text = await response.text()
    expect(response.status).toBe(429)
    expect(text).toBe(JSON.stringify({ error: 'rate_limited' }))
    expect(text).not.toContain(TEST_CLIENT_IP)
    expect(text).not.toContain('reader@genova.test')
  })
})
