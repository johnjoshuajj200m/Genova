import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/features/auth/AuthLayout'
import { GoogleAuthButton } from '@/features/auth/components/GoogleAuthButton'
import { PasswordField } from '@/features/auth/components/PasswordField'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { validateLogin, type FieldErrors } from '@/lib/authValidation'
import { PREVIEW_REMEMBER_KEY } from '@/lib/previewSession'
import { routes } from '@/lib/routes'

export function LoginPage() {
  const navigate = useNavigate()
  const { enterPreview } = usePreviewSession()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next = validateLogin({ email, password })
    setErrors(next)
    if (Object.keys(next).length > 0) return
    if (remember) {
      localStorage.setItem(PREVIEW_REMEMBER_KEY, email.trim())
    } else {
      localStorage.removeItem(PREVIEW_REMEMBER_KEY)
    }
    const handle = email.split('@')[0] || 'reader'
    enterPreview({
      email: email.trim(),
      handle,
      displayName: handle,
    })
    navigate(routes.memberHome)
  }

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to your literary home. Until the auth server is live, this opens an illustrative preview session only."
      footer={
        <p className="text-charcoal/75">
          New to Genova?{' '}
          <Link to={routes.signup} className="text-terracotta font-medium">
            Create an account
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
        />
        {errors.email ? (
          <p className="text-terracotta -mt-2 text-xs" role="alert">
            {errors.email}
          </p>
        ) : null}
        <PasswordField
          id="login-password"
          label="Password"
          name="password"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
        <div className="flex items-center justify-between gap-3 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span className="text-charcoal/80">Remember me (preview only)</span>
          </label>
          <Link to={routes.recover} className="text-terracotta">
            Forgot password
          </Link>
        </div>
        <p className="text-charcoal/60 text-xs">
          “Remember me” stores your email locally for this preview. It is not a server session.
        </p>
        <Button type="submit" size="lg" className="w-full">
          Sign in (preview)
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
