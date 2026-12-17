/** Worker bindings for Genova API. */
export type GenovaEnv = {
  /** D1 binding. Declared in workers/api/wrangler.jsonc; verified at runtime (may be absent). */
  DB: D1Database
  APP_ENV: 'development' | 'production' | string
  /** Live authentication switch. Only the exact string "true" enables auth routes. */
  AUTH_ENABLED?: string
  /** Comma-separated allowed browser origins for credentialed CORS. */
  CORS_ORIGINS?: string
  /** Session lifetime in seconds (default 7 days). */
  SESSION_TTL_SECONDS?: string
  /** Session cookie SameSite. Only the exact values None, Lax and Strict are accepted. */
  SESSION_COOKIE_SAMESITE?: string
  /** Development login limiter: 10 requests per CF-Connecting-IP per 60 seconds. */
  LOGIN_IP_LIMITER?: RateLimit
  /** Development registration limiter: 5 requests per CF-Connecting-IP per 60 seconds. */
  REGISTER_IP_LIMITER?: RateLimit
}
