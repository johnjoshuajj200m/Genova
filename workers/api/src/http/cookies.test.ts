import { describe, expect, it } from 'vitest'
import {
  assertSecureCookieAttributes,
  buildClearedSessionCookie,
  buildSessionCookie,
  readSessionToken,
  SESSION_COOKIE,
} from './cookies'

describe('session cookies', () => {
  it('sets HttpOnly, Secure, and SameSite attributes', () => {
    const cookie = buildSessionCookie('abc123', { maxAgeSeconds: 3600, sameSite: 'None' })
    const attrs = assertSecureCookieAttributes(cookie)
    expect(attrs.httpOnly).toBe(true)
    expect(attrs.secure).toBe(true)
    expect(attrs.sameSite?.toLowerCase()).toBe('none')
    expect(cookie.startsWith(`${SESSION_COOKIE}=abc123`)).toBe(true)
  })

  it('reads and clears the session cookie', () => {
    expect(readSessionToken(`${SESSION_COOKIE}=tok; Path=/`)).toBe('tok')
    const cleared = buildClearedSessionCookie()
    expect(cleared).toContain('Max-Age=0')
    expect(assertSecureCookieAttributes(cleared).httpOnly).toBe(true)
  })
})
