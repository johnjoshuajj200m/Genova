import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/features/auth/AuthLayout'
import { validateEmail } from '@/lib/authValidation'
import { routes } from '@/lib/routes'

export function RecoverPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const emailError = validateEmail(email)
    setError(emailError)
    if (emailError) return
    // Neutral confirmation — no account enumeration; no email is sent yet.
    setSent(true)
  }

  return (
    <AuthLayout
      title="Reset your password"
      description="When email recovery is connected, we will always show a neutral confirmation. No messages are sent in this preview."
      footer={
        <Link to={routes.login} className="text-terracotta">
          Back to login
        </Link>
      }
    >
      {sent ? (
        <p className="border-forest/15 bg-sand/40 rounded-md border p-4 text-sm leading-relaxed">
          If an account exists for that address, reset instructions will be sent when the auth
          server is activated. This preview did not send email.
        </p>
      ) : (
        <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
          <Input
            label="Account email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error ? (
            <p className="text-terracotta text-xs" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" size="lg" className="w-full">
            Send reset link (preview)
          </Button>
        </form>
      )}
    </AuthLayout>
  )
}
