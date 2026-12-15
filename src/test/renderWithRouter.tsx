import { render, type RenderOptions } from '@testing-library/react'
import type { ReactElement, ReactNode } from 'react'
import { MemoryRouter } from 'react-router-dom'

type Options = Omit<RenderOptions, 'wrapper'> & {
  initialEntries?: string[]
}

export function renderWithRouter(ui: ReactElement, options: Options = {}) {
  const { initialEntries = ['/'], ...renderOptions } = options

  function Wrapper({ children }: { children: ReactNode }) {
    return <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}
