import { useContext } from 'react'
import {
  PreviewSessionContext,
  type PreviewSessionContextValue,
} from '@/features/auth/previewSessionState'

export function usePreviewSession(): PreviewSessionContextValue {
  const ctx = useContext(PreviewSessionContext)
  if (!ctx) {
    throw new Error('usePreviewSession must be used within PreviewSessionProvider')
  }
  return ctx
}
