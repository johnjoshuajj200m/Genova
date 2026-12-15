import { Link } from 'react-router-dom'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { routes } from '@/lib/routes'

export function MemberProfilePage() {
  const { session } = usePreviewSession()
  const profile = session?.profile

  return (
    <div>
      <h1 className="text-3xl">My Profile</h1>
      <p className="text-charcoal/75 mt-1 text-sm">Preview identity for this browser session.</p>
      <SampleNotice className="mt-4" />
      <dl className="border-forest/10 mt-6 max-w-lg space-y-3 rounded-md border p-5 text-sm">
        <div>
          <dt className="text-charcoal/60">Display name</dt>
          <dd className="font-medium">{profile?.displayName ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-charcoal/60">Handle</dt>
          <dd className="font-medium">@{profile?.handle ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-charcoal/60">Email (private)</dt>
          <dd className="font-medium">{profile?.email ?? '—'}</dd>
        </div>
      </dl>
      <p className="text-charcoal/70 mt-6 text-sm">
        Live privacy controls arrive with server-side accounts.{' '}
        <Link to={routes.privacy} className="text-terracotta">
          Privacy principles
        </Link>
      </p>
    </div>
  )
}
