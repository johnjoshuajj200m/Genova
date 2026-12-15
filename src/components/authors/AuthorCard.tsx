import type { SampleAuthor } from '@/lib/sampleData'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'

type AuthorCardProps = {
  author: SampleAuthor
}

export function AuthorCard({ author }: AuthorCardProps) {
  return (
    <Card className="h-full overflow-hidden p-0">
      <img
        src={author.portraitSrc}
        alt={author.portraitAlt}
        className="aspect-square w-full object-cover"
        width={640}
        height={640}
        loading="lazy"
        decoding="async"
      />
      <div className="p-5">
        <Badge tone="warning">Sample author</Badge>
        <h3 className="mt-2 text-xl">{author.displayName}</h3>
        <p className="text-charcoal/80 mt-2 text-sm leading-relaxed">{author.bio}</p>
        <p className="text-charcoal/60 mt-3 text-xs tracking-wide uppercase">
          {author.locationLabel}
        </p>
      </div>
    </Card>
  )
}
