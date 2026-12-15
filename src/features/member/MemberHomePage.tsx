import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { AuthorCard } from '@/components/authors/AuthorCard'
import { BookShelfRow } from '@/components/books/BookShelfRow'
import { SampleNotice } from '@/components/ui/SampleNotice'
import {
  bookById,
  continueReadingShelf,
  discoveryShelves,
  MEMBER_SAMPLE_DISCLAIMER,
  sampleChapterMeta,
  shelfBooks,
} from '@/lib/sampleMemberData'
import { sampleAuthors, sampleBooks } from '@/lib/sampleData'
import { routes } from '@/lib/routes'

type OutletCtx = { search: string }

export function MemberHomePage() {
  const { search = '' } = useOutletContext<OutletCtx>() || { search: '' }
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [saved, setSaved] = useState<Record<string, boolean>>({})

  const q = search.trim().toLowerCase()

  const shelfRows = useMemo(() => {
    return discoveryShelves
      .map((shelf) => {
        const books = shelfBooks(shelf.id).filter(
          (b) =>
            !q ||
            b.title.toLowerCase().includes(q) ||
            b.author.toLowerCase().includes(q) ||
            b.genre.toLowerCase().includes(q) ||
            b.theme.toLowerCase().includes(q),
        )
        return { shelf, books }
      })
      .filter((row) => row.books.length > 0)
  }, [q])

  const continueBook = bookById(continueReadingShelf.bookId)
  const featuredAuthors = sampleAuthors.slice(0, 4)

  function toggleLike(id: string) {
    setLiked((s) => ({ ...s, [id]: !s[id] }))
  }

  function toggleSave(id: string) {
    setSaved((s) => ({ ...s, [id]: !s[id] }))
  }

  return (
    <div className="flex flex-col gap-10">
      <header>
        <h1 className="font-display text-forest text-3xl">Discover stories</h1>
        <p className="text-charcoal/75 mt-1 max-w-2xl text-sm">
          A literary home for African queer publishing — shelves of sample covers for design review.
          Community posts live under Community; Following stays personal.
        </p>
        <SampleNotice className="mt-4" />
        <p className="text-charcoal/60 mt-2 text-xs">{MEMBER_SAMPLE_DISCLAIMER}</p>
      </header>

      {q ? (
        <p className="text-charcoal/70 text-sm" role="status">
          Filtering shelves for “{search.trim()}” ·{' '}
          <Link to={routes.memberDiscover} className="text-terracotta">
            Open Discover
          </Link>
        </p>
      ) : null}

      {!q && continueBook ? (
        <BookShelfRow
          id="continue-reading"
          title="Continue reading"
          description="Pick up where the preview left off."
          books={[continueBook]}
          metaFor={() => continueReadingShelf.meta}
          liked={liked}
          saved={saved}
          onLike={toggleLike}
          onSave={toggleSave}
        />
      ) : null}

      {shelfRows.map(({ shelf, books }) => {
        const metaFor =
          shelf.id === 'updated-chapters'
            ? (book: (typeof books)[number]) => sampleChapterMeta[book.id]
            : shelf.id === 'most-discussed'
              ? () => 'Sample discussion activity'
              : shelf.id === 'trending'
                ? () => 'Illustrative trend score'
                : undefined
        return (
          <BookShelfRow
            key={shelf.id}
            id={shelf.id}
            title={shelf.title}
            description={shelf.description}
            books={books}
            {...(metaFor ? { metaFor } : {})}
            liked={liked}
            saved={saved}
            onLike={toggleLike}
            onSave={toggleSave}
          />
        )
      })}

      {!q || featuredAuthors.some((a) => a.displayName.toLowerCase().includes(q)) ? (
        <section aria-labelledby="featured-authors">
          <h2 id="featured-authors" className="font-display text-forest text-xl sm:text-2xl">
            Featured authors
          </h2>
          <p className="text-charcoal/65 mt-1 text-sm">Sample portraits from the preview roster.</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {featuredAuthors
              .filter((a) => !q || a.displayName.toLowerCase().includes(q))
              .map((author) => (
                <li key={author.id}>
                  <AuthorCard author={author} />
                </li>
              ))}
          </ul>
        </section>
      ) : null}

      {q && shelfRows.length === 0 ? (
        <p className="text-charcoal/70 text-sm">
          No sample books matched. Browse all {sampleBooks.length} catalogue titles in{' '}
          <Link to={routes.memberDiscover} className="text-terracotta">
            Discover
          </Link>
          .
        </p>
      ) : null}

      <p className="text-charcoal/55 text-xs">
        Like and save stay in this browser preview only — they do not write to a server.
      </p>
    </div>
  )
}
