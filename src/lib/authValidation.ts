export type FieldErrors = Record<string, string>

export function passwordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4
  label: string
} {
  let score = 0
  if (password.length >= 8) score += 1
  if (password.length >= 12) score += 1
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1
  const labels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'] as const
  return { score: score as 0 | 1 | 2 | 3 | 4, label: labels[score]! }
}

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return 'Email is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Enter a valid email address.'
  return undefined
}

export function validatePassword(password: string): string | undefined {
  if (!password) return 'Password is required.'
  if (password.length < 8) return 'Use at least 8 characters.'
  return undefined
}

export function validateHandle(handle: string): string | undefined {
  if (!handle.trim()) return 'Public handle is required.'
  if (!/^[a-zA-Z0-9_]{3,24}$/.test(handle.trim())) {
    return 'Handle must be 3–24 characters (letters, numbers, underscore).'
  }
  return undefined
}

export function validateDisplayName(name: string): string | undefined {
  if (!name.trim()) return 'Display name is required.'
  if (name.trim().length < 2) return 'Display name is too short.'
  return undefined
}

export function validateRegister(input: {
  email: string
  password: string
  confirmPassword: string
  handle: string
  displayName: string
  acceptTerms: boolean
}): FieldErrors {
  const errors: FieldErrors = {}
  const emailError = validateEmail(input.email)
  if (emailError) errors.email = emailError
  const passwordError = validatePassword(input.password)
  if (passwordError) errors.password = passwordError
  if (input.password !== input.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.'
  }
  const handleError = validateHandle(input.handle)
  if (handleError) errors.handle = handleError
  const nameError = validateDisplayName(input.displayName)
  if (nameError) errors.displayName = nameError
  if (!input.acceptTerms) {
    errors.acceptTerms = 'Accept the privacy policy to continue.'
  }
  return errors
}

export function validateLogin(input: { email: string; password: string }): FieldErrors {
  const errors: FieldErrors = {}
  const emailError = validateEmail(input.email)
  if (emailError) errors.email = emailError
  if (!input.password) errors.password = 'Password is required.'
  return errors
}
