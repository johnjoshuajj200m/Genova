import type { SampleBook } from '@/lib/sampleData'
import { Badge } from '@/components/ui/Badge'

type BookCoverProps = {
  book: SampleBook
  className?: string
  showMeta?: boolean
}

export function BookCover({ book, className = '', showMeta = true }: BookCoverProps) {
  return (
    <article className={`flex flex-col ${className}`}>
      <div className="border-forest/10 bg-sand overflow-hidden rounded-md border shadow-sm">
        <img
          src={book.coverSrc}
          alt={book.coverAlt}
          className="aspect-[3/4] h-auto w-full object-cover"
          width={540}
          height={720}
          loading="lazy"
          decoding="async"
        />
      </div>
      {showMeta ? (
        <div className="mt-3">
          <Badge tone="warning">Sample</Badge>
          <h3 className="font-display text-forest mt-2 text-lg leading-snug">{book.title}</h3>
          <p className="text-charcoal/70 mt-1 text-sm">{book.author}</p>
          <p className="text-terracotta mt-1 text-xs tracking-wide uppercase">{book.genre}</p>
        </div>
      ) : null}
    </article>
  )
}
