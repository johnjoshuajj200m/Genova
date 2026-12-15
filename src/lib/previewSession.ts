/** Illustrative preview session — not a real authenticated account. */
export const PREVIEW_SESSION_KEY = 'genova.previewSession'
export const PREVIEW_REMEMBER_KEY = 'genova.previewRemember'
export const PREVIEW_PENDING_KEY = 'genova.previewPending'

export type PreviewProfile = {
  email: string
  handle: string
  displayName: string
}

export type PreviewPending = PreviewProfile & {
  next: 'onboarding' | 'app'
  source: 'signup' | 'login'
}

export type PreviewSession = {
  kind: 'illustrative-preview'
  profile: PreviewProfile
  startedAt: string
}

export function readPreviewSession(): PreviewSession | null {
  try {
    const raw = sessionStorage.getItem(PREVIEW_SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as PreviewSession
    if (parsed?.kind !== 'illustrative-preview') return null
    return parsed
  } catch {
    return null
  }
}

export function writePreviewSession(profile: PreviewProfile): PreviewSession {
  const session: PreviewSession = {
    kind: 'illustrative-preview',
    profile,
    startedAt: new Date().toISOString(),
  }
  sessionStorage.setItem(PREVIEW_SESSION_KEY, JSON.stringify(session))
  return session
}

export function clearPreviewSession(): void {
  sessionStorage.removeItem(PREVIEW_SESSION_KEY)
}

export function writePreviewPending(pending: PreviewPending): void {
  sessionStorage.setItem(PREVIEW_PENDING_KEY, JSON.stringify(pending))
}

export function readPreviewPending(): PreviewPending | null {
  try {
    const raw = sessionStorage.getItem(PREVIEW_PENDING_KEY)
    if (!raw) return null
    return JSON.parse(raw) as PreviewPending
  } catch {
    return null
  }
}

export function clearPreviewPending(): void {
  sessionStorage.removeItem(PREVIEW_PENDING_KEY)
}

export const PREVIEW_BANNER_TEXT =
  'Illustrative preview session — authentication server not connected. This is not a real account.'
