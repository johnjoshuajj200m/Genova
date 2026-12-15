import { Outlet, useLocation } from 'react-router-dom'
import { Button, ButtonLink } from '@/components/ui/Button'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { routes } from '@/lib/routes'

/** Requires an illustrative preview session — not real auth. */
export function PreviewGate() {
  const { isPreview, enterPreview } = usePreviewSession()
  const location = useLocation()

  if (isPreview) {
    return <Outlet />
  }

  return (
    <div className="bg-ivory flex min-h-screen flex-col items-center justify-center px-6">
      <div className="border-forest/15 bg-sand/30 max-w-md rounded-md border p-6 text-center">
        <h1 className="text-2xl">Member preview requires a session</h1>
        <p className="text-charcoal/80 mt-3 text-sm leading-relaxed">
          Genova does not have a live authentication server yet. Start an illustrative preview
          session, or use Sign up / Log in to validate the forms first.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Button
            type="button"
            onClick={() =>
              enterPreview({
                email: 'preview@genova.example',
                handle: 'preview_reader',
                displayName: 'Preview Reader',
              })
            }
          >
            Enter illustrative preview
          </Button>
          <ButtonLink to={routes.login} variant="secondary">
            Go to login
          </ButtonLink>
          <ButtonLink to={routes.signup} variant="ghost">
            Go to sign up
          </ButtonLink>
        </div>
        <p className="text-charcoal/55 mt-4 text-xs">Attempted path: {location.pathname}</p>
      </div>
    </div>
  )
}
