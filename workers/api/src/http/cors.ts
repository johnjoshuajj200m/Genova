import type { GenovaEnv } from '../env'

const DEFAULT_DEV_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
]

export function parseAllowedOrigins(env: GenovaEnv): string[] {
  const raw = env.CORS_ORIGINS?.trim()
  if (!raw) {
    return env.APP_ENV === 'production' ? [] : DEFAULT_DEV_ORIGINS
  }
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
}

export function corsHeaders(request: Request, env: GenovaEnv): Headers {
  const headers = new Headers()
  const origin = request.headers.get('Origin')
  const allowed = parseAllowedOrigins(env)
  if (origin && allowed.includes(origin)) {
    headers.set('Access-Control-Allow-Origin', origin)
    headers.set('Access-Control-Allow-Credentials', 'true')
    headers.set('Vary', 'Origin')
  }
  headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  headers.set('Access-Control-Allow-Headers', 'Content-Type, Cookie, X-Requested-With')
  headers.set('Access-Control-Max-Age', '86400')
  return headers
}

export function withCors(response: Response, request: Request, env: GenovaEnv): Response {
  const headers = new Headers(response.headers)
  const cors = corsHeaders(request, env)
  cors.forEach((value, key) => {
    headers.set(key, value)
  })
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}
