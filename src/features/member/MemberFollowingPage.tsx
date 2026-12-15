import { AuthorCard } from '@/components/authors/AuthorCard'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { sampleAuthors } from '@/lib/sampleData'

export function MemberFollowingPage() {
  return (
    <div>
      <h1 className="text-3xl">Following</h1>
      <p className="text-charcoal/75 mt-1 text-sm">Authors you follow in this preview.</p>
      <SampleNotice className="mt-4" />
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {sampleAuthors.slice(0, 4).map((author) => (
          <li key={author.id}>
            <AuthorCard author={author} />
          </li>
        ))}
      </ul>
    </div>
  )
}
