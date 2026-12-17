import type { GenovaEnv } from '../env'
import {
  buildClearedSessionCookie,
  buildSessionCookie,
  parseSessionSameSite,
  readSessionToken,
  type SessionSameSite,
} from '../http/cookies'
import { json, readJsonBody } from '../http/json'
import { authenticateUser } from './login'
import { loadMe } from './me'
import { registerUser } from './register'
import {
  DEFAULT_SESSION_TTL_SECONDS,
  createSessionRecord,
  findValidSession,
  revokeSession,
  touchSession,
} from './sessions'

function sessionTtl(env: { SESSION_TTL_SECONDS?: string }): number {
  const parsed = Number.parseInt(env.SESSION_TTL_SECONDS ?? '', 10)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_SESSION_TTL_SECONDS
}

/** Fail closed when SameSite is missing or not one of the three allowed values. */
function sessionSameSite(env: GenovaEnv): SessionSameSite | null {
  return parseSessionSameSite(env.SESSION_COOKIE_SAMESITE)
}

function invalidCookieConfig(): Response {
  return json({ error: 'internal_server_error' }, { status: 500 })
}

export async function handleRegister(request: Request, env: GenovaEnv): Promise<Response> {
  const body = await readJsonBody<{
    email?: string
    password?: string
    handle?: string
    displayName?: string
  }>(request)
  if (!body) {
    return json({ error: 'invalid_json' }, { status: 400 })
  }

  const sameSite = sessionSameSite(env)
  if (!sameSite) return invalidCookieConfig()

  const result = await registerUser(env.DB, {
    email: body.email ?? '',
    password: body.password ?? '',
    handle: body.handle ?? '',
    displayName: body.displayName ?? '',
  })

  if (!result.ok) {
    return json({ error: result.error, fields: result.fields }, { status: result.status })
  }

  const session = await createSessionRecord(env.DB, result.userId, sessionTtl(env), {
    userAgent: request.headers.get('user-agent'),
  })

  return json(
    {
      user: {
        id: result.userId,
        handle: result.handle,
        roles: result.roles,
      },
    },
    {
      status: 201,
      headers: {
        'Set-Cookie': buildSessionCookie(session.token, {
          maxAgeSeconds: sessionTtl(env),
          sameSite,
        }),
      },
    },
  )
}

export async function handleLogin(request: Request, env: GenovaEnv): Promise<Response> {
  const body = await readJsonBody<{ email?: string; password?: string }>(request)
  if (!body) {
    return json({ error: 'invalid_json' }, { status: 400 })
  }

  const sameSite = sessionSameSite(env)
  if (!sameSite) return invalidCookieConfig()

  const result = await authenticateUser(env.DB, {
    email: body.email ?? '',
    password: body.password ?? '',
  })

  if (!result.ok) {
    return json({ error: result.error }, { status: result.status })
  }

  const session = await createSessionRecord(env.DB, result.user.id, sessionTtl(env), {
    userAgent: request.headers.get('user-agent'),
  })

  return json(
    { ok: true },
    {
      headers: {
        'Set-Cookie': buildSessionCookie(session.token, {
          maxAgeSeconds: sessionTtl(env),
          sameSite,
        }),
      },
    },
  )
}

export async function handleLogout(request: Request, env: GenovaEnv): Promise<Response> {
  const sameSite = sessionSameSite(env)
  if (!sameSite) return invalidCookieConfig()

  const token = readSessionToken(request.headers.get('Cookie'))
  if (token) {
    const session = await findValidSession(env.DB, token)
    if (session) {
      await revokeSession(env.DB, session.id)
    }
  }

  return json(
    { ok: true },
    {
      headers: {
        'Set-Cookie': buildClearedSessionCookie(sameSite),
      },
    },
  )
}

export async function handleMe(request: Request, env: GenovaEnv): Promise<Response> {
  const sameSite = sessionSameSite(env)
  if (!sameSite) return invalidCookieConfig()

  const token = readSessionToken(request.headers.get('Cookie'))
  if (!token) {
    return json({ error: 'unauthorized' }, { status: 401 })
  }

  const session = await findValidSession(env.DB, token)
  if (!session) {
    return json(
      { error: 'unauthorized' },
      {
        status: 401,
        headers: { 'Set-Cookie': buildClearedSessionCookie(sameSite) },
      },
    )
  }

  const me = await loadMe(env.DB, session.user_id)
  if (!me) {
    return json({ error: 'unauthorized' }, { status: 401 })
  }

  // Roles always from DB — ignore any client-supplied role headers/body.
  await touchSession(env.DB, session.id)

  return json({ user: me })
}
