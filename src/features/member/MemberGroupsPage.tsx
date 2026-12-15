import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { MEMBER_SAMPLE_DISCLAIMER } from '@/lib/sampleMemberData'
import { routes } from '@/lib/routes'

const groups = [
  {
    id: 'g1',
    title: 'Annotating diaspora romance',
    body: 'A careful reading circle for cross-border love stories.',
    membersLabel: '48 sample members',
  },
  {
    id: 'g2',
    title: 'Historical fiction craft',
    body: 'Archive notes, harbour histories and queer recovery work.',
    membersLabel: '31 sample members',
  },
  {
    id: 'g3',
    title: 'Short story salons',
    body: 'Compact pieces, shared aloud — Woven Stories and beyond.',
    membersLabel: '22 sample members',
  },
]

export function MemberGroupsPage() {
  return (
    <div>
      <h1 className="font-display text-forest text-3xl">Groups</h1>
      <p className="text-charcoal/75 mt-1 text-sm">
        Literary circles linked from Community — illustrative list only.
      </p>
      <SampleNotice className="mt-4" />
      <p className="text-charcoal/60 mt-2 text-xs">{MEMBER_SAMPLE_DISCLAIMER}</p>
      <p className="mt-3 text-sm">
        Prefer the open feed?{' '}
        <Link to={routes.memberCommunity} className="text-terracotta">
          Go to Community
        </Link>
      </p>
      <ul className="mt-6 flex flex-col gap-4">
        {groups.map((group) => (
          <li key={group.id}>
            <Card>
              <h2 className="text-xl">{group.title}</h2>
              <p className="text-charcoal/80 mt-2 text-sm">{group.body}</p>
              <p className="text-charcoal/55 mt-3 text-xs">{group.membersLabel}</p>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}
