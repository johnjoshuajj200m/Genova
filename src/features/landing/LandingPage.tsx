import { Logo } from '@/components/brand/Logo'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { brand } from '@/lib/brand'
import { routes } from '@/lib/routes'
import { sampleAuthors, sampleFeaturedBook } from '@/lib/sampleData'

export function LandingPage() {
  return (
    <div>
      <section className="border-sand border-b bg-[linear-gradient(180deg,#F7F3EB_0%,#E6DDD0_55%,#F7F3EB_100%)]">
        <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-terracotta text-sm font-medium tracking-[0.2em] uppercase">
              {brand.tagline}
            </p>
            <h1 className="mt-4 max-w-xl text-4xl leading-tight text-balance sm:text-5xl">
              A home for African queer stories, carefully told.
            </h1>
            <p className="text-charcoal/85 mt-5 max-w-xl text-lg leading-relaxed">
              Genova is a publishing and community platform where writers, readers and communities
              can discover books, share creative work and connect with care — with privacy and
              safety at the centre.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={routes.explore} size="lg">
                Explore Stories
              </ButtonLink>
              <ButtonLink to={routes.creator} variant="secondary" size="lg">
                Start Writing
              </ButtonLink>
            </div>
          </div>
          <div className="justify-self-center lg:justify-self-end">
            <Logo variant="full" to={null} className="max-w-xs sm:max-w-sm" />
          </div>
        </Container>
      </section>

      <section className="py-section-sm sm:py-section" aria-labelledby="featured-heading">
        <Container>
          <SectionHeading
            id="featured-heading"
            eyebrow="Featured book"
            title="Sample spotlight for design review"
            description="This presentation uses clearly labelled illustrative content. Live catalogue data arrives in later milestones."
          />
          <SampleNotice className="mt-4" />
          <Card className="mt-6 grid gap-6 sm:grid-cols-[10rem_1fr]">
            <div
              className="bg-forest text-ivory flex aspect-[3/4] items-end rounded-md p-4"
              aria-hidden="true"
            >
              <span className="font-display text-lg leading-snug">{sampleFeaturedBook.title}</span>
            </div>
            <div>
              <p className="text-terracotta text-sm tracking-wide uppercase">
                {sampleFeaturedBook.genre}
              </p>
              <h3 className="mt-2 text-2xl">{sampleFeaturedBook.title}</h3>
              <p className="text-charcoal/70 mt-1 text-sm">{sampleFeaturedBook.author}</p>
              <p className="text-charcoal/85 mt-4 leading-relaxed">{sampleFeaturedBook.blurb}</p>
              <div className="mt-6">
                <ButtonLink to={routes.explore} variant="secondary">
                  Browse sample stories
                </ButtonLink>
              </div>
            </div>
          </Card>
        </Container>
      </section>

      <section className="border-sand bg-sand/35 py-section-sm sm:py-section border-y">
        <Container>
          <SectionHeading
            eyebrow="Community"
            title="A literary space built for belonging"
            description="Genova is designed for African queer writers and readers who need a welcoming place to publish, discover and gather — without treating safety as an afterthought."
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                title: 'Discover',
                body: 'Find stories and voices that feel close to home and expansive at once.',
              },
              {
                title: 'Publish',
                body: 'A future studio for drafts, books and publishing tools — previewed in Milestone 1.',
              },
              {
                title: 'Connect',
                body: 'Community features will arrive carefully, with privacy controls and moderation.',
              },
            ].map((item) => (
              <li key={item.title} className="border-forest/10 bg-ivory rounded-md border p-5">
                <h3 className="text-xl">{item.title}</h3>
                <p className="text-charcoal/80 mt-2 text-sm leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-section-sm sm:py-section" aria-labelledby="authors-heading">
        <Container>
          <SectionHeading
            id="authors-heading"
            eyebrow="Author discovery"
            title="Meet illustrative sample authors"
            description="These profiles are placeholders for layout and discovery patterns only."
          />
          <SampleNotice className="mt-4" />
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {sampleAuthors.map((author) => (
              <li key={author.id}>
                <Card>
                  <h3 className="text-xl">{author.displayName}</h3>
                  <p className="text-charcoal/80 mt-2 text-sm">{author.focus}</p>
                  <p className="text-charcoal/60 mt-3 text-xs tracking-wide uppercase">
                    {author.locationLabel}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink to={routes.reader}>Open reader shell</ButtonLink>
          </div>
        </Container>
      </section>
    </div>
  )
}
