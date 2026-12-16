import { describe, expect, it } from 'vitest'
import { validateHandle, validateRegistrationInput } from './validation'

describe('identity validation', () => {
  it('accepts a valid registration payload', () => {
    const errors = validateRegistrationInput({
      email: 'Reader@Example.com',
      password: 'long-enough',
      handle: 'reader_one',
      displayName: 'Reader One',
    })
    expect(errors).toEqual({})
  })

  it('rejects weak handles and short passwords', () => {
    expect(validateHandle('ab')).toMatch(/3–30/)
    const errors = validateRegistrationInput({
      email: 'bad',
      password: 'short',
      handle: '1bad',
      displayName: '',
    })
    expect(errors.email).toBeTruthy()
    expect(errors.password).toBeTruthy()
    expect(errors.handle).toBeTruthy()
    expect(errors.displayName).toBeTruthy()
  })
})
