import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'
import { routes } from '@/lib/routes'

describe('MemberShell navigation', () => {
  it('exposes Community and Settings in the member sidebar', () => {
    renderWithRouter(<AppRouter />, { initialEntries: [routes.memberHome] })

    const nav = screen.getByRole('navigation', { name: 'Member' })
    expect(nav).toHaveTextContent('Community')
    expect(nav).toHaveTextContent('Following')
    expect(nav).toHaveTextContent('Settings')
    expect(nav.querySelector(`a[href="${routes.memberCommunity}"]`)).not.toBeNull()
  })

  it('uses Home, Discover, Community, Bookshelf, Profile on mobile nav', () => {
    renderWithRouter(<AppRouter />, { initialEntries: [routes.memberHome] })

    const mobile = screen.getByRole('navigation', { name: 'Mobile member' })
    expect(mobile).toHaveTextContent('Home')
    expect(mobile).toHaveTextContent('Discover')
    expect(mobile).toHaveTextContent('Community')
    expect(mobile).toHaveTextContent('Bookshelf')
    expect(mobile).toHaveTextContent('Profile')
    expect(mobile).not.toHaveTextContent('Messages')
  })

  it('opens the Community destination with a clear heading', () => {
    renderWithRouter(<AppRouter />, { initialEntries: [routes.memberCommunity] })

    expect(screen.getByRole('heading', { name: /^Community$/i })).toBeInTheDocument()
    expect(screen.getByText(/separate from Following/i)).toBeInTheDocument()
  })
})
