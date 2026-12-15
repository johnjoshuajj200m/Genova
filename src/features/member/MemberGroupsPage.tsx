import { Card } from '@/components/ui/Card'
import { SampleNotice } from '@/components/ui/SampleNotice'

const groups = [
  {
    id: 'g1',
    title: 'Annotating diaspora romance',
    body: 'A careful reading circle for cross-border love stories.',
  },
  {
    id: 'g2',
    title: 'Historical fiction craft',
    body: 'Archive notes, harbour histories and queer recovery work.',
  },
]

export function MemberGroupsPage() {
  return (
    <div>
      <h1 className="text-3xl">Groups</h1>
      <p className="text-charcoal/75 mt-1 text-sm">Community spaces — illustrative list only.</p>
      <SampleNotice className="mt-4" />
      <ul className="mt-6 flex flex-col gap-4">
        {groups.map((group) => (
          <li key={group.id}>
            <Card>
              <h2 className="text-xl">{group.title}</h2>
              <p className="text-charcoal/80 mt-2 text-sm">{group.body}</p>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}
