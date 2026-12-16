import { describe, expect, it } from 'vitest'
import {
  CURRENT_ITERATIONS,
  hashPassword,
  hashPasswordForIterations,
  needsRehash,
  parsePasswordHash,
  verifyPassword,
} from './password'

describe('password hashing (versioned PBKDF2-SHA-256)', () => {
  it('hashes with the versioned format including algorithm and iterations', async () => {
    const stored = await hashPassword('correct horse battery')
    expect(stored.startsWith(`pbkdf2-sha256$v1$${CURRENT_ITERATIONS}$`)).toBe(true)
    const parsed = parsePasswordHash(stored)
    expect(parsed?.kind).toBe('versioned')
    expect(parsed?.iterations).toBe(CURRENT_ITERATIONS)
    expect(await verifyPassword('correct horse battery', stored)).toBe(true)
  })

  it('rejects an invalid password against a versioned hash', async () => {
    const stored = await hashPassword('correct horse battery')
    expect(await verifyPassword('wrong password', stored)).toBe(false)
  })

  it('never stores the plaintext password', async () => {
    const password = 'plaintext-secret-99'
    const stored = await hashPassword(password)
    expect(stored.includes(password)).toBe(false)
  })

  it('verifies legacy salt:hash format with implied 100k iterations', async () => {
    // Produce a legacy-compatible payload by hashing at 100k then stripping metadata.
    const versioned = await hashPasswordForIterations('legacy-pass-1', 100_000)
    const parsed = parsePasswordHash(versioned)
    expect(parsed).not.toBeNull()
    const legacy = `${parsed!.saltHex}:${parsed!.hashHex}`
    expect(legacy.includes('$')).toBe(false)
    expect(await verifyPassword('legacy-pass-1', legacy)).toBe(true)
    expect(await verifyPassword('wrong', legacy)).toBe(false)
    expect(parsePasswordHash(legacy)?.kind).toBe('legacy')
    expect(needsRehash(legacy)).toBe(true)
  })

  it('rejects malformed hashes', async () => {
    expect(parsePasswordHash('')).toBeNull()
    expect(parsePasswordHash('not-a-hash')).toBeNull()
    expect(parsePasswordHash('pbkdf2-sha256$v1$notnum$aa$bb')).toBeNull()
    expect(parsePasswordHash('pbkdf2-sha256$v1$100000$zz$bb')).toBeNull()
    expect(await verifyPassword('x', 'salt')).toBe(false)
    expect(await verifyPassword('x', 'pbkdf2-sha256$v1$0$aa$bb')).toBe(false)
  })

  it('supports verifying hashes recorded at a future higher work factor', async () => {
    // Local workerd allows >100k; hosted Workers currently do not. This proves
    // verification reads iterations from the stored string for upgrade paths.
    const futureIters = 120_000
    const stored = await hashPasswordForIterations('future-pass', futureIters)
    const parsed = parsePasswordHash(stored)
    expect(parsed?.iterations).toBe(futureIters)
    expect(await verifyPassword('future-pass', stored)).toBe(true)
    expect(needsRehash(stored)).toBe(false)
  })

  it('flags lower work-factor hashes for rehash on login', async () => {
    const weaker = await hashPasswordForIterations('upgrade-me', 50_000)
    expect(await verifyPassword('upgrade-me', weaker)).toBe(true)
    expect(needsRehash(weaker)).toBe(true)
    const current = await hashPassword('upgrade-me')
    expect(needsRehash(current)).toBe(false)
  })
})
