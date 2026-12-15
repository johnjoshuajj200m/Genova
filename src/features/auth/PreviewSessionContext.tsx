import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import {
  clearPreviewSession,
  readPreviewSession,
  writePreviewSession,
  type PreviewProfile,
  type PreviewSession,
} from '@/lib/previewSession'

type PreviewSessionContextValue = {
  session: PreviewSession | null
  isPreview: boolean
  enterPreview: (profile: PreviewProfile) => void
  exitPreview: () => void
}

const PreviewSessionContext = createContext<PreviewSessionContextValue | null>(null)

export function PreviewSessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<PreviewSession | null>(() =>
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

export function usePreviewSession(): PreviewSessionContextValue {
  const ctx = useContext(PreviewSessionContext)
  if (!ctx) {
    throw new Error('usePreviewSession must be used within PreviewSessionProvider')
  }
  return ctx
}
