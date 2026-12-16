import { hashPassword, PASSWORD_ALGO } from '../crypto/password'
import {
  normalizeEmail,
  normalizeHandle,
  validateRegistrationInput,
  type FieldErrors,
} from './validation'
import type { UserRole } from './types'

export type RegisterInput = {
  email: string
  password: string
  handle: string
  displayName: string
}

export type RegisterResult =
  | { ok: true; userId: string; handle: string; roles: UserRole[] }
  | { ok: false; status: 400 | 409; error: string; fields?: FieldErrors }

export async function registerUser(db: D1Database, input: RegisterInput): Promise<RegisterResult> {
  const fields = validateRegistrationInput(input)
  if (Object.keys(fields).length > 0) {
    return { ok: false, status: 400, error: 'validation_error', fields }
  }

  const emailNormalized = normalizeEmail(input.email)
  const handle = normalizeHandle(input.handle)
  const displayName = input.displayName.trim()
  const userId = crypto.randomUUID()
  const passwordHash = await hashPassword(input.password)

  const existingEmail = await db
    .prepare(`SELECT id FROM users WHERE email_normalized = ? AND deleted_at IS NULL LIMIT 1`)
    .bind(emailNormalized)
    .first<{ id: string }>()
  if (existingEmail) {
    return {
      ok: false,
      status: 409,
      error: 'conflict',
      fields: { email: 'An account with this email already exists.' },
    }
  }

  const existingHandle = await db
    .prepare(`SELECT user_id FROM user_profiles WHERE handle = ? LIMIT 1`)
    .bind(handle)
    .first<{ user_id: string }>()
  if (existingHandle) {
    return {
      ok: false,
      status: 409,
      error: 'conflict',
      fields: { handle: 'This handle is already taken.' },
    }
  }

  try {
    await db.batch([
      db
        .prepare(
          `INSERT INTO users (id, email, email_normalized, password_hash, password_algo, status)
           VALUES (?, ?, ?, ?, ?, 'pending_verification')`,
        )
        .bind(userId, emailNormalized, emailNormalized, passwordHash, PASSWORD_ALGO),
      db
        .prepare(
          `INSERT INTO user_profiles (user_id, handle, display_name)
           VALUES (?, ?, ?)`,
        )
        .bind(userId, handle, displayName),
      db.prepare(`INSERT INTO user_roles (user_id, role) VALUES (?, 'member')`).bind(userId),
    ])
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (/unique|constraint/i.test(message)) {
      return {
        ok: false,
        status: 409,
        error: 'conflict',
        fields: { email: 'Unable to create account with these details.' },
      }
    }
    throw error
  }

  return { ok: true, userId, handle, roles: ['member'] }
}
