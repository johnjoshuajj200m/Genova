import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { routes } from '@/lib/routes'
import { WireframeNotice } from '@/features/wireframes/WireframeNotice'

function AuthShell({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <div className="bg-ivory min-h-screen">
      <header className="border-sand border-b">
        <div className="mx-auto flex max-w-lg items-center justify-between px-6 py-4">
          <Logo variant="mark" />
          <ButtonLink to={routes.wireframes} variant="ghost" size="md">
            All wireframes
          </ButtonLink>
        </div>
      </header>
      <main className="mx-auto max-w-lg px-6 py-10">
        <WireframeNotice />
        <h1 className="mt-6 text-3xl">{title}</h1>
        <p className="text-charcoal/80 mt-2 text-sm leading-relaxed">{description}</p>
        <Card className="mt-8">{children}</Card>
      </main>
    </div>
  )
}

export function WireframeRegisterPage() {
  return (
    <AuthShell
      title="Create your Genova account"
      description="Register with a private email. Your public name can stay pseudonymous."
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <Input label="Email" type="email" name="email" autoComplete="email" />
        <Input
          label="Password"
          type="password"
          name="password"
          autoComplete="new-password"
          hint="Stored only on the server when auth is implemented."
        />
        <Input
          label="Public handle"
          name="handle"
          hint="Pseudonymous identity shown on your profile."
        />
        <Button type="submit" disabled>
          Create account (not connected)
        </Button>
      </form>
      <p className="text-charcoal/70 mt-4 text-sm">
        Already a member?{' '}
        <Link to={routes.wireframeLogin} className="text-terracotta">
          Log in wireframe
        </Link>
      </p>
    </AuthShell>
  )
}

export function WireframeLoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Log in to your literary home. Sessions will be server-issued — not browser theatre."
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <Input label="Email" type="email" name="email" autoComplete="email" />
        <Input label="Password" type="password" name="password" autoComplete="current-password" />
        <Button type="submit" disabled>
          Log in (not connected)
        </Button>
      </form>
      <p className="text-charcoal/70 mt-4 text-sm">
        <Link to={routes.wireframePasswordRecovery} className="text-terracotta">
          Password recovery
        </Link>
        {' · '}
        <Link to={routes.wireframeRegister} className="text-terracotta">
          Register
        </Link>
      </p>
    </AuthShell>
  )
}

export function WireframePasswordRecoveryPage() {
  return (
    <AuthShell
      title="Reset your password"
      description="We will always show a neutral confirmation to avoid account enumeration."
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <Input label="Account email" type="email" name="email" />
        <Button type="submit" disabled>
          Send reset link (not connected)
        </Button>
      </form>
    </AuthShell>
  )
}

export function WireframeEmailVerificationPage() {
  return (
    <AuthShell
      title="Verify your email"
      description="Full posting, messaging and publishing unlock after verification."
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <Input label="Verification code" name="code" hint="From your inbox when auth ships." />
        <Button type="submit" disabled>
          Verify (not connected)
        </Button>
      </form>
      <ButtonLink to={routes.wireframeOnboarding} variant="secondary" className="mt-4 w-full">
        Preview onboarding layout
      </ButtonLink>
    </AuthShell>
  )
}

export function WireframeAccountRecoveryPage() {
  return (
    <AuthShell
      title="Account recovery"
      description="High-friction path when email access is lost. Audited; never public."
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <Input label="Public handle" name="handle" />
        <Input label="Recovery details" name="details" hint="Process to be finalized in an ADR." />
        <Button type="submit" disabled>
          Start recovery (not connected)
        </Button>
      </form>
    </AuthShell>
  )
}

export function WireframeOnboardingPage() {
  return (
    <AuthShell
      title="Set your public presence"
      description="Choose how you appear in the literary community. Private email stays private."
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <Input label="Display name" name="displayName" />
        <Input label="Short bio" name="bio" />
        <fieldset className="border-forest/15 rounded-md border p-3">
          <legend className="text-sm font-medium">Profile visibility</legend>
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input type="radio" name="visibility" defaultChecked disabled /> Public
          </label>
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input type="radio" name="visibility" disabled /> Private
          </label>
        </fieldset>
        <Button type="submit" disabled>
          Finish onboarding (not connected)
        </Button>
      </form>
      <ButtonLink to={routes.wireframeDashboard} variant="secondary" className="mt-4 w-full">
        Preview desktop dashboard
      </ButtonLink>
    </AuthShell>
  )
}
