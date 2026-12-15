import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { MemberSearchResults } from '@/features/member/MemberSearchResults'

describe('MemberSearchResults', () => {
  it('lists books, authors, genres and discussions for a query', () => {
    render(
      <MemoryRouter>
        <MemberSearchResults query="harbour" />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /^Books$/i })).toBeInTheDocument()
    expect(screen.getByText(/Harbour at Low Tide/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^Discussions$/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Open Discover/i })).toBeInTheDocument()
  })
})
