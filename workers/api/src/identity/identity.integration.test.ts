import { describe, expect, it } from 'vitest'
import worker from '../index'
import { assertSecureCookieAttributes, SESSION_COOKIE } from '../http/cookies'
import { createMemoryD1 } from '../test/memoryD1'
import type { GenovaEnv } from '../env'
import { createSessionRecord, findValidSession, revokeSession } from './sessions'
import { hashToken } from '../crypto/tokens'
import { TEST_CLIENT_IP, rateLimitBindings } from '../test/rateLimit'

function envWith(db: D1Database, overrides: Partial<GenovaEnv> = {}): GenovaEnv {
  return {
    DB: db,
    APP_ENV: 'development',
    AUTH_ENABLED: 'true',
    CORS_ORIGINS: 'http://localhost:5173',
    SESSION_TTL_SECONDS: '3600',
    SESSION_COOKIE_SAMESITE: 'Lax',
    ...rateLimitBindings(),
    ...overrides,
  }
}

async function register(env: GenovaEnv, body: Record<string, string>): Promise<Response> {
  return worker.fetch(
    new Request('https://api.example/auth/register', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        Origin: 'http://localhost:5173',
        'CF-Connecting-IP': TEST_CLIENT_IP,
      },
      body: JSON.stringify(body),
    }),
    env,
  )
}

function cookieFrom(response: Response): string {
  return response.headers.get('Set-Cookie') ?? ''
}

describe('identity foundation integration', () => {
  const baseUser = {
    email: 'reader@genova.test',
    password: 'secure-pass-1',
    handle: 'reader_one',
    displayName: 'Reader One',
  }

  it('registers a user, sets a secure session cookie, and returns member role from DB', async () => {
    const db = createMemoryD1()
    const env = envWith(db)
    const response = await register(env, baseUser)
    expect(response.status).toBe(201)
    const payload = (await response.json()) as {
      user: { id: string; handle: string; roles: string[] }
    }
    expect(payload.user.handle).toBe('reader_one')
    expect(payload.user.roles).toEqual(['member'])
    expect(payload.user).not.toHaveProperty('password')

    const setCookie = cookieFrom(response)
    const attrs = assertSecureCookieAttributes(setCookie)
    expect(attrs.httpOnly).toBe(true)
    expect(attrs.secure).toBe(true)
    expect(attrs.sameSite).toBe('Lax')
    expect(setCookie.startsWith(`${SESSION_COOKIE}=`)).toBe(true)
    expect(attrs.path).toBe('/')
    expect(attrs.hasDomain).toBe(false)
  })

  it('rejects duplicate email and duplicate handle registration', async () => {
    const db = createMemoryD1()
    const env = envWith(db)
    expect((await register(env, baseUser)).status).toBe(201)

    const dupEmail = await register(env, { ...baseUser, handle: 'other_handle' })
    expect(dupEmail.status).toBe(409)
    const emailBody = (await dupEmail.json()) as { fields?: { email?: string } }
    expect(emailBody.fields?.email).toMatch(/already exists/i)

    const dupHandle = await register(env, {
      ...baseUser,
      email: 'other@genova.test',
      handle: 'reader_one',
    })
    expect(dupHandle.status).toBe(409)
    const handleBody = (await dupHandle.json()) as { fields?: { handle?: string } }
    expect(handleBody.fields?.handle).toMatch(/already taken/i)
  })

  it('logs in with valid credentials and rejects invalid login', async () => {
    const db = createMemoryD1()
    const env = envWith(db)
    await register(env, baseUser)

    const bad = await worker.fetch(
      new Request('https://api.example/auth/login', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          Origin: 'http://localhost:5173',
          'CF-Connecting-IP': TEST_CLIENT_IP,
        },
        body: JSON.stringify({ email: baseUser.email, password: 'wrong-password' }),
      }),
      env,
    )
    expect(bad.status).toBe(401)
    const badBody = (await bad.json()) as { error: string }
    expect(badBody.error).toBe('Invalid email or password.')

    const ok = await worker.fetch(
      new Request('https://api.example/auth/login', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          Origin: 'http://localhost:5173',
          'CF-Connecting-IP': TEST_CLIENT_IP,
        },
        body: JSON.stringify({ email: baseUser.email, password: baseUser.password }),
      }),
      env,
    )
    expect(ok.status).toBe(200)
    expect(assertSecureCookieAttributes(cookieFrom(ok)).httpOnly).toBe(true)
  })

  it('creates, expires, and revokes sessions', async () => {
    const db = createMemoryD1()
    const { sessionId, token } = await createSessionRecord(db, 'user-1', 60)
    expect(await findValidSession(db, token)).not.toBeNull()

    const expired = await findValidSession(db, token, new Date(Date.now() + 120_000))
    expect(expired).toBeNull()

    const fresh = await createSessionRecord(db, 'user-1', 3600)
    await revokeSession(db, fresh.sessionId)
    expect(await findValidSession(db, fresh.token)).toBeNull()

    // Ensure only hashes are retained
    const storedHash = await hashToken(token)
    expect(db.__store.sessions.some((row) => row.token_hash === storedHash)).toBe(true)
    expect(db.__store.sessions.some((row) => row.token_hash === token)).toBe(false)
    expect(sessionId).toBeTruthy()
  })

  it('requires auth for /me and returns DB roles for authenticated sessions', async () => {
    const db = createMemoryD1()
    const env = envWith(db)

    const unauthorized = await worker.fetch(new Request('https://api.example/me'), env)
    expect(unauthorized.status).toBe(401)

    const registered = await register(env, baseUser)
    const setCookie = cookieFrom(registered)
    const token = /__Host-genova_session=([^;]+)/.exec(setCookie)?.[1]
    expect(token).toBeTruthy()

    // Client cannot escalate role via header — roles come from user_roles only.
    const me = await worker.fetch(
      new Request('https://api.example/me', {
        headers: {
          Cookie: `${SESSION_COOKIE}=${token}`,
          'X-Role': 'administrator',
        },
      }),
      env,
    )
    expect(me.status).toBe(200)
    const body = (await me.json()) as { user: { roles: string[]; email: string } }
    expect(body.user.roles).toEqual(['member'])
    expect(body.user.email).toBe('reader@genova.test')
    expect(JSON.stringify(body)).not.toMatch(/password/i)
  })

  it('logout revokes the session so /me becomes unauthorized', async () => {
    const db = createMemoryD1()
    const env = envWith(db)
    const registered = await register(env, baseUser)
    const token = /__Host-genova_session=([^;]+)/.exec(cookieFrom(registered))?.[1]

    const logout = await worker.fetch(
      new Request('https://api.example/auth/logout', {
        method: 'POST',
        headers: {
          Cookie: `${SESSION_COOKIE}=${token}`,
          'content-type': 'application/json',
          Origin: 'http://localhost:5173',
        },
      }),
      env,
    )
    expect(logout.status).toBe(200)
    expect(cookieFrom(logout)).toContain('Max-Age=0')

    const me = await worker.fetch(
      new Request('https://api.example/me', {
        headers: { Cookie: `${SESSION_COOKIE}=${token}` },
      }),
      env,
    )
    expect(me.status).toBe(401)
  })

  it('restricts CORS to configured development origins', async () => {
    const db = createMemoryD1()
    const env = envWith(db)
    const allowed = await worker.fetch(
      new Request('https://api.example/health', {
        headers: { Origin: 'http://localhost:5173' },
      }),
      env,
    )
    expect(allowed.headers.get('Access-Control-Allow-Origin')).toBe('http://localhost:5173')
    expect(allowed.headers.get('Access-Control-Allow-Credentials')).toBe('true')

    const denied = await worker.fetch(
      new Request('https://api.example/health', {
        headers: { Origin: 'https://evil.example' },
      }),
      env,
    )
    expect(denied.headers.get('Access-Control-Allow-Origin')).toBeNull()
  })
})
