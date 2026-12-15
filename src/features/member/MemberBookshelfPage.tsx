import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { SampleNotice } from '@/components/ui/SampleNotice'
import {
  bookById,
  bookshelfShelves,
  MEMBER_SAMPLE_DISCLAIMER,
  type BookshelfShelfId,
} from '@/lib/sampleMemberData'
import { routes } from '@/lib/routes'

type OutletCtx = { search: string }

const tabs: { id: BookshelfShelfId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'currently-reading', label: 'Reading' },
  { id: 'want-to-read', label: 'Want' },
  { id: 'completed', label: 'Done' },
  { id: 'saved', label: 'Saved' },
  { id: 'history', label: 'History' },
  { id: 'collections', label: 'Collections' },
]

export function MemberBookshelfPage() {
  const { search = '' } = useOutletContext<OutletCtx>() || { search: '' }
  const [tab, setTab] = useState<BookshelfShelfId | 'all'>('all')
  const q = search.trim().toLowerCase()

  const shelves = useMemo(() => {
    const list = tab === 'all' ? bookshelfShelves : bookshelfShelves.filter((s) => s.id === tab)
    return list
      .map((shelf) => {
        const books = shelf.bookIds
          .map((id) => bookById(id))
          .filter((b): b is NonNullable<typeof b> => Boolean(b))
          .filter(
            (b) =>
              !q ||
              b.title.toLowerCase().includes(q) ||
              b.author.toLowerCase().includes(q) ||
              b.genre.toLowerCase().includes(q),
          )
        return { shelf, books }
      })
      .filter((row) => row.books.length > 0)
  }, [tab, q])

  return (
    <div>
      <header>
        <h1 className="font-display text-forest text-3xl">Bookshelf</h1>
        <p className="text-charcoal/75 mt-1 text-sm">
          Your personal library — currently reading, queues, history and collections (sample).
        </p>
        <SampleNotice className="mt-4" />
        <p className="text-charcoal/60 mt-2 text-xs">{MEMBER_SAMPLE_DISCLAIMER}</p>
      </header>

      <div
        className="mt-5 flex scrollbar-thin gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Bookshelf sections"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`shrink-0 rounded-md px-3 py-2 text-sm ${
              tab === t.id
                ? 'bg-forest text-ivory'
                : 'border-forest/15 text-charcoal/80 bg-ivory border'
            }`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-10">
        {shelves.map(({ shelf, books }) => (
          <section key={shelf.id} aria-labelledby={`shelf-${shelf.id}`}>
            <h2 id={`shelf-${shelf.id}`} className="font-display text-forest text-xl">
              {shelf.title}
            </h2>
            <p className="text-charcoal/65 mt-1 text-sm">{shelf.description}</p>
            <ul className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {books.map((book) => {
                const progress = shelf.progress?.[book.id]
                return (
                  <li key={`${shelf.id}-${book.id}`}>
                    <Link
                      to={`${routes.memberRead}/${book.id}`}
                      className="group block no-underline"
                    >
                      <div className="border-forest/10 overflow-hidden rounded-md border shadow-sm">
                        <img
                          src={book.coverSrc}
                          alt={book.coverAlt}
                          className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                      </div>
                      <p className="font-display text-forest mt-2 line-clamp-2 text-sm leading-snug">
                        {book.title}
                      </p>
                      <p className="text-charcoal/65 truncate text-xs">{book.author}</p>
                      {typeof progress === 'number' ? (
                        <div className="mt-2">
                          <div
                            className="bg-sand h-1.5 overflow-hidden rounded-full"
                            role="progressbar"
                            aria-valuenow={progress}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={`Reading progress ${progress} percent`}
                          >
                            <div
                              className="bg-terracotta h-full rounded-full"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <p className="text-charcoal/55 mt-1 text-[0.65rem]">
                            {progress}% · illustrative
                          </p>
                        </div>
                      ) : null}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      {shelves.length === 0 ? (
        <p className="text-charcoal/70 mt-8 text-sm">No books in this shelf match your search.</p>
      ) : null}
    </div>
  )
}
