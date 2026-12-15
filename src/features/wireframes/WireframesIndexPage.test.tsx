import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'

describe('WireframesIndexPage', () => {
  it('lists architecture wireframes without claiming live auth', () => {
    renderWithRouter(<AppRouter />, { initialEntries: ['/wireframes'] })

    expect(
      screen.getByRole('heading', { name: /Authenticated product wireframes/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Registration/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Desktop dashboard/i })).toBeInTheDocument()
    expect(screen.getAllByText(/Architecture wireframe/i).length).toBeGreaterThan(0)
  })
})
