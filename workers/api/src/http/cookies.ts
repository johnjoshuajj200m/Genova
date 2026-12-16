export const SESSION_COOKIE = 'genova_session'

export type SessionCookieOptions = {
  maxAgeSeconds: number
  /** Cross-origin SPA ↔ API local setup uses None; Lax for same-site. */
  sameSite?: 'None' | 'Lax' | 'Strict'
}

/** Build Set-Cookie for opaque session token (never log the token). */
export function buildSessionCookie(token: string, options: SessionCookieOptions): string {
  const sameSite = options.sameSite ?? 'None'
  const parts = [
    `${SESSION_COOKIE}=${token}`,
    'Path=/',
    'HttpOnly',
    'Secure',
    `SameSite=${sameSite}`,
    `Max-Age=${Math.max(0, Math.floor(options.maxAgeSeconds))}`,
  ]
  return parts.join('; ')
}

export function buildClearedSessionCookie(): string {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=0`
}

export function readSessionToken(cookieHeader: string | null): string | null {
  if (!cookieHeader) {
    return null
  }
  const parts = cookieHeader.split(';')
  for (const part of parts) {
    const [rawName, ...rest] = part.trim().split('=')
    if (rawName === SESSION_COOKIE) {
      const value = rest.join('=').trim()
      return value || null
    }
  }
  return null
}

export function assertSecureCookieAttributes(setCookie: string): {
  httpOnly: boolean
  secure: boolean
  sameSite: string | null
} {
  const lower = setCookie.toLowerCase()
  const sameSiteMatch = /samesite=([^;]+)/i.exec(setCookie)
  return {
    httpOnly: lower.includes('httponly'),
    secure: lower.includes('secure'),
    sameSite: sameSiteMatch?.[1]?.trim() ?? null,
  }
}
