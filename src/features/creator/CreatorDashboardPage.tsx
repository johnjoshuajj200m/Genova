import { BookCover } from '@/components/books/BookCover'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/lib/routes'
import { sampleAnalytics, sampleBooks } from '@/lib/sampleData'

export function CreatorDashboardPage() {
  const maxReads = sampleAnalytics.reads

  return (
    <div>
      <section className="border-sand border-b">
        <Container className="grid items-center gap-6 py-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Creator Studio"
              title="Publish with intention."
              description="A professional workspace preview for drafts, covers and readership. Publishing tools remain Coming Soon where not built."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={routes.createBook}>Create book</ButtonLink>
              <ButtonLink to={routes.explore} variant="secondary">
                View sample catalogue
              </ButtonLink>
            </div>
            <SampleNotice className="mt-4" />
          </div>
          <img
            src="/images/studio-desk.jpg"
            alt="Publishing desk with manuscripts and notebook"
            className="aspect-[16/10] w-full rounded-md object-cover"
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
          />
        </Container>
      </section>

      <section id="analytics" className="py-10">
        <Container>
          <h2 className="text-2xl">Audience preview</h2>
          <p className="text-charcoal/75 mt-2 text-sm">{sampleAnalytics.disclaimer}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Illustrative reads', value: sampleAnalytics.reads },
              { label: 'Illustrative followers', value: sampleAnalytics.followers },
              { label: 'Drafts', value: sampleAnalytics.drafts },
              { label: 'Published', value: sampleAnalytics.published },
            ].map((stat) => (
              <li key={stat.label}>
                <Card>
                  <p className="text-charcoal/60 text-xs tracking-wide uppercase">{stat.label}</p>
                  <p className="font-display text-forest mt-2 text-3xl">{stat.value}</p>
                  <div className="bg-sand mt-4 h-2 overflow-hidden rounded-full">
                    <div
                      className="bg-terracotta h-full rounded-full"
                      style={{
                        width: `${Math.max(12, Math.round((stat.value / maxReads) * 100))}%`,
                      }}
                    />
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="books" className="border-sand bg-sand/25 border-t py-10">
        <Container>
          <SectionHeading
            title="My Books"
            description="Sample manuscripts with cover thumbnails. You only see illustrative titles you “own” in this preview."
          />
          <ul className="mt-6 grid gap-4">
            {sampleBooks.slice(0, 4).map((book, index) => (
              <li key={book.id}>
                <Card className="grid gap-4 sm:grid-cols-[5.5rem_1fr] sm:items-center">
                  <BookCover book={book} showMeta={false} />
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg">{book.title}</h3>
                      <p className="text-charcoal/70 mt-1 text-sm">
                        {index === 0 ? 'Published (sample)' : 'Draft (sample)'} · {book.genre}
                      </p>
                      <p className="text-charcoal/55 mt-1 text-xs">
                        Chapters · Comments · Engagement — UI stubs until the API ships.
                      </p>
                    </div>
                    <span className="text-charcoal/55 text-sm">Local preview</span>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="drafts" className="py-10">
        <Container>
          <h2 className="text-2xl">Drafts</h2>
          <p className="text-charcoal/75 mt-2 text-sm">
            {sampleBooks.slice(1, 4).length} illustrative drafts — not stored on a server.
          </p>
        </Container>
      </section>

      <section id="published" className="border-sand border-t py-10">
        <Container>
          <h2 className="text-2xl">Published books</h2>
          <p className="text-charcoal/75 mt-2 text-sm">
            1 sample published title in this preview catalogue.
          </p>
        </Container>
      </section>

      <section id="settings" className="border-sand bg-sand/25 border-t py-10">
        <Container>
          <h2 className="text-2xl">Publication settings</h2>
          <p className="text-charcoal/75 mt-2 max-w-2xl text-sm">
            Visibility defaults, pen name and notification preferences will sync from your account
            when authentication is activated. Analytics above are labelled illustrative and are not
            production statistics.
          </p>
        </Container>
      </section>
    </div>
  )
}
