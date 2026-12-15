import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'

describe('CreatorDashboardPage', () => {
  it('renders dashboard analytics preview and create book entry', () => {
    renderWithRouter(<AppRouter />, { initialEntries: ['/studio'] })

    expect(screen.getByRole('heading', { name: /Publish with intention/i })).toBeInTheDocument()
    expect(screen.getByText(/Illustrative analytics only/i)).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Create book' })[0]).toHaveAttribute(
      'href',
      '/studio/create',
    )
    expect(screen.getByText('Publishing tools')).toBeInTheDocument()
  })
})
