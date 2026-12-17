import { DUMMY_PASSWORD_HASH, parsePasswordHash, verifyPassword } from '../crypto/password'
import { normalizeEmail, validateEmail, validatePassword } from './validation'
import type { UserRow } from './types'

export type LoginInput = {
  email: string
  password: string
}

export type LoginResult =
  { ok: true; user: UserRow } | { ok: false; status: 400 | 401; error: string }

const INVALID = 'Invalid email or password.'

/** Statuses that may receive a session after a correct password. */
function isLoginEligible(user: UserRow): boolean {
  return user.status === 'active' || user.status === 'pending_verification'
}

/**
 * Chooses the hash to verify. A missing account, or a stored value that is not a
 * parseable password hash, uses the dummy hash so PBKDF2 still runs.
 * A parseable stored hash is always verified, including for suspended or deleted users.
 */
export function hashForLoginVerification(user: UserRow | null): string {
  if (user?.password_hash && parsePasswordHash(user.password_hash)) {
    return user.password_hash
  }
  return DUMMY_PASSWORD_HASH
}

export async function authenticateUser(db: D1Database, input: LoginInput): Promise<LoginResult> {
  const emailError = validateEmail(input.email)
  const passwordError = validatePassword(input.password)
  if (emailError || passwordError) {
    return { ok: false, status: 400, error: 'validation_error' }
  }

  const emailNormalized = normalizeEmail(input.email)
  const user = await db
    .prepare(
      `SELECT id, email, email_normalized, password_hash, password_algo, status, email_verified_at, deleted_at
       FROM users
       WHERE email_normalized = ? AND deleted_at IS NULL
       LIMIT 1`,
    )
    .bind(emailNormalized)
    .first<UserRow>()

  const matches = await verifyPassword(input.password, hashForLoginVerification(user))

  // Same public failure for unknown, wrong password, suspended, deleted, or unusable hash.
  // A dummy-hash match must not succeed: that requires a real eligible user row.
  if (!user || !matches || !isLoginEligible(user) || !user.password_hash) {
    return { ok: false, status: 401, error: INVALID }
  }

  return { ok: true, user }
}
