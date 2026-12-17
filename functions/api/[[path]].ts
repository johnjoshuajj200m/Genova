/// <reference types="@cloudflare/workers-types" />
/**
 * Development preview API proxy (Milestone 1B).
 *
 * Pages Function that forwards `/api/*` to the API Worker through the service
 * binding named `API`, so the browser talks to the API same-origin.
 *
 * - `/api` and `/api/` forward as `/`; `/api/auth/login` forwards as `/auth/login`.
 * - Query string, method, headers and body are preserved. The request URL keeps the
 *   Pages host so the Worker sees the origin the browser used.
 * - The Worker's response (status, headers, every Set-Cookie, body) is returned as is.
 * - The binding is configured per environment in the Cloudflare dashboard. Where it is
 *   absent (for example Production), the proxy fails closed with 503 and never falls
 *   back to a public URL.
 *
 * Only this file's `onRequest` export is a route. Keep other helpers exported by name
 * so Pages routing ignores them. See docs/INFRASTRUCTURE_PLAN.md.
 */

export interface ApiProxyEnv {
  /** Service binding to the API Worker (dashboard, Preview environment only). */
  API?: Fetcher
}

const API_PREFIX = '/api'

/**
 * Strips the `/api` prefix. Returns null when the path is not under `/api`
 * (for example `/apiary`), so the caller never forwards unrelated paths.
 */
export function stripApiPrefix(pathname: string): string | null {
  if (pathname === API_PREFIX) return '/'
  if (pathname.startsWith(`${API_PREFIX}/`)) return pathname.slice(API_PREFIX.length)
  return null
}

function jsonError(status: number, error: string): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  })
}

/** Builds the request forwarded to the Worker, or null if the path is not proxied. */
export function buildForwardRequest(request: Request): Request | null {
  const url = new URL(request.url)
  const upstreamPath = stripApiPrefix(url.pathname)
  if (upstreamPath === null) return null
  url.pathname = upstreamPath

  const hasBody = request.method !== 'GET' && request.method !== 'HEAD'
  // `duplex` is required by Node/undici for streamed bodies (tests) and ignored by workerd.
  const init = {
    method: request.method,
    headers: request.headers,
    body: hasBody ? request.body : null,
    redirect: 'manual',
    duplex: 'half',
  } as RequestInit
  return new Request(url, init)
}

export const onRequest: PagesFunction<ApiProxyEnv> = async ({ request, env }) => {
  const forward = buildForwardRequest(request)
  if (forward === null) return jsonError(404, 'not_found')

  const api = env.API
  if (!api || typeof api.fetch !== 'function') return jsonError(503, 'service_unavailable')

  try {
    return await api.fetch(forward)
  } catch {
    return jsonError(502, 'bad_gateway')
  }
}
