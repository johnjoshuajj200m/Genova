import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'

describe('MemberHomePage', () => {
  it('shows member home feed and preview banner', () => {
    renderWithRouter(<AppRouter />, { initialEntries: ['/app'] })

    expect(
      screen.getByText(/Illustrative preview session — authentication server not connected/i),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^Home$/i })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Member' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Mobile member' })).toBeInTheDocument()
  })
})
