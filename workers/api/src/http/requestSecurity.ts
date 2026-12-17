import type { GenovaEnv } from '../env'
import { parseAllowedOrigins } from './cors'
import { json } from './json'

/**
 * Request checks for authentication POST endpoints (Milestone 2A).
 *
 * CORS does not stop a cross-site form or a "simple" request from being sent, and
 * the session cookie may still be sent on some requests, and SameSite alone is
 * not the control. These
 * checks reject the request on the server:
 * - Origin must be present, well-formed, and an exact member of the allow-list.
 * - Content-Type must be application/json (optional charset). Forms and text/plain
 *   cannot set that type without a CORS preflight, and a cross-site form cannot
 *   set a custom Origin that we would accept.
 *
 * The Pages Function forwards the browser Origin unchanged. Same-origin browser
 * POSTs include Origin. Callers that omit it are rejected.
 */

const ORIGIN_PATTERN = /^https?:\/\/[A-Za-z0-9.-]+(?::\d{1,5})?$/

/** True when the header is a single http(s) origin with no path, query, userinfo or trailing slash. */
export function isWellFormedOrigin(value: string): boolean {
  if (!ORIGIN_PATTERN.test(value)) return false
  try {
    const url = new URL(value)
    return url.origin === value && (url.protocol === 'http:' || url.protocol === 'https:')
  } catch {
    return false
  }
}

/**
 * Exact allow-list match. No wildcards, no suffix match, no default port rewriting.
 * `null`, empty and malformed values are rejected.
 */
export function isAllowedOrigin(origin: string | null, allowed: readonly string[]): boolean {
  if (origin === null || origin === '' || origin === 'null') return false
  if (!isWellFormedOrigin(origin)) return false
  return allowed.some((entry) => entry === origin && isWellFormedOrigin(entry))
}

/**
 * Requires the application/json media type. Parameters such as charset are allowed.
 * Comparison of the type is case-insensitive; the subtype must be exactly json.
 */
export function isJsonContentType(value: string | null): boolean {
  if (value === null) return false
  const mediaType = value.split(';', 1)[0]?.trim().toLowerCase()
  return mediaType === 'application/json'
}

/**
 * Returns a rejection response, or null when the authentication POST may proceed.
 * Origin is checked before Content-Type, and Content-Type before the body is read.
 */
export function rejectUnsafeAuthPost(request: Request, env: GenovaEnv): Response | null {
  const origin = request.headers.get('Origin')
  if (!isAllowedOrigin(origin, parseAllowedOrigins(env))) {
    return json({ error: 'forbidden_origin' }, { status: 403 })
  }
  if (!isJsonContentType(request.headers.get('Content-Type'))) {
    return json({ error: 'unsupported_media_type' }, { status: 415 })
  }
  return null
}
