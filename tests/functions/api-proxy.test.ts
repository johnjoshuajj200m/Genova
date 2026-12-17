/// <reference types="@cloudflare/workers-types" />
import { describe, expect, it } from 'vitest'
import {
  buildForwardRequest,
  onRequest,
  stripApiPrefix,
  type ApiProxyEnv,
} from '../../functions/api/[[path]]'

type HeadersWithSetCookie = Headers & { getSetCookie(): string[] }

const ORIGIN = 'https://genova-web.pages.dev'

interface Captured {
  request: Request
  body: string
}

/** Fake `API` service binding that records what it receives and returns `respond()`. */
function fakeApi(respond: (request: Request) => Response | Promise<Response>) {
  const calls: Captured[] = []
  const api = {
    async fetch(input: Request) {
      const request = input
      calls.push({ request, body: await request.clone().text() })
      return respond(request)
    },
  } as unknown as Fetcher
  return { api, calls }
}

function run(request: Request, env: ApiProxyEnv): Promise<Response> {
  return (
    onRequest as unknown as (ctx: { request: Request; env: ApiProxyEnv }) => Promise<Response>
  )({ request, env })
}

describe('stripApiPrefix', () => {
  it.each([
    ['/api', '/'],
    ['/api/', '/'],
    ['/api/health', '/health'],
    ['/api/auth/login', '/auth/login'],
    ['/api/me', '/me'],
    ['/api/a/b/c', '/a/b/c'],
    ['/api//double', '//double'],
  ])('%s -> %s', (input, expected) => {
    expect(stripApiPrefix(input)).toBe(expected)
  })

  it.each(['/', '/apiary', '/api-docs', '/API/health', '/x/api/health', '/app/api'])(
    'does not match %s',
    (input) => {
      expect(stripApiPrefix(input)).toBeNull()
    },
  )
})

describe('buildForwardRequest', () => {
  it('rewrites the path, keeps host and query string', () => {
    const forward = buildForwardRequest(new Request(`${ORIGIN}/api/me?x=1&y=two`))
    expect(forward).not.toBeNull()
    const url = new URL(forward!.url)
    expect(url.origin).toBe(ORIGIN)
    expect(url.pathname).toBe('/me')
    expect(url.search).toBe('?x=1&y=two')
  })

  it('maps /api and /api/ to the Worker root', () => {
    expect(new URL(buildForwardRequest(new Request(`${ORIGIN}/api`))!.url).pathname).toBe('/')
    expect(new URL(buildForwardRequest(new Request(`${ORIGIN}/api/`))!.url).pathname).toBe('/')
  })

  it('returns null for paths outside /api', () => {
    expect(buildForwardRequest(new Request(`${ORIGIN}/apiary`))).toBeNull()
    expect(buildForwardRequest(new Request(`${ORIGIN}/`))).toBeNull()
  })

  it('does not let dot segments escape the /api prefix', () => {
    const forward = buildForwardRequest(new Request(`${ORIGIN}/api/../admin`))
    // `/api/../admin` normalises to `/admin` before routing, so it is not proxied.
    expect(forward).toBeNull()
  })
})

describe('onRequest proxy', () => {
  it('forwards to the API binding with the prefix stripped', async () => {
    const { api, calls } = fakeApi(() => new Response('ok'))
    const response = await run(new Request(`${ORIGIN}/api/health`), { API: api })
    expect(response.status).toBe(200)
    expect(calls).toHaveLength(1)
    expect(new URL(calls[0]!.request.url).pathname).toBe('/health')
  })

  it.each(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'])(
    'preserves method %s',
    async (method) => {
      const { api, calls } = fakeApi(() => new Response(null, { status: 204 }))
      await run(new Request(`${ORIGIN}/api/x`, { method }), { API: api })
      expect(calls[0]!.request.method).toBe(method)
    },
  )

  it('preserves the request body and content type', async () => {
    const { api, calls } = fakeApi(() => new Response('{}'))
    const payload = JSON.stringify({ email: 'a@example.com', password: 'secret' })
    await run(
      new Request(`${ORIGIN}/api/auth/login`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: payload,
      }),
      { API: api },
    )
    expect(calls[0]!.body).toBe(payload)
    expect(calls[0]!.request.headers.get('content-type')).toBe('application/json')
  })

  it('preserves request headers including Cookie and Origin', async () => {
    const { api, calls } = fakeApi(() => new Response('{}'))
    await run(
      new Request(`${ORIGIN}/api/me`, {
        headers: {
          cookie: 'genova_session=abc',
          origin: ORIGIN,
          'x-requested-with': 'fetch',
          accept: 'application/json',
        },
      }),
      { API: api },
    )
    const headers = calls[0]!.request.headers
    expect(headers.get('cookie')).toBe('genova_session=abc')
    expect(headers.get('origin')).toBe(ORIGIN)
    expect(headers.get('x-requested-with')).toBe('fetch')
    expect(headers.get('accept')).toBe('application/json')
  })

  it('passes through status, headers, body and multiple Set-Cookie values', async () => {
    const { api } = fakeApi(() => {
      const headers = new Headers({ 'content-type': 'application/json', 'x-custom': 'yes' })
      headers.append('set-cookie', 'genova_session=abc; HttpOnly; Secure; Path=/')
      headers.append('set-cookie', 'other=1; Path=/')
      return new Response(JSON.stringify({ ok: true }), { status: 201, headers })
    })
    const response = await run(
      new Request(`${ORIGIN}/api/auth/register`, { method: 'POST', body: '{}' }),
      { API: api },
    )
    expect(response.status).toBe(201)
    expect(response.headers.get('content-type')).toBe('application/json')
    expect(response.headers.get('x-custom')).toBe('yes')
    expect((response.headers as HeadersWithSetCookie).getSetCookie()).toEqual([
      'genova_session=abc; HttpOnly; Secure; Path=/',
      'other=1; Path=/',
    ])
    expect(await response.json()).toEqual({ ok: true })
  })

  it.each([401, 404, 409, 500])('passes through status %i unchanged', async (status) => {
    const { api } = fakeApi(() => new Response(JSON.stringify({ error: 'x' }), { status }))
    const response = await run(new Request(`${ORIGIN}/api/me`), { API: api })
    expect(response.status).toBe(status)
  })

  it('does not follow upstream redirects', async () => {
    const { api } = fakeApi(
      () => new Response(null, { status: 302, headers: { location: '/elsewhere' } }),
    )
    const response = await run(new Request(`${ORIGIN}/api/redirect`), { API: api })
    expect(response.status).toBe(302)
    expect(response.headers.get('location')).toBe('/elsewhere')
  })

  it('fails closed with 503 when the API binding is missing', async () => {
    const response = await run(new Request(`${ORIGIN}/api/health`), {})
    expect(response.status).toBe(503)
    expect(await response.json()).toEqual({ error: 'service_unavailable' })
  })

  it('returns 502 without leaking details when the binding throws', async () => {
    const { api } = fakeApi(() => {
      throw new Error('secret internal detail')
    })
    const response = await run(new Request(`${ORIGIN}/api/health`), { API: api })
    expect(response.status).toBe(502)
    const text = await response.text()
    expect(text).toBe(JSON.stringify({ error: 'bad_gateway' }))
    expect(text).not.toContain('secret')
  })

  it('returns 404 and never calls the binding for non-/api paths', async () => {
    const { api, calls } = fakeApi(() => new Response('ok'))
    const response = await run(new Request(`${ORIGIN}/apiary`), { API: api })
    expect(response.status).toBe(404)
    expect(calls).toHaveLength(0)
  })
})
