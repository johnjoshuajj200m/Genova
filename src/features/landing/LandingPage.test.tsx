import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithRouter } from '@/test/renderWithRouter'
import { AppRouter } from '@/app/router'

describe('LandingPage', () => {
  it('renders logo, hero and primary CTAs', () => {
    renderWithRouter(<AppRouter />, { initialEntries: ['/'] })

    expect(
      screen.getAllByRole('img', { name: /Genova — African Queer Stories & Community logo/i })
        .length,
    ).toBeGreaterThanOrEqual(1)
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /A home for African queer stories/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Explore Stories' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Start Writing' })).toBeInTheDocument()
    expect(screen.getAllByText(/Illustrative sample content/i).length).toBeGreaterThan(0)
  })
})
