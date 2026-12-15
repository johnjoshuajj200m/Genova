import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/features/auth/AuthLayout'
import { routes } from '@/lib/routes'

export function VerifyEmailPage() {
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [error, setError] = useState<string>()

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!code.trim()) {
      setError('Enter the verification code from your email when auth ships.')
      return
    }
    setError(undefined)
    navigate(routes.onboarding)
  }

  return (
    <AuthLayout
      title="Verify your email"
      description="Full posting and messaging will unlock after verification on the live API. This screen previews the flow only."
      footer={
        <Link to={routes.memberHome} className="text-terracotta">
          Skip to member preview
        </Link>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
        <Input
          label="Verification code"
          name="code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          hint="No email is sent in this preview."
        />
        {error ? (
          <p className="text-terracotta text-xs" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" className="w-full">
          Continue (preview)
        </Button>
      </form>
    </AuthLayout>
  )
}
