import { Link, useNavigate } from 'react-router-dom'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { routes } from '@/lib/routes'

export function MemberSettingsPage() {
  const navigate = useNavigate()
  const { session, exitPreview } = usePreviewSession()
  const profile = session?.profile

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-forest text-3xl">Settings</h1>
      <p className="text-charcoal/75 mt-1 text-sm">
        Preview preferences only — nothing is saved to a server.
      </p>
      <SampleNotice className="mt-4" />

      <section className="border-forest/10 mt-6 rounded-md border p-4">
        <h2 className="text-lg">Preview profile</h2>
        <dl className="text-charcoal/80 mt-3 space-y-2 text-sm">
          <div>
            <dt className="text-charcoal/55 text-xs uppercase">Display name</dt>
            <dd>{profile?.displayName ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-charcoal/55 text-xs uppercase">Handle</dt>
            <dd>@{profile?.handle ?? '—'}</dd>
          </div>
          <div>
            <dt className="text-charcoal/55 text-xs uppercase">Email (preview)</dt>
            <dd>{profile?.email ?? '—'}</dd>
          </div>
        </dl>
      </section>

      <section className="border-forest/10 mt-4 rounded-md border p-4">
        <h2 className="text-lg">Account</h2>
        <p className="text-charcoal/70 mt-2 text-sm">
          Live authentication is not connected. Exit preview returns you to the public site.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to={routes.memberProfile}
            className="border-forest/20 text-forest hover:bg-sand inline-flex rounded-md border px-3 py-2 text-sm no-underline"
          >
            View profile
          </Link>
          <button
            type="button"
            className="bg-forest text-ivory rounded-md px-3 py-2 text-sm"
            onClick={() => {
              exitPreview()
              navigate(routes.home)
            }}
          >
            Exit preview
          </button>
        </div>
      </section>
    </div>
  )
}
