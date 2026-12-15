/** Worker bindings for Genova API (Phase 1 — D1 only). */
export type GenovaEnv = {
  DB: D1Database
  APP_ENV: 'development' | 'production' | string
}
