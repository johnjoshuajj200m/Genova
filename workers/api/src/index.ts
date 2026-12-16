import type { GenovaEnv } from './env'
import { corsHeaders, withCors } from './http/cors'
import { json } from './http/json'
import { authGate, hasD1, isAuthEnabled } from './identity/gate'
import { handleLogin, handleLogout, handleMe, handleRegister } from './identity/routes'

/**
 * Genova API Worker — identity foundation (Milestone 3A).
 * Authentication endpoints fail closed: they return 404 unless AUTH_ENABLED is
 * exactly "true", and 503 when the D1 binding is missing. Frontend preview
 * sessions are unchanged.
 */
function health(env: GenovaEnv): Response {
  const d1 = hasD1(env)
  return json(
    {
      service: 'genova-api',
      status: d1 ? 'ok' : 'degraded',
      env: env.APP_ENV ?? null,
      auth: isAuthEnabled(env) ? 'enabled' : 'disabled',
      d1: d1 ? 'bound' : 'missing',
    },
    { status: d1 ? 200 : 503 },
  )
}

async function route(request: Request, env: GenovaEnv): Promise<Response> {
  const url = new URL(request.url)
  const { pathname } = url

  if (request.method === 'GET' && (pathname === '/' || pathname === '/health')) {
    return health(env)
  }

  const authRoute =
    (request.method === 'POST' &&
      (pathname === '/auth/register' ||
        pathname === '/auth/login' ||
        pathname === '/auth/logout')) ||
    (request.method === 'GET' && pathname === '/me')

  if (!authRoute) {
    return json({ error: 'not_found' }, { status: 404 })
  }

  const blocked = authGate(env)
  if (blocked) {
    return blocked
  }

  if (pathname === '/auth/register') return handleRegister(request, env)
  if (pathname === '/auth/login') return handleLogin(request, env)
  if (pathname === '/auth/logout') return handleLogout(request, env)
  return handleMe(request, env)
}

export default {
  async fetch(request: Request, env: GenovaEnv): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) })
    }
    return withCors(await route(request, env), request, env)
  },
} satisfies ExportedHandler<GenovaEnv>
