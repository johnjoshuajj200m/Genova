import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'

describe('MemberMessagesPage', () => {
  it('renders conversation list in messages preview', () => {
    renderWithRouter(<AppRouter />, { initialEntries: ['/app/messages'] })

    expect(screen.getByRole('heading', { name: /^Messages$/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Write a sample reply/i)).toBeInTheDocument()
  })
})
