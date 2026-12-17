/// <reference types="@cloudflare/workers-types" />
import { describe, expect, it } from 'vitest'
import worker from '../index'
import type { GenovaEnv } from '../env'
import { assertSecureCookieAttributes, SESSION_COOKIE } from '../http/cookies'
import { createMemoryD1 } from '../test/memoryD1'
import { TEST_CLIENT_IP, rateLimitBindings } from '../test/rateLimit'

const ORIGIN = 'http://localhost:5173'

function envWith(db: D1Database, sameSite?: string): GenovaEnv {
  return {
    DB: db,
    APP_ENV: 'development',
    AUTH_ENABLED: 'true',
    CORS_ORIGINS: ORIGIN,
    SESSION_TTL_SECONDS: '3600',
    SESSION_COOKIE_SAMESITE: sameSite,
    ...rateLimitBindings(),
  }
}

function post(path: string, body: unknown, cookie?: string): Request {
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    Origin: ORIGIN,
    'CF-Connecting-IP': TEST_CLIENT_IP,
  }
  if (cookie) headers.Cookie = cookie
  return new Request(`https://api.example${path}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })
}

const user = {
  email: 'cookie@genova.test',
  password: 'secure-pass-1',
  handle: 'cookie_user',
  displayName: 'Cookie User',
}

function expectCookiePolicy(setCookie: string, sameSite: string): void {
  const attrs = assertSecureCookieAttributes(setCookie)
  expect(setCookie.startsWith(`${SESSION_COOKIE}=`)).toBe(true)
  expect(attrs.path).toBe('/')
  expect(attrs.secure).toBe(true)
  expect(attrs.httpOnly).toBe(true)
  expect(attrs.sameSite).toBe(sameSite)
  expect(attrs.hasDomain).toBe(false)
}

describe('cookie policy on auth routes', () => {
  it.each(['None', 'Lax', 'Strict'])(
    'issues, reads, and clears cookies with SameSite=%s',
    async (sameSite) => {
      const db = createMemoryD1()
      const env = envWith(db, sameSite)

      const registered = await worker.fetch(post('/auth/register', user), env)
      expect(registered.status).toBe(201)
      const issued = registered.headers.get('Set-Cookie') ?? ''
      expectCookiePolicy(issued, sameSite)
      expect(issued).toContain('Max-Age=3600')

      const token = issued.slice(`${SESSION_COOKIE}=`.length).split(';')[0]
      expect(token).toBeTruthy()

      const me = await worker.fetch(
        new Request('https://api.example/me', {
          headers: { Cookie: `${SESSION_COOKIE}=${token}` },
        }),
        env,
      )
      expect(me.status).toBe(200)

      const ignoredLegacy = await worker.fetch(
        new Request('https://api.example/me', {
          headers: { Cookie: `genova_session=${token}` },
        }),
        env,
      )
      expect(ignoredLegacy.status).toBe(401)

      const logout = await worker.fetch(post('/auth/logout', {}, `${SESSION_COOKIE}=${token}`), env)
      expect(logout.status).toBe(200)
      const cleared = logout.headers.get('Set-Cookie') ?? ''
      expectCookiePolicy(cleared, sameSite)
      expect(cleared).toContain('Max-Age=0')
      expect(cleared.startsWith(`${SESSION_COOKIE}=;`)).toBe(true)
    },
  )

  it('clears an expired session with the configured cookie attributes', async () => {
    const db = createMemoryD1()
    const env = envWith(db, 'Lax')
    const registered = await worker.fetch(post('/auth/register', user), env)
    const issued = registered.headers.get('Set-Cookie') ?? ''
    const token = issued.slice(`${SESSION_COOKIE}=`.length).split(';')[0]
    db.__store.sessions[0]!.expires_at = '2000-01-01T00:00:00.000Z'

    const me = await worker.fetch(
      new Request('https://api.example/me', {
        headers: { Cookie: `${SESSION_COOKIE}=${token}` },
      }),
      env,
    )
    expect(me.status).toBe(401)
    const cleared = me.headers.get('Set-Cookie') ?? ''
    expectCookiePolicy(cleared, 'Lax')
    expect(cleared).toContain('Max-Age=0')
  })

  it.each([undefined, 'lax', 'invalid'])(
    'fails closed and sets no cookie when SameSite is %j',
    async (sameSite) => {
      const db = createMemoryD1()
      const env = envWith(db, sameSite)
      const response = await worker.fetch(post('/auth/register', user), env)
      expect(response.status).toBe(500)
      expect(await response.json()).toEqual({ error: 'internal_server_error' })
      expect(response.headers.get('Set-Cookie')).toBeNull()
      expect(db.__store.users).toHaveLength(0)
    },
  )

  it('returns 404 for auth routes when authentication is disabled', async () => {
    const db = createMemoryD1()
    const env = { ...envWith(db, 'Lax'), AUTH_ENABLED: 'false' }
    const response = await worker.fetch(
      post('/auth/login', { email: user.email, password: user.password }),
      env,
    )
    expect(response.status).toBe(404)
  })
})
