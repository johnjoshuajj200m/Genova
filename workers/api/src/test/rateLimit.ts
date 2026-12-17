/// <reference types="@cloudflare/workers-types" />

/** Documentation TEST-NET address used only as a stand-in client IP in tests. */
export const TEST_CLIENT_IP = '203.0.113.50'

/** In-memory RateLimit stand-in. Counts by key and ignores the 60-second window. */
export function createMemoryRateLimit(limit: number): RateLimit {
  const counts = new Map<string, number>()
  return {
    async limit({ key }) {
      const next = (counts.get(key) ?? 0) + 1
      counts.set(key, next)
      return { success: next <= limit }
    },
  }
}

export function rateLimitBindings(): {
  LOGIN_IP_LIMITER: RateLimit
  REGISTER_IP_LIMITER: RateLimit
} {
  return {
    LOGIN_IP_LIMITER: createMemoryRateLimit(10),
    REGISTER_IP_LIMITER: createMemoryRateLimit(5),
  }
}
