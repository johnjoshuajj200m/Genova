/** Worker bindings for Genova API. */
export type GenovaEnv = {
  DB: D1Database
  APP_ENV: 'development' | 'production' | string
  /** Comma-separated allowed browser origins for credentialed CORS. */
  CORS_ORIGINS?: string
  /** Session lifetime in seconds (default 7 days). */
  SESSION_TTL_SECONDS?: string
}
