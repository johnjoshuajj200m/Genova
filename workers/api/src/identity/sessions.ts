import { hashToken, generateSessionToken } from '../crypto/tokens'
import type { SessionRow } from './types'

export const DEFAULT_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7 // 7 days

export function sessionExpiryIso(ttlSeconds: number, now = new Date()): string {
  return new Date(now.getTime() + ttlSeconds * 1000).toISOString()
}

export function isSessionExpired(expiresAt: string, now = new Date()): boolean {
  return Date.parse(expiresAt) <= now.getTime()
}

export async function createSessionRecord(
  db: D1Database,
  userId: string,
  ttlSeconds: number,
  meta?: { userAgent?: string | null },
): Promise<{ sessionId: string; token: string; expiresAt: string }> {
  const token = generateSessionToken()
  const tokenHash = await hashToken(token)
  const sessionId = crypto.randomUUID()
  const expiresAt = sessionExpiryIso(ttlSeconds)

  await db
    .prepare(
      `INSERT INTO sessions (id, user_id, token_hash, expires_at, user_agent, last_seen_at)
       VALUES (?, ?, ?, ?, ?, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`,
    )
    .bind(sessionId, userId, tokenHash, expiresAt, meta?.userAgent ?? null)
    .run()

  return { sessionId, token, expiresAt }
}

export async function findValidSession(
  db: D1Database,
  rawToken: string,
  now = new Date(),
): Promise<SessionRow | null> {
  const tokenHash = await hashToken(rawToken)
  const row = await db
    .prepare(
      `SELECT id, user_id, token_hash, expires_at, revoked_at
       FROM sessions
       WHERE token_hash = ?
       LIMIT 1`,
    )
    .bind(tokenHash)
    .first<SessionRow>()

  if (!row || row.revoked_at) {
    return null
  }
  if (isSessionExpired(row.expires_at, now)) {
    return null
  }
  return row
}

export async function revokeSession(db: D1Database, sessionId: string): Promise<void> {
  await db
    .prepare(
      `UPDATE sessions
       SET revoked_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
       WHERE id = ? AND revoked_at IS NULL`,
    )
    .bind(sessionId)
    .run()
}

export async function touchSession(db: D1Database, sessionId: string): Promise<void> {
  await db
    .prepare(
      `UPDATE sessions
       SET last_seen_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
       WHERE id = ?`,
    )
    .bind(sessionId)
    .run()
}
