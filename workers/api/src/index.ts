import type { GenovaEnv } from './env'
import { corsHeaders, withCors } from './http/cors'
import { json } from './http/json'
import { handleLogin, handleLogout, handleMe, handleRegister } from './identity/routes'

/**
 * Genova API Worker — Milestone 3A identity foundation (local/dev).
 * Not deployed in this milestone. Frontend preview sessions unchanged.
 */
export default {
  async fetch(request: Request, env: GenovaEnv): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) })
    }

    const url = new URL(request.url)
    let response: Response

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      response = json({
        service: 'genova-api',
        status: 'ok',
        env: env.APP_ENV,
        auth: 'identity_local',
        d1: 'bound',
      })
    } else if (request.method === 'POST' && url.pathname === '/auth/register') {
      response = await handleRegister(request, env)
    } else if (request.method === 'POST' && url.pathname === '/auth/login') {
      response = await handleLogin(request, env)
    } else if (request.method === 'POST' && url.pathname === '/auth/logout') {
      response = await handleLogout(request, env)
    } else if (request.method === 'GET' && url.pathname === '/me') {
      response = await handleMe(request, env)
    } else {
      response = json({ error: 'not_found' }, { status: 404 })
    }

    return withCors(response, request, env)
  },
} satisfies ExportedHandler<GenovaEnv>
