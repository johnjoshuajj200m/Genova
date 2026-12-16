/**
 * Minimal in-memory D1 stand-in for identity tests (not a full SQL engine).
 * Covers only the parameterized statements used by Milestone 3A identity code.
 */

type User = {
  id: string
  email: string
  email_normalized: string
  password_hash: string | null
  password_algo: string | null
  status: string
  email_verified_at: string | null
  deleted_at: string | null
}

type Profile = {
  user_id: string
  handle: string
  display_name: string
  bio: string
  visibility: string
}

type Role = { user_id: string; role: string }

type Session = {
  id: string
  user_id: string
  token_hash: string
  expires_at: string
  revoked_at: string | null
  user_agent: string | null
  last_seen_at: string | null
}

type Store = {
  users: User[]
  profiles: Profile[]
  roles: Role[]
  sessions: Session[]
}

function emptyMeta(): D1Result['meta'] {
  return {
    duration: 0,
    size_after: 0,
    rows_read: 0,
    rows_written: 0,
    last_row_id: 0,
    changed_db: false,
    changes: 0,
  } as D1Result['meta']
}

function nowIso(): string {
  return new Date().toISOString()
}

class MemoryStatement {
  constructor(
    private readonly store: Store,
    private readonly sql: string,
    private readonly params: unknown[] = [],
  ) {}

  bind(...values: unknown[]): MemoryStatement {
    return new MemoryStatement(this.store, this.sql, values)
  }

  async first<T>(): Promise<T | null> {
    const rows = await this.all<T>()
    return rows.results[0] ?? null
  }

  async run(): Promise<D1Result> {
    await this.execute()
    return { success: true, results: [], meta: emptyMeta() }
  }

  async all<T>(): Promise<D1Result<T>> {
    const results = (await this.execute()) as T[]
    return { success: true, results, meta: emptyMeta() }
  }

  private async execute(): Promise<unknown[]> {
    const sql = this.sql.replace(/\s+/g, ' ').trim()
    const p = this.params

    if (sql.startsWith('INSERT INTO users')) {
      const [id, email, emailNormalized, passwordHash, passwordAlgo] = p as string[]
      if (this.store.users.some((u) => u.email_normalized === emailNormalized && !u.deleted_at)) {
        throw new Error('UNIQUE constraint failed: users.email_normalized')
      }
      this.store.users.push({
        id,
        email,
        email_normalized: emailNormalized,
        password_hash: passwordHash,
        password_algo: passwordAlgo,
        status: 'pending_verification',
        email_verified_at: null,
        deleted_at: null,
      })
      return []
    }

    if (sql.startsWith('INSERT INTO user_profiles')) {
      const [userId, handle, displayName] = p as string[]
      if (this.store.profiles.some((profile) => profile.handle === handle)) {
        throw new Error('UNIQUE constraint failed: user_profiles.handle')
      }
      this.store.profiles.push({
        user_id: userId,
        handle,
        display_name: displayName,
        bio: '',
        visibility: 'public',
      })
      return []
    }

    if (sql.startsWith('INSERT INTO user_roles')) {
      const [userId, role] = p.length === 2 ? (p as string[]) : [p[0] as string, 'member']
      // SQL uses literal 'member' in bind(userId) only — handle both shapes
      const resolvedRole = p.length === 1 ? 'member' : role
      this.store.roles.push({ user_id: userId as string, role: resolvedRole })
      return []
    }

    if (sql.startsWith('INSERT INTO sessions')) {
      const [id, userId, tokenHash, expiresAt, userAgent] = p as Array<string | null>
      this.store.sessions.push({
        id: id as string,
        user_id: userId as string,
        token_hash: tokenHash as string,
        expires_at: expiresAt as string,
        revoked_at: null,
        user_agent: userAgent ?? null,
        last_seen_at: nowIso(),
      })
      return []
    }

    if (sql.includes('FROM users WHERE email_normalized = ? AND deleted_at IS NULL')) {
      const email = p[0] as string
      return this.store.users.filter((u) => u.email_normalized === email && !u.deleted_at)
    }

    if (sql.includes('FROM users WHERE id = ? AND deleted_at IS NULL')) {
      const id = p[0] as string
      return this.store.users.filter((u) => u.id === id && !u.deleted_at)
    }

    if (sql.includes('FROM user_profiles WHERE handle = ?')) {
      const handle = p[0] as string
      return this.store.profiles.filter((profile) => profile.handle === handle)
    }

    if (sql.includes('FROM user_profiles WHERE user_id = ?')) {
      const userId = p[0] as string
      return this.store.profiles.filter((profile) => profile.user_id === userId)
    }

    if (sql.includes('FROM user_roles WHERE user_id = ?')) {
      const userId = p[0] as string
      return this.store.roles
        .filter((role) => role.user_id === userId)
        .sort((a, b) => a.role.localeCompare(b.role))
    }

    if (sql.includes('FROM sessions') && sql.includes('WHERE token_hash = ?')) {
      const tokenHash = p[0] as string
      return this.store.sessions.filter((session) => session.token_hash === tokenHash)
    }

    if (sql.startsWith('UPDATE sessions') && sql.includes('revoked_at')) {
      const id = p[0] as string
      const session = this.store.sessions.find((row) => row.id === id)
      if (session && !session.revoked_at) {
        session.revoked_at = nowIso()
      }
      return []
    }

    if (sql.startsWith('UPDATE sessions') && sql.includes('last_seen_at')) {
      const id = p[0] as string
      const session = this.store.sessions.find((row) => row.id === id)
      if (session) {
        session.last_seen_at = nowIso()
      }
      return []
    }

    throw new Error(`memoryD1: unsupported SQL: ${sql}`)
  }
}

export function createMemoryD1(): D1Database & { __store: Store } {
  const store: Store = { users: [], profiles: [], roles: [], sessions: [] }

  const db = {
    __store: store,
    prepare(sql: string) {
      return new MemoryStatement(store, sql) as unknown as D1PreparedStatement
    },
    async batch(statements: D1PreparedStatement[]) {
      for (const statement of statements) {
        await (statement as unknown as MemoryStatement).run()
      }
      return [] as D1Result[]
    },
    async exec() {
      return { count: 0, duration: 0 }
    },
    async dump() {
      return new ArrayBuffer(0)
    },
    withSession() {
      return db as unknown as D1DatabaseSession
    },
  }

  return db as unknown as D1Database & { __store: Store }
}
