import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/lib/routes'
import { sampleBooks } from '@/lib/sampleData'

export function ExplorePage() {
  return (
    <section className="py-section-sm sm:py-section">
      <Container>
        <SectionHeading
          eyebrow="Explore"
          title="Sample story discovery"
          description="A public discovery layout using illustrative books. Search, filters and live catalogue are not implemented yet."
        />
        <SampleNotice className="mt-4" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sampleBooks.map((book) => (
            <li key={book.id}>
              <Card className="h-full">
                <p className="text-terracotta text-xs tracking-wide uppercase">{book.genre}</p>
                <h3 className="mt-2 text-xl">{book.title}</h3>
                <p className="text-charcoal/70 mt-1 text-sm">{book.author}</p>
                <p className="text-charcoal/85 mt-3 text-sm leading-relaxed">{book.blurb}</p>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={routes.reader}>Continue in reader</ButtonLink>
          <ButtonLink to={routes.home} variant="secondary">
            Back to home
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
