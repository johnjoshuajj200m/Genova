import { useMemo } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { EmptyState } from '@/components/ui/EmptyState'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { sampleBooks, sampleCategories } from '@/lib/sampleData'
import { MEMBER_SAMPLE_DISCLAIMER } from '@/lib/sampleMemberData'
import { routes } from '@/lib/routes'

type OutletCtx = { search: string }

export function MemberDiscoverPage() {
  const { search = '' } = useOutletContext<OutletCtx>() || { search: '' }
  const q = search.trim().toLowerCase()
  const books = useMemo(() => {
    if (!q) return sampleBooks
    return sampleBooks.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q) ||
        b.theme.toLowerCase().includes(q),
    )
  }, [q])

  return (
    <div>
      <header>
        <h1 className="font-display text-forest text-3xl">Discover</h1>
        <p className="text-charcoal/75 mt-1 text-sm">
          Browse the full sample catalogue by cover, genre and theme.
        </p>
        <SampleNotice className="mt-4" />
        <p className="text-charcoal/60 mt-2 text-xs">{MEMBER_SAMPLE_DISCLAIMER}</p>
      </header>

      <div className="mt-5 flex flex-wrap gap-2">
        {sampleCategories.map((genre) => (
          <span
            key={genre}
            className="border-forest/15 text-charcoal/75 rounded-md border px-2.5 py-1 text-xs"
          >
            {genre}
          </span>
        ))}
      </div>

      {books.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No books match"
            description={`Nothing in the sample catalogue matched “${search.trim()}”. Try another title, author or genre.`}
            action={
              <Link to={routes.memberHome} className="text-terracotta text-sm">
                Back to home shelves
              </Link>
            }
          />
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {books.map((book) => (
            <li key={book.id}>
              <Link to={`${routes.memberRead}/${book.id}`} className="group block no-underline">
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
                <p className="text-terracotta mt-0.5 text-[0.65rem] tracking-wide uppercase">
                  {book.genre}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
