/// <reference types="@cloudflare/workers-types" />
import { afterEach, describe, expect, it, vi } from 'vitest'
import worker from '../index'
import type { GenovaEnv } from '../env'
import {
  CURRENT_ITERATIONS,
  DUMMY_PASSWORD_HASH,
  parsePasswordHash,
  verifyPassword,
} from '../crypto/password'
import { createMemoryD1 } from '../test/memoryD1'
import { hashForLoginVerification } from './login'
import { assertSecureCookieAttributes } from '../http/cookies'
import { TEST_CLIENT_IP, rateLimitBindings } from '../test/rateLimit'

const ORIGIN = 'http://localhost:5173'
const PASSWORD = 'secure-pass-1'
const GENERIC = { error: 'Invalid email or password.' }

function envWith(db: D1Database, auth = 'true'): GenovaEnv {
  return {
    DB: db,
    APP_ENV: 'development',
    AUTH_ENABLED: auth,
    CORS_ORIGINS: ORIGIN,
    SESSION_TTL_SECONDS: '3600',
    SESSION_COOKIE_SAMESITE: 'Lax',
    ...rateLimitBindings(),
  }
}

async function register(db: D1Database, email: string, handle: string): Promise<void> {
  const response = await worker.fetch(
    new Request('https://api.example/auth/register', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        Origin: ORIGIN,
        'CF-Connecting-IP': TEST_CLIENT_IP,
      },
      body: JSON.stringify({
        email,
        password: PASSWORD,
        handle,
        displayName: 'Timing User',
      }),
    }),
    envWith(db),
  )
  expect(response.status).toBe(201)
}

function login(db: D1Database, email: string, password: string, auth = 'true'): Promise<Response> {
  return worker.fetch(
    new Request('https://api.example/auth/login', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        Origin: ORIGIN,
        'CF-Connecting-IP': TEST_CLIENT_IP,
      },
      body: JSON.stringify({ email, password }),
    }),
    envWith(db, auth),
  )
}

function spyDeriveBits() {
  const original = crypto.subtle.deriveBits.bind(crypto.subtle)
  return vi.spyOn(crypto.subtle, 'deriveBits').mockImplementation((algorithm, key, length) => {
    return original(algorithm, key, length)
  })
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('dummy password hash', () => {
  it('uses the current PBKDF2 format and iteration count', () => {
    const parsed = parsePasswordHash(DUMMY_PASSWORD_HASH)
    expect(parsed?.kind).toBe('versioned')
    expect(parsed?.algorithm).toBe('pbkdf2-sha256')
    expect(parsed?.iterations).toBe(CURRENT_ITERATIONS)
    expect(CURRENT_ITERATIONS).toBe(100_000)
  })

  it('is selected when no usable stored hash exists', () => {
    expect(hashForLoginVerification(null)).toBe(DUMMY_PASSWORD_HASH)
    expect(
      hashForLoginVerification({
        id: 'u1',
        email: 'a@example.com',
        email_normalized: 'a@example.com',
        password_hash: null,
        password_algo: null,
        status: 'active',
        email_verified_at: null,
        deleted_at: null,
      }),
    ).toBe(DUMMY_PASSWORD_HASH)
  })

  it('never creates a user or session for an unknown account', async () => {
    expect(await verifyPassword(PASSWORD, DUMMY_PASSWORD_HASH)).toBe(false)
    const db = createMemoryD1()
    const response = await login(db, 'missing@example.com', PASSWORD)
    expect(response.status).toBe(401)
    expect(await response.json()).toEqual(GENERIC)
    expect(db.__store.sessions).toHaveLength(0)
    expect(db.__store.users).toHaveLength(0)
  })
})

describe('login verification paths', () => {
  it('runs password derivation for an unknown account and returns the generic error', async () => {
    const db = createMemoryD1()
    const derive = spyDeriveBits()
    const response = await login(db, 'nobody@example.com', PASSWORD)
    expect(derive).toHaveBeenCalled()
    expect(response.status).toBe(401)
    expect(await response.json()).toEqual(GENERIC)
    expect(response.headers.get('Set-Cookie')).toBeNull()
    expect(db.__store.users).toHaveLength(0)
  })

  it('runs normal verification for an existing account with a wrong password', async () => {
    const db = createMemoryD1()
    await register(db, 'known@example.com', 'known_user')
    const stored = db.__store.users[0]?.password_hash
    expect(stored).toBeTruthy()
    expect(hashForLoginVerification(db.__store.users[0]!)).toBe(stored)

    const derive = spyDeriveBits()
    const response = await login(db, 'known@example.com', 'wrong-password')
    expect(derive).toHaveBeenCalled()
    expect(response.status).toBe(401)
    expect(await response.json()).toEqual(GENERIC)
    expect(response.headers.get('Set-Cookie')).toBeNull()
  })

  it('verifies a suspended account before returning the generic error', async () => {
    const db = createMemoryD1()
    await register(db, 'held@example.com', 'held_user')
    db.__store.users[0]!.status = 'suspended'
    const stored = db.__store.users[0]!.password_hash
    expect(hashForLoginVerification(db.__store.users[0]!)).toBe(stored)

    const derive = spyDeriveBits()
    const response = await login(db, 'held@example.com', PASSWORD)
    expect(derive).toHaveBeenCalled()
    expect(response.status).toBe(401)
    expect(await response.json()).toEqual(GENERIC)
    expect(response.headers.get('Set-Cookie')).toBeNull()
    expect(db.__store.sessions).toHaveLength(1) // registration session only
  })

  it('verifies a deleted-status account before returning the generic error', async () => {
    const db = createMemoryD1()
    await register(db, 'gone@example.com', 'gone_user')
    db.__store.users[0]!.status = 'deleted'

    const derive = spyDeriveBits()
    const response = await login(db, 'gone@example.com', PASSWORD)
    expect(derive).toHaveBeenCalled()
    expect(response.status).toBe(401)
    expect(await response.json()).toEqual(GENERIC)
    expect(response.headers.get('Set-Cookie')).toBeNull()
  })

  it('returns the same public error for unknown, wrong-password, and suspended logins', async () => {
    const db = createMemoryD1()
    await register(db, 'same@example.com', 'same_user')
    const wrong = await login(db, 'same@example.com', 'wrong-password')
    const missing = await login(db, 'absent@example.com', PASSWORD)
    db.__store.users[0]!.status = 'suspended'
    const suspended = await login(db, 'same@example.com', PASSWORD)

    const bodies = await Promise.all([wrong.json(), missing.json(), suspended.json()])
    expect(bodies).toEqual([GENERIC, GENERIC, GENERIC])
    expect([wrong.status, missing.status, suspended.status]).toEqual([401, 401, 401])
  })

  it('still logs in an eligible account and sets the existing session cookie', async () => {
    const db = createMemoryD1()
    await register(db, 'ok@example.com', 'ok_user')
    const response = await login(db, 'ok@example.com', PASSWORD)
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true })
    const cookie = response.headers.get('Set-Cookie') ?? ''
    const attrs = assertSecureCookieAttributes(cookie)
    expect(attrs.httpOnly).toBe(true)
    expect(attrs.secure).toBe(true)
    expect(attrs.sameSite).toBe('Lax')
    expect(cookie.startsWith('__Host-genova_session=')).toBe(true)
    expect(db.__store.sessions.length).toBeGreaterThan(1)
  })

  it('returns 404 and skips login when authentication is disabled', async () => {
    const db = createMemoryD1()
    const derive = spyDeriveBits()
    const response = await login(db, 'nobody@example.com', PASSWORD, 'false')
    expect(response.status).toBe(404)
    expect(await response.json()).toEqual({ error: 'not_found' })
    expect(derive).not.toHaveBeenCalled()
    expect(db.__store.sessions).toHaveLength(0)
  })
})
