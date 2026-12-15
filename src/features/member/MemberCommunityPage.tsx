import { SampleNotice } from '@/components/ui/SampleNotice'
import { EmptyState } from '@/components/ui/EmptyState'
import { MEMBER_SAMPLE_DISCLAIMER } from '@/lib/sampleMemberData'

/**
 * Placeholder destination for Increment 1 navigation.
 * Full literary social feed ships in the Community increment.
 */
export function MemberCommunityPage() {
  return (
    <div>
      <h1 className="font-display text-forest text-3xl">Community</h1>
      <p className="text-charcoal/75 mt-1 text-sm">
        Literary posts, discussions and recommendations — separate from Following.
      </p>
      <SampleNotice className="mt-4" />
      <p className="text-charcoal/60 mt-2 text-xs">{MEMBER_SAMPLE_DISCLAIMER}</p>
      <div className="mt-8">
        <EmptyState
          title="Community feed arrives next"
          description="This route is live so navigation stays coherent. The social feed, create-post entry and interactions ship in the next verified increment."
        />
      </div>
    </div>
  )
}
