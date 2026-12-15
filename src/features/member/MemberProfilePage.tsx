import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { MEMBER_SAMPLE_DISCLAIMER } from '@/lib/sampleMemberData'
import { routes } from '@/lib/routes'

export function MemberProfilePage() {
  const { session } = usePreviewSession()
  const profile = session?.profile

  return (
    <div className="max-w-xl">
      <header className="flex items-start gap-4">
        <div
          className="bg-forest text-ivory flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-xl font-medium"
          aria-hidden
        >
          {(profile?.displayName ?? 'P').slice(0, 1).toUpperCase()}
        </div>
        <div>
          <h1 className="font-display text-forest text-3xl">
            {profile?.displayName ?? 'Preview reader'}
          </h1>
          <p className="text-charcoal/65 mt-1 text-sm">@{profile?.handle ?? 'preview'}</p>
        </div>
      </header>
      <p className="text-charcoal/75 mt-4 text-sm">
        Preview identity for this browser session — not a live Genova account.
      </p>
      <SampleNotice className="mt-4" />
      <p className="text-charcoal/60 mt-2 text-xs">{MEMBER_SAMPLE_DISCLAIMER}</p>

      <dl className="border-forest/10 mt-6 space-y-3 rounded-md border p-5 text-sm">
        <div>
          <dt className="text-charcoal/60 text-xs uppercase">Display name</dt>
          <dd className="font-medium">{profile?.displayName ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-charcoal/60 text-xs uppercase">Handle</dt>
          <dd className="font-medium">@{profile?.handle ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-charcoal/60 text-xs uppercase">Email (private)</dt>
          <dd className="font-medium">{profile?.email ?? '—'}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-2">
        <ButtonLink to={routes.memberSettings} size="md" variant="secondary">
          Settings
        </ButtonLink>
        <ButtonLink to={routes.memberBookshelf} size="md" variant="ghost">
          Bookshelf
        </ButtonLink>
        <ButtonLink to={routes.memberCommunity} size="md" variant="ghost">
          Community
        </ButtonLink>
      </div>

      <p className="text-charcoal/70 mt-6 text-sm">
        Live privacy controls arrive with server-side accounts.{' '}
        <Link to={routes.privacy} className="text-terracotta">
          Privacy principles
        </Link>
      </p>
    </div>
  )
}
