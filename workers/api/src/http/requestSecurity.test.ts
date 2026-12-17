/// <reference types="@cloudflare/workers-types" />
import { describe, expect, it } from 'vitest'
import { isAllowedOrigin, isJsonContentType, isWellFormedOrigin } from './requestSecurity'

const ALLOWED = ['http://localhost:5173', 'https://api-proxy-test.genova-web.pages.dev']

describe('isWellFormedOrigin', () => {
  it.each(ALLOWED)('accepts %s', (origin) => {
    expect(isWellFormedOrigin(origin)).toBe(true)
  })

  it.each([
    '',
    'null',
    'not-a-url',
    'https://api-proxy-test.genova-web.pages.dev/',
    'https://api-proxy-test.genova-web.pages.dev/login',
    'https://user@api-proxy-test.genova-web.pages.dev',
    'api-proxy-test.genova-web.pages.dev',
    'https://api-proxy-test.genova-web.pages.dev?x=1',
    '*',
  ])('rejects malformed %j', (origin) => {
    expect(isWellFormedOrigin(origin)).toBe(false)
  })
})

describe('isAllowedOrigin', () => {
  it('accepts an exact allow-listed origin', () => {
    expect(isAllowedOrigin('https://api-proxy-test.genova-web.pages.dev', ALLOWED)).toBe(true)
    expect(isAllowedOrigin('http://localhost:5173', ALLOWED)).toBe(true)
  })

  it('rejects missing, null, untrusted and wildcard origins', () => {
    expect(isAllowedOrigin(null, ALLOWED)).toBe(false)
    expect(isAllowedOrigin('null', ALLOWED)).toBe(false)
    expect(isAllowedOrigin('https://genova-web.pages.dev', ALLOWED)).toBe(false)
    expect(isAllowedOrigin('https://evil.example', ALLOWED)).toBe(false)
    expect(
      isAllowedOrigin('https://api-proxy-test.genova-web.pages.dev.evil.example', ALLOWED),
    ).toBe(false)
    expect(isAllowedOrigin('http://localhost:5173', ['*'])).toBe(false)
  })

  it('does not treat a different scheme or port as the same origin', () => {
    expect(isAllowedOrigin('https://localhost:5173', ALLOWED)).toBe(false)
    expect(isAllowedOrigin('http://localhost:5174', ALLOWED)).toBe(false)
  })
})

describe('isJsonContentType', () => {
  it.each(['application/json', 'application/json; charset=utf-8', 'Application/JSON'])(
    'accepts %s',
    (value) => {
      expect(isJsonContentType(value)).toBe(true)
    },
  )

  it.each([
    null,
    '',
    'text/plain',
    'application/x-www-form-urlencoded',
    'multipart/form-data',
    'application/jsonp',
    'text/json',
  ])('rejects %j', (value) => {
    expect(isJsonContentType(value)).toBe(false)
  })
})
