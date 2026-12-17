/**
 * Password hashing for Cloudflare Workers.
 *
 * Uses Web Crypto PBKDF2-HMAC-SHA-256 at 100_000 iterations (hosted Workers
 * PBKDF2 cap + Workers Free constraints). See ADR-016.
 *
 * Stored formats:
 * - Versioned (current): `pbkdf2-sha256$v1$<iterations>$<saltHex>$<hashHex>`
 * - Legacy (Milestone 3A initial): `<saltHex>:<hashHex>` (implies 100_000 iters)
 */

export const PASSWORD_ALGO = 'pbkdf2-sha256'
export const PASSWORD_HASH_VERSION = 1
/** Temporary work factor — hosted Workers reject PBKDF2 iterations above 100_000. */
export const CURRENT_ITERATIONS = 100_000
/** Legacy hashes created before the versioned format used this fixed work factor. */
export const LEGACY_ITERATIONS = 100_000

/**
 * Precomputed PBKDF2-SHA-256 hash used only when login has no usable stored hash.
 * Same format and 100_000 iterations as current registration hashes (ADR-016).
 * Not a user credential: never written to D1, and a match must never create a session.
 * The plaintext used to produce it is not retained.
 */
export const DUMMY_PASSWORD_HASH =
  'pbkdf2-sha256$v1$100000$7a5e8abdd81c4709a04836cabb5940e8$a381c83e1492aa9f19a340b22189308a877e274558f4ffbd2716dc5b8f3826a5'

const SALT_BYTES = 16
const KEY_BITS = 256
const VERSIONED_PREFIX = `${PASSWORD_ALGO}$v${PASSWORD_HASH_VERSION}$`

export type ParsedPasswordHash = {
  kind: 'legacy' | 'versioned'
  algorithm: typeof PASSWORD_ALGO
  version: number
  iterations: number
  saltHex: string
  hashHex: string
  salt: Uint8Array
  hash: Uint8Array
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

function hexToBytes(hex: string): Uint8Array {
  if (!/^[0-9a-fA-F]+$/.test(hex) || hex.length % 2 !== 0) {
    throw new Error('invalid_hex')
  }
  const out = new Uint8Array(hex.length / 2)
  for (let i = 0; i < out.length; i += 1) {
    out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  }
  return out
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) {
    return false
  }
  let diff = 0
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i]! ^ b[i]!
  }
  return diff === 0
}

async function deriveBits(
  password: string,
  salt: Uint8Array,
  iterations: number,
): Promise<Uint8Array> {
  if (!Number.isInteger(iterations) || iterations < 1) {
    throw new Error('invalid_iterations')
  }
  const encoder = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const saltBuffer = salt.buffer.slice(
    salt.byteOffset,
    salt.byteOffset + salt.byteLength,
  ) as ArrayBuffer
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBuffer,
      iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    KEY_BITS,
  )
  return new Uint8Array(bits)
}

function encodeVersioned(iterations: number, saltHex: string, hashHex: string): string {
  return `${PASSWORD_ALGO}$v${PASSWORD_HASH_VERSION}$${iterations}$${saltHex}$${hashHex}`
}

/** Parse versioned or legacy stored hashes. Returns null when malformed. */
export function parsePasswordHash(stored: string): ParsedPasswordHash | null {
  if (!stored || typeof stored !== 'string') {
    return null
  }

  if (stored.startsWith(VERSIONED_PREFIX) || stored.startsWith(`${PASSWORD_ALGO}$v`)) {
    const parts = stored.split('$')
    // pbkdf2-sha256 $ v1 $ iterations $ salt $ hash
    if (parts.length !== 5) {
      return null
    }
    const [algorithm, versionToken, iterationsRaw, saltHex, hashHex] = parts
    if (algorithm !== PASSWORD_ALGO || !versionToken?.startsWith('v')) {
      return null
    }
    const version = Number.parseInt(versionToken.slice(1), 10)
    const iterations = Number.parseInt(iterationsRaw ?? '', 10)
    if (!Number.isInteger(version) || version < 1) {
      return null
    }
    if (!Number.isInteger(iterations) || iterations < 1) {
      return null
    }
    if (!saltHex || !hashHex) {
      return null
    }
    try {
      return {
        kind: 'versioned',
        algorithm: PASSWORD_ALGO,
        version,
        iterations,
        saltHex,
        hashHex,
        salt: hexToBytes(saltHex),
        hash: hexToBytes(hashHex),
      }
    } catch {
      return null
    }
  }

  const legacyParts = stored.split(':')
  if (legacyParts.length !== 2) {
    return null
  }
  const [saltHex, hashHex] = legacyParts
  if (!saltHex || !hashHex) {
    return null
  }
  try {
    return {
      kind: 'legacy',
      algorithm: PASSWORD_ALGO,
      version: 0,
      iterations: LEGACY_ITERATIONS,
      saltHex,
      hashHex,
      salt: hexToBytes(saltHex),
      hash: hexToBytes(hashHex),
    }
  } catch {
    return null
  }
}

/** True when the stored hash should be rewritten on next successful login. */
export function needsRehash(stored: string): boolean {
  const parsed = parsePasswordHash(stored)
  if (!parsed) {
    return false
  }
  return (
    parsed.kind === 'legacy' ||
    parsed.version < PASSWORD_HASH_VERSION ||
    parsed.iterations < CURRENT_ITERATIONS ||
    parsed.algorithm !== PASSWORD_ALGO
  )
}

/** Returns versioned payload for `password_hash` (includes algorithm + iterations). */
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES))
  const hash = await deriveBits(password, salt, CURRENT_ITERATIONS)
  return encodeVersioned(CURRENT_ITERATIONS, bytesToHex(salt), bytesToHex(hash))
}

/**
 * Test/helper: encode a versioned hash at an arbitrary work factor.
 * Production registration always uses {@link hashPassword}.
 */
export async function hashPasswordForIterations(
  password: string,
  iterations: number,
): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES))
  const hash = await deriveBits(password, salt, iterations)
  return encodeVersioned(iterations, bytesToHex(salt), bytesToHex(hash))
}

/** Verify against versioned or legacy stored hashes using stored iteration counts. */
export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parsed = parsePasswordHash(stored)
  if (!parsed) {
    return false
  }
  try {
    const actual = await deriveBits(password, parsed.salt, parsed.iterations)
    return timingSafeEqual(actual, parsed.hash)
  } catch {
    return false
  }
}
