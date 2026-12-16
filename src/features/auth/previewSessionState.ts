import { createContext } from 'react'
import type { PreviewProfile, PreviewSession } from '@/lib/previewSession'

export type PreviewSessionContextValue = {
  session: PreviewSession | null
  isPreview: boolean
  enterPreview: (profile: PreviewProfile) => void
  exitPreview: () => void
}

export const PreviewSessionContext = createContext<PreviewSessionContextValue | null>(null)
