import type { ProfileRow, PublicMe, UserRole, UserRow } from './types'

export async function loadRoles(db: D1Database, userId: string): Promise<UserRole[]> {
  const result = await db
    .prepare(`SELECT role FROM user_roles WHERE user_id = ? ORDER BY role`)
    .bind(userId)
    .all<{ role: UserRole }>()
  return (result.results ?? []).map((row) => row.role)
}

export async function loadMe(db: D1Database, userId: string): Promise<PublicMe | null> {
  const user = await db
    .prepare(
      `SELECT id, email, email_normalized, password_hash, password_algo, status, email_verified_at, deleted_at
       FROM users
       WHERE id = ? AND deleted_at IS NULL
       LIMIT 1`,
    )
    .bind(userId)
    .first<UserRow>()

  if (!user) {
    return null
  }

  const profile = await db
    .prepare(
      `SELECT user_id, handle, display_name, bio, visibility
       FROM user_profiles
       WHERE user_id = ?
       LIMIT 1`,
    )
    .bind(userId)
    .first<ProfileRow>()

  if (!profile) {
    return null
  }

  const roles = await loadRoles(db, userId)

  return {
    id: user.id,
    email: user.email,
    status: user.status,
    emailVerified: Boolean(user.email_verified_at),
    roles,
    profile: {
      handle: profile.handle,
      displayName: profile.display_name,
      bio: profile.bio,
      visibility: profile.visibility,
    },
  }
}
