import type { GenovaEnv } from '../env'
import { json } from '../http/json'

/** True only for the exact string "true". Anything else (unset, "TRUE", "1") is disabled. */
export function isAuthEnabled(env: Pick<GenovaEnv, 'AUTH_ENABLED'>): boolean {
  return env.AUTH_ENABLED === 'true'
}

/** True only when a real D1 binding is present at runtime. */
export function hasD1(env: { DB?: unknown }): boolean {
  const db = env.DB as { prepare?: unknown } | undefined | null
  return typeof db?.prepare === 'function'
}

/**
 * Fail-closed gate for every authentication endpoint.
 * Returns a response when the request must not proceed, otherwise null.
 * - Auth disabled → 404 (route behaves as if it does not exist).
 * - D1 unavailable → 503 (never reaches identity code with an undefined binding).
 */
export function authGate(env: GenovaEnv): Response | null {
  if (!isAuthEnabled(env)) {
    return json({ error: 'not_found' }, { status: 404 })
  }
  if (!hasD1(env)) {
    return json({ error: 'service_unavailable' }, { status: 503 })
  }
  return null
}
