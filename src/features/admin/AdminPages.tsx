import { Card } from '@/components/ui/Card'
import { SampleNotice } from '@/components/ui/SampleNotice'

function AdminSection({
  title,
  description,
  rows,
}: {
  title: string
  description: string
  rows: string[]
}) {
  return (
    <div>
      <h1 className="text-3xl">{title}</h1>
      <p className="text-charcoal/75 mt-2 text-sm">{description}</p>
      <SampleNotice className="mt-4" />
      <ul className="mt-6 space-y-3">
        {rows.map((row) => (
          <li key={row}>
            <Card className="text-sm">{row}</Card>
          </li>
        ))}
      </ul>
      <p className="text-charcoal/60 mt-6 text-xs">
        Rows are illustrative placeholders. No moderation mutations run in this UI.
      </p>
    </div>
  )
}

export function AdminOverviewPage() {
  return (
    <AdminSection
      title="Admin overview"
      description="Separate from the member dashboard. Real access must be enforced by the Worker."
      rows={[
        'Pending reports: 0 (sample empty queue)',
        'Authors awaiting verification: 2 (sample)',
        'Platform health: UI preview only',
      ]}
    />
  )
}

export function AdminUsersPage() {
  return (
    <AdminSection
      title="User management"
      description="Search and status controls will call authorized admin APIs later."
      rows={['preview_reader — illustrative', 'amina.okoro — sample author profile']}
    />
  )
}

export function AdminPublicationsPage() {
  return (
    <AdminSection
      title="Publication moderation"
      description="Review queue for flagged books and chapters."
      rows={['No live publications connected — sample shell']}
    />
  )
}

export function AdminReportsPage() {
  return (
    <AdminSection
      title="Reported content"
      description="Reporter identity stays private from public APIs."
      rows={['Sample report slot — empty']}
    />
  )
}

export function AdminVerificationPage() {
  return (
    <AdminSection
      title="Author verification"
      description="Manual verification workflow placeholder."
      rows={['Esi Boateng (sample) — pending review card']}
    />
  )
}

export function AdminSafetyPage() {
  return (
    <AdminSection
      title="Community safety"
      description="Blocks, bans and rate-limit configuration — server-side only when live."
      rows={['Rate-limit policies: not configured', 'Block lists: not connected']}
    />
  )
}

export function AdminAnalyticsPage() {
  return (
    <AdminSection
      title="Platform analytics"
      description="Illustrative metrics only — not production statistics."
      rows={['Sample MAU: —', 'Sample publishes/week: —']}
    />
  )
}

export function AdminSettingsPage() {
  return (
    <AdminSection
      title="System settings"
      description="Feature flags and retention — require privileged Worker access."
      rows={['Auth provider: not activated', 'R2 media: not activated']}
    />
  )
}
