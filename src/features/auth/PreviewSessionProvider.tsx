import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { PreviewSessionContext } from '@/features/auth/previewSessionState'
import {
  clearPreviewSession,
  readPreviewSession,
  writePreviewSession,
  type PreviewProfile,
} from '@/lib/previewSession'

export function PreviewSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState(() =>
    typeof window === 'undefined' ? null : readPreviewSession(),
  )

  const enterPreview = useCallback((profile: PreviewProfile) => {
    setSession(writePreviewSession(profile))
  }, [])

  const exitPreview = useCallback(() => {
    clearPreviewSession()
    setSession(null)
  }, [])

  const value = useMemo(
    () => ({
      session,
      isPreview: Boolean(session),
      enterPreview,
      exitPreview,
    }),
    [session, enterPreview, exitPreview],
  )

  return <PreviewSessionContext.Provider value={value}>{children}</PreviewSessionContext.Provider>
}
