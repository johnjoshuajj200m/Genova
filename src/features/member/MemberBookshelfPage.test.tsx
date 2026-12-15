import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'
import { routes } from '@/lib/routes'

describe('MemberBookshelfPage', () => {
  it('renders library sections with covers and progress', () => {
    renderWithRouter(<AppRouter />, { initialEntries: [routes.memberBookshelf] })

    expect(screen.getByRole('heading', { name: /^Bookshelf$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Currently reading/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Want to read/i })).toBeInTheDocument()
    expect(screen.getAllByRole('progressbar').length).toBeGreaterThan(0)
    expect(screen.getAllByAltText(/Sample cover for/i).length).toBeGreaterThan(3)
  })
})

describe('MemberReadPage', () => {
  it('opens a reading interface with chapter controls', () => {
    renderWithRouter(<AppRouter />, {
      initialEntries: [`${routes.memberRead}/sample-book-5`],
    })

    expect(screen.getByRole('heading', { name: /Harbour at Low Tide/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/^Chapter$/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Next chapter/i })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: /Typography size/i })).toBeInTheDocument()
  })
})
