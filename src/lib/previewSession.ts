/** Illustrative preview session — not a real authenticated account. */
export const PREVIEW_SESSION_KEY = 'genova.previewSession'
export const PREVIEW_REMEMBER_KEY = 'genova.previewRemember'

export type PreviewProfile = {
  email: string
  handle: string
  displayName: string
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

export const PREVIEW_BANNER_TEXT =
  'Illustrative preview session — authentication server not connected. This is not a real account.'
