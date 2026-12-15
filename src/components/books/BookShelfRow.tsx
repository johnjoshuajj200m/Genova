import type { ReactNode } from 'react'
import type { SampleBook } from '@/lib/sampleData'
import { BookShelfCard } from '@/components/books/BookShelfCard'

type BookShelfRowProps = {
  id: string
  title: string
  description?: string
  books: SampleBook[]
  metaFor?: ((book: SampleBook) => string | undefined) | undefined
  liked?: Record<string, boolean> | undefined
  saved?: Record<string, boolean> | undefined
  onLike?: ((id: string) => void) | undefined
  onSave?: ((id: string) => void) | undefined
  children?: ReactNode
}

export function BookShelfRow({
  id,
  title,
  description,
  books,
  metaFor,
  liked,
  saved,
  onLike,
  onSave,
  children,
}: BookShelfRowProps) {
  if (books.length === 0) return null

  return (
    <section aria-labelledby={id} className="min-w-0">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 id={id} className="font-display text-forest text-xl sm:text-2xl">
            {title}
          </h2>
          {description ? (
            <p className="text-charcoal/65 mt-1 max-w-2xl text-sm">{description}</p>
          ) : null}
        </div>
        {children}
      </div>
      <ul className="-mx-1 flex scrollbar-thin gap-3 overflow-x-auto px-1 pb-2">
        {books.map((book) => (
          <li key={`${id}-${book.id}`}>
            <BookShelfCard
              book={book}
              meta={metaFor?.(book)}
              liked={liked?.[book.id]}
              saved={saved?.[book.id]}
              onLike={onLike ? () => onLike(book.id) : undefined}
              onSave={onSave ? () => onSave(book.id) : undefined}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
