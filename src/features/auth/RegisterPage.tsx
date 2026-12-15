import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/features/auth/AuthLayout'
import { GoogleAuthButton } from '@/features/auth/components/GoogleAuthButton'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { PasswordStrength } from '@/features/auth/components/PasswordStrength'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { validateRegister, type FieldErrors } from '@/lib/authValidation'
import { routes } from '@/lib/routes'

export function RegisterPage() {
  const navigate = useNavigate()
  const { enterPreview } = usePreviewSession()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [handle, setHandle] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next = validateRegister({
      email,
      password,
      confirmPassword,
      handle,
      displayName,
      acceptTerms,
    })
    setErrors(next)
    if (Object.keys(next).length > 0) return
    enterPreview({
      email: email.trim(),
      handle: handle.trim(),
      displayName: displayName.trim(),
    })
    navigate(routes.onboarding)
  }

  return (
    <AuthLayout
      title="Join Genova"
      description="Create a private account and a public literary identity. This preview validates your form locally — it does not create a real account yet."
      footer={
        <p className="text-charcoal/75">
          Already writing with us?{' '}
          <Link to={routes.login} className="text-terracotta font-medium">
            Log in
          </Link>
        </p>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Input
          label="Email"
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          hint={errors.email}
        />
        {errors.email ? (
          <p className="text-terracotta -mt-2 text-xs" role="alert">
            {errors.email}
          </p>
        ) : null}
        <PasswordField
          id="register-password"
          label="Password"
          name="password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          error={errors.password}
        />
        <PasswordStrength password={password} />
        <PasswordField
          id="register-confirm"
          label="Confirm password"
          name="confirmPassword"
          value={confirmPassword}
          onChange={setConfirmPassword}
          autoComplete="new-password"
          error={errors.confirmPassword}
        />
        <Input
          label="Public handle"
          name="handle"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
          hint={errors.handle ?? 'Pseudonymous identity shown on your profile.'}
        />
        <Input
          label="Display name"
          name="displayName"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          hint={errors.displayName}
        />
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            className="mt-1"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
          />
          <span className="text-charcoal/85 leading-relaxed">
            I agree to Genova’s community expectations and have read the{' '}
            <Link to={routes.privacy} className="text-terracotta">
              Privacy
            </Link>{' '}
            principles.
          </span>
        </label>
        {errors.acceptTerms ? (
          <p className="text-terracotta text-xs" role="alert">
            {errors.acceptTerms}
          </p>
        ) : null}
        <Button type="submit" size="lg" className="w-full">
          Create account (preview)
        </Button>
      </form>
      <div className="my-6 flex items-center gap-3">
        <div className="bg-sand h-px flex-1" />
        <span className="text-charcoal/50 text-xs uppercase">or</span>
        <div className="bg-sand h-px flex-1" />
      </div>
      <GoogleAuthButton />
    </AuthLayout>
  )
}
