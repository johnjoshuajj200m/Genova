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
}
