import { describe, expect, it } from 'vitest'
import {
  assertSecureCookieAttributes,
  buildClearedSessionCookie,
  buildSessionCookie,
  parseSessionSameSite,
  readSessionToken,
  SESSION_COOKIE,
} from './cookies'

describe('session cookie configuration', () => {
  it.each(['None', 'Lax', 'Strict'] as const)('accepts SameSite=%s', (value) => {
    expect(parseSessionSameSite(value)).toBe(value)
  })

  it.each([undefined, '', 'lax', 'strict', 'none', 'None ', 'LAX', 'invalid'])(
    'rejects invalid SameSite %j',
    (value) => {
      expect(parseSessionSameSite(value)).toBeNull()
    },
  )
})

describe('session cookies', () => {
  it('uses the __Host- name and required attributes', () => {
    expect(SESSION_COOKIE).toBe('__Host-genova_session')
    const cookie = buildSessionCookie('abc123', { maxAgeSeconds: 3600, sameSite: 'Lax' })
    const attrs = assertSecureCookieAttributes(cookie)
    expect(cookie.startsWith('__Host-genova_session=abc123')).toBe(true)
    expect(attrs.httpOnly).toBe(true)
    expect(attrs.secure).toBe(true)
    expect(attrs.path).toBe('/')
    expect(attrs.sameSite).toBe('Lax')
    expect(attrs.hasDomain).toBe(false)
  })

  it.each(['None', 'Lax', 'Strict'] as const)('issues and clears with SameSite=%s', (sameSite) => {
    const issued = buildSessionCookie('tok', { maxAgeSeconds: 60, sameSite })
    const cleared = buildClearedSessionCookie(sameSite)
    expect(assertSecureCookieAttributes(issued).sameSite).toBe(sameSite)
    expect(cleared.startsWith('__Host-genova_session=;')).toBe(true)
    expect(cleared).toContain('Path=/')
    expect(cleared).toContain('Secure')
    expect(cleared).toContain('HttpOnly')
    expect(cleared).toContain(`SameSite=${sameSite}`)
    expect(cleared).toContain('Max-Age=0')
    expect(assertSecureCookieAttributes(cleared).hasDomain).toBe(false)
  })

  it('reads only the __Host- session cookie', () => {
    expect(readSessionToken('__Host-genova_session=tok; Path=/')).toBe('tok')
    expect(readSessionToken('genova_session=old')).toBeNull()
    expect(readSessionToken('other=1; __Host-genova_session=tok')).toBe('tok')
  })
})
