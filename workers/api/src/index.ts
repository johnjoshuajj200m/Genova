import type { GenovaEnv } from './env'

/**
 * Milestone 3 Phase 1 — health-only Worker.
 * No authentication, no privileged data access.
 */
export default {
  async fetch(request: Request, env: GenovaEnv): Promise<Response> {
    const url = new URL(request.url)

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return Response.json(
        {
          service: 'genova-api',
          status: 'ok',
          env: env.APP_ENV,
          auth: 'not_activated',
          d1: 'bound',
        },
        {
          headers: {
            'cache-control': 'no-store',
          },
        },
      )
    }

    return Response.json({ error: 'not_found' }, { status: 404 })
  },
} satisfies ExportedHandler<GenovaEnv>
