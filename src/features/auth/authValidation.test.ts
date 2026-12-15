import { describe, expect, it } from 'vitest'
import { passwordStrength, validateLogin, validateRegister } from '@/lib/authValidation'

describe('authValidation', () => {
  it('scores password strength', () => {
    expect(passwordStrength('short').score).toBeLessThan(3)
    expect(passwordStrength('LongerPass1!').score).toBeGreaterThanOrEqual(3)
  })

  it('validates registration fields', () => {
    const errors = validateRegister({
      email: 'bad',
      password: 'short',
      confirmPassword: 'other',
      handle: 'ab',
      displayName: '',
      acceptTerms: false,
    })
    expect(errors.email).toBeTruthy()
    expect(errors.password).toBeTruthy()
    expect(errors.confirmPassword).toBeTruthy()
    expect(errors.handle).toBeTruthy()
    expect(errors.displayName).toBeTruthy()
    expect(errors.acceptTerms).toBeTruthy()
  })

  it('accepts a valid registration payload', () => {
    const errors = validateRegister({
      email: 'reader@example.com',
      password: 'SecurePass1',
      confirmPassword: 'SecurePass1',
      handle: 'reader_one',
      displayName: 'Reader One',
      acceptTerms: true,
    })
    expect(errors).toEqual({})
  })

  it('validates login', () => {
    expect(validateLogin({ email: '', password: '' }).email).toBeTruthy()
    expect(validateLogin({ email: 'a@b.co', password: 'x' })).toEqual({})
  })
})
