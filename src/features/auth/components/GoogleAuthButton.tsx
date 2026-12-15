import { Link } from 'react-router-dom'
import { routes } from '@/lib/routes'

/** Visible but disabled — real Google OAuth requires Worker + secrets (see AUTH_SETUP). */
export function GoogleAuthButton() {
  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        disabled
        className="border-forest/20 text-charcoal/50 bg-sand/40 cursor-not-allowed rounded-md border px-4 py-2.5 text-sm font-medium"
        aria-disabled="true"
        title="Google sign-in requires server OAuth configuration"
      >
        Continue with Google
      </button>
      <p className="text-charcoal/65 text-xs leading-relaxed">
        Google sign-in is not available yet. It needs a Cloudflare Worker callback and Google Cloud
        OAuth credentials — see{' '}
        <Link to={routes.authSetup} className="text-terracotta underline-offset-2 hover:underline">
          Auth setup
        </Link>
        . This button is disabled so it cannot pretend to authenticate.
      </p>
    </div>
  )
}
