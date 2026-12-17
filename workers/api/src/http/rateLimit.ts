import type { GenovaEnv } from '../env'
import { json } from './json'

/**
 * IP rate limiting for authentication POSTs (Milestone 2G).
 *
 * Keys come only from Cloudflare's CF-Connecting-IP header. X-Forwarded-For and
 * other client-supplied IP headers are ignored. Missing or invalid IP, a missing
 * binding, or a limiter error fails closed with 503 and never continues to
 * password hashing. An exceeded limit returns 429.
 */

export type AuthRateLimitRoute = 'login' | 'register'

const RATE_LIMITED = { error: 'rate_limited' } as const
const SERVICE_UNAVAILABLE = { error: 'service_unavailable' } as const

function rateLimited(): Response {
  return json(RATE_LIMITED, { status: 429 })
}

function limiterUnavailable(): Response {
  return json(SERVICE_UNAVAILABLE, { status: 503 })
}

/** Returns the Cloudflare client IP, or null when it is absent or unusable. */
export function readConnectingIp(request: Request): string | null {
  const value = request.headers.get('CF-Connecting-IP')?.trim() ?? ''
  if (!value || value.length > 64 || /[\s,]/.test(value)) return null
  return value
}

function limiterFor(env: GenovaEnv, route: AuthRateLimitRoute): RateLimit | null {
  const binding = route === 'login' ? env.LOGIN_IP_LIMITER : env.REGISTER_IP_LIMITER
  if (!binding || typeof binding.limit !== 'function') return null
  return binding
}

/**
 * Applies the route's IP limiter. Returns a response when the request must stop,
 * otherwise null so the handler may continue.
 */
export async function enforceAuthRateLimit(
  request: Request,
  env: GenovaEnv,
  route: AuthRateLimitRoute,
): Promise<Response | null> {
  const ip = readConnectingIp(request)
  if (!ip) return limiterUnavailable()

  const limiter = limiterFor(env, route)
  if (!limiter) return limiterUnavailable()

  try {
    const outcome = await limiter.limit({ key: ip })
    if (!outcome?.success) return rateLimited()
    return null
  } catch {
    return limiterUnavailable()
  }
}
