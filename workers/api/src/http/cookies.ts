/** Host-only session cookie. The `__Host-` prefix requires Secure, Path=/, and no Domain. */
export const SESSION_COOKIE = '__Host-genova_session'

export const SESSION_SAMESITE_VALUES = ['None', 'Lax', 'Strict'] as const

export type SessionSameSite = (typeof SESSION_SAMESITE_VALUES)[number]

export type SessionCookieOptions = {
  maxAgeSeconds: number
  sameSite: SessionSameSite
}

/**
 * Accepts only the exact values None, Lax and Strict.
 * Missing, differently cased, or unknown values are invalid.
 */
export function parseSessionSameSite(value: string | undefined): SessionSameSite | null {
  if (value === 'None' || value === 'Lax' || value === 'Strict') return value
  return null
}

function cookieAttributes(sameSite: SessionSameSite, maxAgeSeconds: number): string[] {
  return [
    'Path=/',
    'HttpOnly',
    'Secure',
    `SameSite=${sameSite}`,
    `Max-Age=${Math.max(0, Math.floor(maxAgeSeconds))}`,
  ]
}

/** Build Set-Cookie for an opaque session token (never log the token). */
export function buildSessionCookie(token: string, options: SessionCookieOptions): string {
  return [
    `${SESSION_COOKIE}=${token}`,
    ...cookieAttributes(options.sameSite, options.maxAgeSeconds),
  ].join('; ')
}

/** Clear the session cookie with the same name, Path, Secure, HttpOnly and SameSite. */
export function buildClearedSessionCookie(sameSite: SessionSameSite): string {
  return [`${SESSION_COOKIE}=`, ...cookieAttributes(sameSite, 0)].join('; ')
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
  path: string | null
  hasDomain: boolean
} {
  const lower = setCookie.toLowerCase()
  const sameSiteMatch = /samesite=([^;]+)/i.exec(setCookie)
  const pathMatch = /(?:^|;\s*)path=([^;]+)/i.exec(setCookie)
  return {
    httpOnly: lower.includes('httponly'),
    secure: lower.includes('secure'),
    sameSite: sameSiteMatch?.[1]?.trim() ?? null,
    path: pathMatch?.[1]?.trim() ?? null,
    hasDomain: /(?:^|;\s*)domain=/i.test(setCookie),
  }
}
