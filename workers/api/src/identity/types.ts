export type UserRole = 'member' | 'author' | 'moderator' | 'administrator'

export type UserRow = {
  id: string
  email: string
  email_normalized: string
  password_hash: string | null
  password_algo: string | null
  status: string
  email_verified_at: string | null
  deleted_at: string | null
}

export type ProfileRow = {
  user_id: string
  handle: string
  display_name: string
  bio: string
  visibility: string
}

export type SessionRow = {
  id: string
  user_id: string
  token_hash: string
  expires_at: string
  revoked_at: string | null
}

export type PublicMe = {
  id: string
  email: string
  status: string
  emailVerified: boolean
  roles: UserRole[]
  profile: {
    handle: string
    displayName: string
    bio: string
    visibility: string
  }
}
