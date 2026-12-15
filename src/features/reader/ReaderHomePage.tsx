import { AuthorCard } from '@/components/authors/AuthorCard'
import { BookCover } from '@/components/books/BookCover'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { EmptyState } from '@/components/ui/EmptyState'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/lib/routes'
import { sampleAuthors, sampleBooks, sampleFeedItems } from '@/lib/sampleData'

export function ReaderHomePage() {
  const bookById = Object.fromEntries(sampleBooks.map((book) => [book.id, book]))

  return (
    <div>
      <section className="border-sand border-b py-10">
        <Container>
          <SectionHeading
            eyebrow="Reader"
            title="Your shelf, carefully arranged."
            description="A reading home with recommendations, covers and author pages. Groups and Messages stay Coming Soon."
          />
          <SampleNotice className="mt-4" />
        </Container>
      </section>

      <section className="py-10" aria-labelledby="feed-heading">
        <Container>
          <h2 id="feed-heading" className="text-2xl">
            For you
          </h2>
          <ul className="mt-5 grid gap-4">
            {sampleFeedItems.map((item) => {
              const book = item.bookId ? bookById[item.bookId] : undefined
              return (
                <li key={item.id}>
                  <Card className="grid gap-4 sm:grid-cols-[7rem_1fr] sm:items-center">
                    {book ? <BookCover book={book} showMeta={false} /> : null}
                    <div>
                      <h3 className="text-xl">{item.title}</h3>
                      <p className="text-charcoal/70 mt-1 text-sm">{item.author}</p>
                      <p className="text-charcoal/85 mt-3 text-sm leading-relaxed">
                        {item.excerpt}
                      </p>
                    </div>
                  </Card>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      <section id="discover" className="border-sand bg-sand/30 border-y py-10">
        <Container>
          <SectionHeading
            title="Recommended sample titles"
            description="Cover-led discovery for the demonstration catalogue."
          />
          <ul className="mt-6 grid gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {sampleBooks.map((book) => (
              <li key={book.id}>
                <BookCover book={book} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="authors" className="py-10">
        <Container>
          <SectionHeading title="Authors to follow" description="Sample portraits and bios." />
          <ul className="mt-6 grid gap-6 sm:grid-cols-3">
            {sampleAuthors.slice(0, 3).map((author) => (
              <li key={author.id}>
                <AuthorCard author={author} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="profile" className="border-sand bg-sand/20 border-t py-10">
        <Container>
          <SectionHeading
            title="Profile"
            description="Accounts and privacy controls arrive in Milestone 2. This shell only reserves the space."
          />
          <div className="mt-6">
            <EmptyState
              title="Sign-in is not available yet"
              description="Pseudonymous accounts and private profile settings are planned. No fake authentication is shown here."
              action={
                <ButtonLink to={routes.home} variant="secondary">
                  Return to landing
                </ButtonLink>
              }
            />
          </div>
        </Container>
      </section>
    </div>
  )
}
