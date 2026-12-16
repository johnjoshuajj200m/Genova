import { render, type RenderOptions } from '@testing-library/react'
import type { ReactElement, ReactNode } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { PreviewSessionProvider } from '@/features/auth/PreviewSessionProvider'
import {
  clearPreviewPending,
  clearPreviewSession,
  writePreviewSession,
  type PreviewProfile,
} from '@/lib/previewSession'

type Options = Omit<RenderOptions, 'wrapper'> & {
  initialEntries?: string[]
  /** Pass null to start without a preview session (e.g. auth flows). */
  previewProfile?: PreviewProfile | null
}

const defaultPreview: PreviewProfile = {
  email: 'preview@genova.example',
  handle: 'preview_reader',
  displayName: 'Preview Reader',
}

export function renderWithRouter(ui: ReactElement, options: Options = {}) {
  const { initialEntries = ['/'], previewProfile = defaultPreview, ...renderOptions } = options

  clearPreviewPending()
  if (previewProfile) {
    writePreviewSession(previewProfile)
  } else {
    clearPreviewSession()
  }

  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <MemoryRouter initialEntries={initialEntries}>
        <PreviewSessionProvider>{children}</PreviewSessionProvider>
      </MemoryRouter>
    )
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}
