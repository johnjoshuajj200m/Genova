import { Link, useParams } from 'react-router-dom'
import { BookCover } from '@/components/books/BookCover'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { EmptyState } from '@/components/ui/EmptyState'
import { bookById } from '@/lib/sampleMemberData'
import { routes } from '@/lib/routes'

/** Minimal reading stub so Continue reading links resolve; full reader in bookshelf increment. */
export function MemberReadPage() {
  const { bookId } = useParams()
  const book = bookId ? bookById(bookId) : undefined

  if (!book) {
    return (
      <EmptyState
        title="Book not found"
        description="This sample title is not in the preview catalogue."
        action={
          <Link to={routes.memberBookshelf} className="text-terracotta text-sm">
            Back to bookshelf
          </Link>
        }
      />
    )
  }

  return (
    <div>
      <h1 className="font-display text-forest text-3xl">Reading</h1>
      <p className="text-charcoal/75 mt-1 text-sm">
        Preview reader shell — chapter controls arrive with the bookshelf increment.
      </p>
      <SampleNotice className="mt-4" />
      <div className="mt-6 grid max-w-3xl gap-6 sm:grid-cols-[10rem_1fr]">
        <BookCover book={book} showMeta={false} />
        <div>
          <h2 className="text-2xl">{book.title}</h2>
          <p className="text-charcoal/70 mt-1 text-sm">{book.author}</p>
          <p className="text-charcoal/80 mt-4 text-sm leading-relaxed">{book.blurb}</p>
          <p className="border-sand bg-sand/40 text-charcoal/70 mt-6 rounded-md border p-4 text-sm leading-relaxed">
            Chapter 1 — sample opening. Full typography controls, bookmarks and chapter navigation
            ship next.
          </p>
          <Link
            to={routes.memberBookshelf}
            className="text-terracotta mt-4 inline-block text-sm no-underline"
          >
            ← Bookshelf
          </Link>
        </div>
      </div>
    </div>
  )
}
