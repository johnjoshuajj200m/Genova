/// <reference types="@cloudflare/workers-types" />
import { describe, expect, it } from 'vitest'
import worker from './index'
import type { GenovaEnv } from './env'
import { createMemoryD1 } from './test/memoryD1'
import { TEST_CLIENT_IP, rateLimitBindings } from './test/rateLimit'

const PREVIEW = 'https://api-proxy-test.genova-web.pages.dev'
const LOCALHOST = 'http://localhost:5173'
const ALLOWLIST = `${LOCALHOST},http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173,${PREVIEW}`

const AUTH_POSTS = ['/auth/register', '/auth/login', '/auth/logout'] as const

function env(overrides: Partial<GenovaEnv> = {}): GenovaEnv {
  return {
    DB: createMemoryD1(),
    APP_ENV: 'development',
    AUTH_ENABLED: 'true',
    CORS_ORIGINS: ALLOWLIST,
    SESSION_TTL_SECONDS: '3600',
    SESSION_COOKIE_SAMESITE: 'Lax',
    ...rateLimitBindings(),
    ...overrides,
  }
}

function post(
  path: string,
  options: {
    origin?: string | null
    contentType?: string | null
    body?: string
    authEnabled?: string
  } = {},
): Promise<Response> {
  const headers = new Headers()
  if (options.origin !== null) headers.set('Origin', options.origin ?? LOCALHOST)
  if (options.contentType !== null) {
    headers.set('Content-Type', options.contentType ?? 'application/json')
  }
  headers.set('CF-Connecting-IP', TEST_CLIENT_IP)
  const auth = options.authEnabled ?? 'true'
  return worker.fetch(
    new Request(`https://api.example${path}`, {
      method: 'POST',
      headers,
      body: options.body ?? JSON.stringify({}),
    }),
    env({ AUTH_ENABLED: auth }),
  )
}

describe('authentication stays disabled', () => {
  it.each(AUTH_POSTS)(
    'POST %s returns 404 when auth is disabled, even with a bad origin',
    async (path) => {
      const response = await post(path, {
        authEnabled: 'false',
        origin: 'https://evil.example',
        contentType: 'text/plain',
      })
      expect(response.status).toBe(404)
      expect(await response.json()).toEqual({ error: 'not_found' })
    },
  )

  it('GET /me returns 404 when auth is disabled', async () => {
    const response = await worker.fetch(
      new Request('https://api.example/me', { headers: { Origin: 'https://evil.example' } }),
      env({ AUTH_ENABLED: 'false' }),
    )
    expect(response.status).toBe(404)
  })
})

describe('origin validation on authentication POST endpoints', () => {
  it.each(AUTH_POSTS)('accepts the preview origin on %s', async (path) => {
    const response = await post(path, { origin: PREVIEW })
    expect(response.status).not.toBe(403)
    expect(response.status).not.toBe(415)
  })

  it.each(AUTH_POSTS)('accepts the localhost origin on %s', async (path) => {
    const response = await post(path, { origin: LOCALHOST })
    expect(response.status).not.toBe(403)
    expect(response.status).not.toBe(415)
  })

  it.each(AUTH_POSTS)('rejects an untrusted origin on %s', async (path) => {
    const response = await post(path, { origin: 'https://evil.example' })
    expect(response.status).toBe(403)
    expect(await response.json()).toEqual({ error: 'forbidden_origin' })
    expect(response.headers.get('Set-Cookie')).toBeNull()
  })

  it('rejects the production frontend origin until it is approved', async () => {
    const response = await post('/auth/login', { origin: 'https://genova-web.pages.dev' })
    expect(response.status).toBe(403)
    expect(await response.json()).toEqual({ error: 'forbidden_origin' })
  })

  it.each(AUTH_POSTS)('rejects a missing origin on %s', async (path) => {
    const response = await post(path, { origin: null })
    expect(response.status).toBe(403)
    expect(await response.json()).toEqual({ error: 'forbidden_origin' })
  })

  it.each(['null', 'not-a-url', `${PREVIEW}/`, `${PREVIEW}.evil.example`])(
    'rejects malformed origin %j',
    async (origin) => {
      const response = await post('/auth/login', { origin })
      expect(response.status).toBe(403)
      expect(await response.json()).toEqual({ error: 'forbidden_origin' })
    },
  )
})

describe('content-type enforcement on authentication POST endpoints', () => {
  it.each(AUTH_POSTS)('accepts application/json on %s', async (path) => {
    const response = await post(path, { contentType: 'application/json; charset=utf-8' })
    expect(response.status).not.toBe(415)
    expect(response.status).not.toBe(403)
  })

  it.each(['text/plain', 'application/x-www-form-urlencoded', 'multipart/form-data'])(
    'rejects %s with 415 before treating the body as JSON',
    async (contentType) => {
      const response = await post('/auth/login', {
        contentType,
        body: JSON.stringify({ email: 'a@example.com', password: 'secret-password' }),
      })
      expect(response.status).toBe(415)
      expect(await response.json()).toEqual({ error: 'unsupported_media_type' })
      expect(response.headers.get('Set-Cookie')).toBeNull()
    },
  )

  it('rejects a missing Content-Type', async () => {
    const response = await post('/auth/register', { contentType: null })
    expect(response.status).toBe(415)
    expect(await response.json()).toEqual({ error: 'unsupported_media_type' })
  })

  it('checks origin before content type', async () => {
    const response = await post('/auth/login', {
      origin: 'https://evil.example',
      contentType: 'text/plain',
    })
    expect(response.status).toBe(403)
  })
})

describe('legitimate authentication behaviour is preserved', () => {
  it('returns 400 invalid_json for a malformed JSON body', async () => {
    const response = await post('/auth/login', { body: '{not-json' })
    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ error: 'invalid_json' })
  })

  it('still rejects invalid login credentials with 401', async () => {
    const response = await post('/auth/login', {
      body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong-password' }),
    })
    expect(response.status).toBe(401)
    expect(await response.json()).toEqual({ error: 'Invalid email or password.' })
  })

  it('still registers a user and sets the configured session cookie', async () => {
    const response = await post('/auth/register', {
      origin: PREVIEW,
      body: JSON.stringify({
        email: 'preview@genova.test',
        password: 'secure-pass-1',
        handle: 'preview_user',
        displayName: 'Preview User',
      }),
    })
    expect(response.status).toBe(201)
    const cookie = response.headers.get('Set-Cookie') ?? ''
    expect(cookie).toContain('HttpOnly')
    expect(cookie).toContain('SameSite=Lax')
    expect(cookie.startsWith('__Host-genova_session=')).toBe(true)
  })

  it('does not require Origin on GET /me', async () => {
    const response = await worker.fetch(new Request('https://api.example/me'), env())
    expect(response.status).toBe(401)
  })

  it('leaves health reachable without an Origin header', async () => {
    const response = await worker.fetch(new Request('https://api.example/health'), env())
    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({ auth: 'enabled', env: 'development' })
  })
})
