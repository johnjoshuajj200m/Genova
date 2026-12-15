import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/lib/routes'
import { sampleAnalytics, sampleBooks } from '@/lib/sampleData'

export function CreatorDashboardPage() {
  return (
    <div>
      <section className="border-sand border-b py-10">
        <Container className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Creator Studio"
            title="Dashboard preview"
            description="Layout for books, drafts and analytics. Publishing tools are marked Coming Soon where not implemented."
          />
          <ButtonLink to={routes.createBook}>Create book</ButtonLink>
        </Container>
        <Container className="mt-4">
          <SampleNotice />
        </Container>
      </section>

      <section id="analytics" className="py-10">
        <Container>
          <h2 className="text-2xl">Analytics preview</h2>
          <p className="text-charcoal/75 mt-2 text-sm">{sampleAnalytics.disclaimer}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-4">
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
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="books" className="border-sand bg-sand/25 border-t py-10">
        <Container>
          <SectionHeading
            title="Books and drafts"
            description="Illustrative list representing future manuscript management."
          />
          <ul className="mt-6 grid gap-4">
            {sampleBooks.map((book, index) => (
              <li key={book.id}>
                <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg">{book.title}</h3>
                    <p className="text-charcoal/70 mt-1 text-sm">
                      {index === 0 ? 'Published (sample)' : 'Draft (sample)'} · {book.genre}
                    </p>
                  </div>
                  <span className="text-charcoal/55 text-sm">Editing tools coming later</span>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  )
}
