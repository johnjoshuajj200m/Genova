import { verifyPassword } from '../crypto/password'
import { normalizeEmail, validateEmail, validatePassword } from './validation'
import type { UserRow } from './types'

export type LoginInput = {
  email: string
  password: string
}

export type LoginResult =
  { ok: true; user: UserRow } | { ok: false; status: 400 | 401; error: string }

const INVALID = 'Invalid email or password.'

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

  if (!user?.password_hash) {
    return { ok: false, status: 401, error: INVALID }
  }

  if (user.status === 'suspended' || user.status === 'deleted') {
    return { ok: false, status: 401, error: INVALID }
  }

  const matches = await verifyPassword(input.password, user.password_hash)
  if (!matches) {
    return { ok: false, status: 401, error: INVALID }
  }

  return { ok: true, user }
}
