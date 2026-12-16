export type FieldErrors = Record<string, string>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const HANDLE_RE = /^[a-z][a-z0-9_]{2,29}$/

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function normalizeHandle(handle: string): string {
  return handle.trim().toLowerCase()
}

export function validateEmail(email: string): string | null {
  const normalized = normalizeEmail(email)
  if (!normalized) {
    return 'Email is required.'
  }
  if (normalized.length > 254 || !EMAIL_RE.test(normalized)) {
    return 'Enter a valid email address.'
  }
  return null
}

export function validateHandle(handle: string): string | null {
  const normalized = normalizeHandle(handle)
  if (!normalized) {
    return 'Handle is required.'
  }
  if (!HANDLE_RE.test(normalized)) {
    return 'Handle must be 3–30 characters: start with a letter, then letters, numbers, or underscores.'
  }
  return null
}

export function validateDisplayName(displayName: string): string | null {
  const value = displayName.trim()
  if (!value) {
    return 'Display name is required.'
  }
  if (value.length > 80) {
    return 'Display name must be 80 characters or fewer.'
  }
  return null
}

export function validatePassword(password: string): string | null {
  if (!password) {
    return 'Password is required.'
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters.'
  }
  if (password.length > 128) {
    return 'Password must be 128 characters or fewer.'
  }
  return null
}

export function validateRegistrationInput(input: {
  email: string
  password: string
  handle: string
  displayName: string
}): FieldErrors {
  const errors: FieldErrors = {}
  const emailError = validateEmail(input.email)
  const passwordError = validatePassword(input.password)
  const handleError = validateHandle(input.handle)
  const displayError = validateDisplayName(input.displayName)
  if (emailError) errors.email = emailError
  if (passwordError) errors.password = passwordError
  if (handleError) errors.handle = handleError
  if (displayError) errors.displayName = displayError
  return errors
}
