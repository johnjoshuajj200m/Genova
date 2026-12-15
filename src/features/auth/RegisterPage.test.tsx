import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AppRouter } from '@/app/router'
import { renderWithRouter } from '@/test/renderWithRouter'
import { PREVIEW_BANNER_TEXT } from '@/lib/previewSession'
import { routes } from '@/lib/routes'

describe('Register preview transition', () => {
  it('validates Create account and opens the explicit preview acknowledgement', async () => {
    const user = userEvent.setup()
    renderWithRouter(<AppRouter />, {
      initialEntries: [routes.signup],
      previewProfile: null,
    })

    expect(screen.getByRole('button', { name: /Create account \(preview\)/i })).toBeEnabled()

    await user.type(screen.getByRole('textbox', { name: /^Email$/i }), 'reader@example.com')
    await user.type(screen.getByLabelText(/^Password$/i), 'SecurePass1')
    await user.type(screen.getByLabelText(/^Confirm password$/i), 'SecurePass1')
    await user.type(screen.getByRole('textbox', { name: /Public handle/i }), 'reader_one')
    await user.type(screen.getByRole('textbox', { name: /^Display name$/i }), 'Reader One')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: /Create account \(preview\)/i }))

    expect(screen.getByRole('heading', { name: /Start illustrative preview/i })).toBeInTheDocument()
    expect(screen.getByText(/No account was created/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Enter illustrative preview session/i }))

    expect(screen.getByRole('heading', { name: /Set your public presence/i })).toBeInTheDocument()
    expect(screen.getByText(PREVIEW_BANNER_TEXT)).toBeInTheDocument()
  })
})
