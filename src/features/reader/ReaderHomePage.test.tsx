import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'

describe('ReaderHomePage', () => {
  it('shows reader navigation with coming soon items', () => {
    renderWithRouter(<AppRouter />, { initialEntries: ['/app'] })

    expect(
      screen.getByRole('heading', { name: /Your shelf, carefully arranged/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Reader sections' })).toBeInTheDocument()
    expect(screen.getAllByText('Coming soon').length).toBeGreaterThanOrEqual(2)
    expect(screen.getByRole('heading', { name: /Recommended sample titles/i })).toBeInTheDocument()
  })
})
