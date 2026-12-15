import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const migrationsDir = path.dirname(fileURLToPath(import.meta.url))

const REQUIRED_TABLES = [
  'users',
  'user_profiles',
  'user_roles',
  'sessions',
  'email_verification_tokens',
  'password_reset_tokens',
  'media_objects',
  'books',
  'book_chapters',
  'follows',
  'community_posts',
  'comments',
  'likes',
  'bookmarks',
  'bookshelf_items',
  'reading_progress',
  'message_requests',
  'conversations',
  'conversation_participants',
  'messages',
  'notifications',
  'reports',
] as const

describe('D1 migration 0001_init', () => {
  const sql = readFileSync(path.join(migrationsDir, '0001_init.sql'), 'utf8')

  it('is the first numbered migration file', () => {
    const files = readdirSync(migrationsDir)
      .filter((name) => name.endsWith('.sql'))
      .sort()
    expect(files[0]).toBe('0001_init.sql')
  })

  it('creates every foundational table', () => {
    for (const table of REQUIRED_TABLES) {
      expect(sql).toMatch(new RegExp(`CREATE TABLE ${table}\\b`))
    }
  })

  it('does not create a redundant authors table', () => {
    expect(sql).not.toMatch(/CREATE TABLE authors\b/)
  })

  it('keeps email uniqueness and hashed session tokens', () => {
    expect(sql).toContain('users_email_normalized_uq')
    expect(sql).toContain('sessions_token_hash_uq')
    expect(sql).toContain('token_hash')
  })

  it('encodes message-request privacy before conversations', () => {
    const requestsAt = sql.indexOf('CREATE TABLE message_requests')
    const conversationsAt = sql.indexOf('CREATE TABLE conversations')
    expect(requestsAt).toBeGreaterThan(-1)
    expect(conversationsAt).toBeGreaterThan(requestsAt)
  })
})
