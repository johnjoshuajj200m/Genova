import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { renderWithRouter } from '@/test/renderWithRouter'
import { Button, ButtonLink } from './Button'

describe('Button', () => {
  it('renders children and handles clicks', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    renderWithRouter(<Button onClick={onClick}>Continue</Button>)

    await user.click(screen.getByRole('button', { name: 'Continue' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders a router link variant', () => {
    renderWithRouter(<ButtonLink to="/explore">Explore Stories</ButtonLink>)
    expect(screen.getByRole('link', { name: 'Explore Stories' })).toHaveAttribute(
      'href',
      '/explore',
    )
  })
})
