import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, ButtonLink } from '@/components/ui/Button'
import { AuthLayout } from '@/features/auth/AuthLayout'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { clearPreviewPending, readPreviewPending, type PreviewPending } from '@/lib/previewSession'
import { routes } from '@/lib/routes'

/**
 * Explicit honesty gate after form validation.
 * Does not create a real account — starts a labelled illustrative preview session.
 */
export function PreviewAckPage() {
  const navigate = useNavigate()
  const { enterPreview } = usePreviewSession()
  const [pending] = useState<PreviewPending | null>(() =>
    typeof window === 'undefined' ? null : readPreviewPending(),
  )

  if (!pending) {
    return (
      <AuthLayout
        title="No preview ready"
        description="Validate Sign up or Log in first. Genova will not invent a session without your form details."
        footer={
          <p className="text-charcoal/75">
            <Link to={routes.signup} className="text-terracotta">
              Create account (preview)
            </Link>
            {' · '}
            <Link to={routes.login} className="text-terracotta">
              Log in (preview)
            </Link>
          </p>
        }
      >
        <ButtonLink to={routes.signup} size="lg" className="w-full">
          Go to sign up
        </ButtonLink>
      </AuthLayout>
    )
  }

  function startPreview() {
    if (!pending) return
    enterPreview({
      email: pending.email,
      handle: pending.handle,
      displayName: pending.displayName,
    })
    clearPreviewPending()
    navigate(pending.next === 'onboarding' ? routes.onboarding : routes.memberHome)
  }

  return (
    <AuthLayout
      title="Start illustrative preview"
      description="Your form validated in the browser. No account was created. Continue only if you want a labelled preview session for reviewing the member experience."
      footer={
        <p className="text-charcoal/75">
          Need the real auth checklist?{' '}
          <Link to={routes.authSetup} className="text-terracotta">
            Auth setup
          </Link>
        </p>
      }
    >
      <div className="border-forest/15 bg-sand/40 rounded-md border p-4 text-sm">
        <p className="text-charcoal/60 text-xs uppercase">Pending preview profile</p>
        <p className="text-forest mt-2 font-medium">{pending.displayName}</p>
        <p className="text-charcoal/70 text-xs">@{pending.handle}</p>
        <p className="text-charcoal/70 mt-1 text-xs">{pending.email}</p>
        <p className="text-terracotta mt-3 text-xs leading-relaxed">
          This is not a real Genova account. Authentication server is not connected.
        </p>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        <Button type="button" size="lg" className="w-full" onClick={startPreview}>
          Enter illustrative preview session
        </Button>
        <Button
          type="button"
          size="md"
          variant="ghost"
          className="w-full"
          onClick={() => {
            clearPreviewPending()
            navigate(pending.source === 'login' ? routes.login : routes.signup)
          }}
        >
          Cancel
        </Button>
      </div>
    </AuthLayout>
  )
}
