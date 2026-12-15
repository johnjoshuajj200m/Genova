import { BookCover } from '@/components/books/BookCover'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { sampleBooks } from '@/lib/sampleData'

export function MemberBookshelfPage() {
  return (
    <div>
      <h1 className="text-3xl">Bookshelf</h1>
      <p className="text-charcoal/75 mt-1 text-sm">Saved and in-progress titles (sample).</p>
      <SampleNotice className="mt-4" />
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sampleBooks.slice(0, 3).map((book) => (
          <li key={book.id}>
            <BookCover book={book} />
          </li>
        ))}
      </ul>
    </div>
  )
}
