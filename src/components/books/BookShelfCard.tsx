import { Link } from 'react-router-dom'
import type { SampleBook } from '@/lib/sampleData'
import { Badge } from '@/components/ui/Badge'
import { IconBookmark, IconHeart } from '@/components/ui/icons'
import { IconButton } from '@/components/ui/IconButton'
import { routes } from '@/lib/routes'

type BookShelfCardProps = {
  book: SampleBook
  meta?: string | undefined
  liked?: boolean | undefined
  saved?: boolean | undefined
  onLike?: (() => void) | undefined
  onSave?: (() => void) | undefined
  className?: string
}

export function BookShelfCard({
  book,
  meta,
  liked = false,
  saved = false,
  onLike,
  onSave,
  className = '',
}: BookShelfCardProps) {
  return (
    <article className={`flex w-[8.5rem] shrink-0 flex-col sm:w-40 ${className}`}>
      <Link
        to={`${routes.memberRead}/${book.id}`}
        className="border-forest/10 bg-sand group block overflow-hidden rounded-md border no-underline shadow-sm"
      >
        <img
          src={book.coverSrc}
          alt={book.coverAlt}
          className="aspect-[3/4] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          width={540}
          height={720}
          loading="lazy"
          decoding="async"
        />
      </Link>
      <div className="mt-2 min-w-0">
        <Badge tone="warning">Sample</Badge>
        <h3 className="font-display text-forest mt-1.5 line-clamp-2 text-sm leading-snug sm:text-base">
          <Link to={`${routes.memberRead}/${book.id}`} className="no-underline">
            {book.title}
          </Link>
        </h3>
        <p className="text-charcoal/70 mt-0.5 truncate text-xs">{book.author}</p>
        <p className="text-terracotta mt-0.5 truncate text-[0.65rem] tracking-wide uppercase">
          {book.genre}
        </p>
        {meta ? <p className="text-charcoal/55 mt-1 text-[0.7rem]">{meta}</p> : null}
        {(onLike || onSave) && (
          <div className="mt-2 flex gap-1">
            {onLike ? (
              <IconButton
                label={liked ? 'Unlike (preview)' : 'Like (preview)'}
                active={liked}
                className="h-8 w-8"
                onClick={onLike}
              >
                <IconHeart className="h-3.5 w-3.5" />
              </IconButton>
            ) : null}
            {onSave ? (
              <IconButton
                label={saved ? 'Remove save (preview)' : 'Save (preview)'}
                active={saved}
                className="h-8 w-8"
                onClick={onSave}
              >
                <IconBookmark className="h-3.5 w-3.5" />
              </IconButton>
            ) : null}
          </div>
        )}
      </div>
    </article>
  )
}
