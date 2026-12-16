/// <reference types="@cloudflare/workers-types" />
import { describe, expect, it } from 'vitest'
import worker from './index'
import type { GenovaEnv } from './env'

function mockEnv(appEnv: string = 'development'): GenovaEnv {
  return {
    APP_ENV: appEnv,
    DB: {} as D1Database,
  }
}

describe('genova-api health Worker', () => {
  it('returns ok on GET /health', async () => {
    const response = await worker.fetch(
      new Request('https://api.example/health'),
      mockEnv('development'),
    )
    expect(response.status).toBe(200)
    const body = (await response.json()) as { status: string; auth: string }
    expect(body.status).toBe('ok')
    expect(body.auth).toBe('identity_local')
  })

  it('returns 404 for unknown routes', async () => {
    const response = await worker.fetch(new Request('https://api.example/auth/login'), mockEnv())
    expect(response.status).toBe(404)
  })
})
