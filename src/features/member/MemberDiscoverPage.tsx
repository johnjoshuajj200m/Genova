import { useMemo } from 'react'
import { useOutletContext } from 'react-router-dom'
import { BookCover } from '@/components/books/BookCover'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { sampleBooks } from '@/lib/sampleData'

type OutletCtx = { search: string }

export function MemberDiscoverPage() {
  const { search = '' } = useOutletContext<OutletCtx>() || { search: '' }
  const books = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return sampleBooks
    return sampleBooks.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q),
    )
  }, [search])

  return (
    <div>
      <h1 className="text-3xl">Discover</h1>
      <p className="text-charcoal/75 mt-1 text-sm">Browse the sample catalogue with covers.</p>
      <SampleNotice className="mt-4" />
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <li key={book.id}>
            <BookCover book={book} />
          </li>
        ))}
      </ul>
    </div>
  )
}
