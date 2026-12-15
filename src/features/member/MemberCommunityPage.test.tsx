import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'
import { routes } from '@/lib/routes'

describe('MemberCommunityPage', () => {
  it('renders a social feed distinct from Following', async () => {
    const user = userEvent.setup()
    renderWithRouter(<AppRouter />, { initialEntries: [routes.memberCommunity] })

    expect(screen.getByRole('heading', { name: /^Community$/i })).toBeInTheDocument()
    expect(screen.getByText(/separate from Following/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Create post/i })).toBeInTheDocument()
    expect(screen.getByText(/Chapter 4 of Letters from the Orange Grove/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Create post/i }))
    expect(
      screen.getByLabelText(/Share a thought, discussion or recommendation/i),
    ).toBeInTheDocument()
  })
})

describe('MemberFollowingPage', () => {
  it('shows personalized following activity, not the community composer', () => {
    renderWithRouter(<AppRouter />, { initialEntries: [routes.memberFollowing] })

    expect(screen.getByRole('heading', { name: /^Following$/i })).toBeInTheDocument()
    expect(screen.getByText(/not the general Community feed/i)).toBeInTheDocument()
    expect(screen.getByText(/New chapter from an author you follow/i)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Create post/i })).not.toBeInTheDocument()
  })
})
