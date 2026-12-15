import { useMemo, useState } from 'react'
import { BookCover } from '@/components/books/BookCover'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Input } from '@/components/ui/Input'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/lib/routes'
import { sampleBooks, sampleCategories } from '@/lib/sampleData'

export function ExplorePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return sampleBooks.filter((book) => {
      const matchesQuery =
        q.length === 0 ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.genre.toLowerCase().includes(q)
      const matchesCategory =
        category === 'All' ||
        book.genre.toLowerCase().includes(category.toLowerCase()) ||
        book.theme.toLowerCase().includes(category.toLowerCase())
      return matchesQuery && matchesCategory
    })
  }, [query, category])

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <SectionHeading
          eyebrow="Explore"
          title="Sample bookstore grid"
          description="Search and categories filter this demonstration catalogue only. Live inventory is not connected yet."
        />
        <SampleNotice className="mt-4" />

        <div className="mt-8 grid gap-4 lg:grid-cols-[16rem_1fr]">
          <aside className="border-forest/10 bg-sand/40 rounded-md border p-4">
            <p className="text-forest text-sm font-medium">Categories</p>
            <ul className="mt-3 space-y-1">
              {['All', ...sampleCategories].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => setCategory(item)}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm ${
                      category === item ? 'bg-ivory text-forest' : 'text-charcoal hover:bg-ivory/70'
                    }`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div>
            <Input
              label="Search sample titles"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Title, author or genre"
              hint="Filters local sample data only."
            />
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((book) => (
                <li key={book.id}>
                  <BookCover book={book} />
                  <p className="text-charcoal/80 mt-2 text-sm leading-relaxed">{book.blurb}</p>
                </li>
              ))}
            </ul>
            {filtered.length === 0 ? (
              <p className="text-charcoal/70 mt-8 text-sm">No sample titles match that filter.</p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={routes.reader}>Continue in reader</ButtonLink>
              <ButtonLink to={routes.home} variant="secondary">
                Back to home
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
