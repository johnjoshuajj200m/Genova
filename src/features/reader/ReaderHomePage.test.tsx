import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'

describe('Member experience at /app', () => {
  it('replaces the old reader shell with the member home feed', () => {
    renderWithRouter(<AppRouter />, { initialEntries: ['/app'] })

    expect(screen.getByRole('heading', { name: /^Home$/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Creator Studio' })).toBeInTheDocument()
  })
})
