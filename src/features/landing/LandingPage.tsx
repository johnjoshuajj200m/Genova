import { AuthorCard } from '@/components/authors/AuthorCard'
import { Logo } from '@/components/brand/Logo'
import { BookCover } from '@/components/books/BookCover'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/lib/routes'
import { sampleAuthors, sampleBooks, sampleFeaturedBook } from '@/lib/sampleData'

export function LandingPage() {
  const newReleases = sampleBooks.slice(0, 4)
  const featuredAuthors = sampleAuthors.slice(0, 3)

  return (
    <div>
      <section className="border-sand relative isolate overflow-hidden border-b">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <img
            src="/images/hero-literary-shelf.jpg"
            alt=""
            className="h-full w-full object-cover object-[70%_center]"
            width={1280}
            height={720}
            decoding="async"
          />
          <div className="from-ivory via-ivory/95 to-ivory/25 sm:via-ivory/90 sm:to-ivory/20 absolute inset-0 bg-gradient-to-r" />
        </div>
        <Container className="py-10 sm:py-12 lg:py-14">
          <div className="max-w-xl lg:max-w-2xl">
            <Logo variant="compact" to={null} className="mb-5 max-w-[11rem] sm:max-w-[13rem]" />
            <p className="text-terracotta text-sm font-medium tracking-[0.18em] uppercase">
              African queer literature
            </p>
            <h1 className="mt-3 text-3xl leading-[1.15] text-balance sm:text-4xl lg:text-5xl">
              Independent publishing for stories that deserve a careful home.
            </h1>
            <p className="text-charcoal/85 mt-4 max-w-lg text-base leading-relaxed sm:text-lg">
              Genova is building a bookstore and writing studio for African queer authors and
              readers—centred on craft, privacy and the right to earn from creative work.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={routes.explore} size="lg">
                Browse the sample catalogue
              </ButtonLink>
              <ButtonLink to={routes.creator} variant="secondary" size="lg">
                Open Creator Studio
              </ButtonLink>
            </div>
            <p className="text-charcoal/60 mt-4 text-xs">
              Demonstration covers and authors below are labelled sample content.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16" aria-labelledby="featured-heading">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="featured-heading"
              eyebrow="Featured sample"
              title={sampleFeaturedBook.title}
              description={sampleFeaturedBook.blurb}
            />
            <SampleNotice className="sm:max-w-xs" />
          </div>
          <div className="mt-8 grid items-start gap-8 md:grid-cols-[14rem_1fr] lg:grid-cols-[16rem_1fr]">
            <BookCover book={sampleFeaturedBook} showMeta={false} />
            <div>
              <p className="text-terracotta text-sm tracking-wide uppercase">
                {sampleFeaturedBook.theme}
              </p>
              <h3 className="font-display mt-2 text-3xl">{sampleFeaturedBook.title}</h3>
              <p className="text-charcoal/70 mt-1">{sampleFeaturedBook.author}</p>
              <p className="text-charcoal/85 mt-4 max-w-2xl leading-relaxed">
                {sampleFeaturedBook.blurb}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink to={routes.explore}>See all sample titles</ButtonLink>
                <ButtonLink to={routes.reader} variant="secondary">
                  Enter the reader
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-sand bg-sand/35 border-y py-12 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Sample catalogue"
            title="New releases for design review"
            description="Six original demonstration covers spanning romance, history, essays and literary fiction."
          />
          <SampleNotice className="mt-4" />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newReleases.map((book) => (
              <li key={book.id}>
                <BookCover book={book} />
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ButtonLink to={routes.explore} variant="secondary">
              View full sample grid
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16" aria-labelledby="authors-heading">
        <Container>
          <SectionHeading
            id="authors-heading"
            eyebrow="Writers"
            title="Sample authors on Genova"
            description="Illustrated portraits introduce how author pages may feel once publishing opens."
          />
          <SampleNotice className="mt-4" />
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {featuredAuthors.map((author) => (
              <li key={author.id}>
                <AuthorCard author={author} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-sand bg-forest text-ivory border-y">
        <Container className="grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="text-terracotta text-sm font-medium tracking-[0.18em] uppercase">
              Community
            </p>
            <h2 className="text-ivory mt-3 text-3xl sm:text-4xl">
              A literary circle that treats privacy as part of the craft.
            </h2>
            <p className="text-ivory/85 mt-4 text-base leading-relaxed">
              Genova is for African queer writers and readers who need room to publish, gather and
              be paid for their work—without turning safety into an afterthought.
            </p>
            <div className="mt-6">
              <ButtonLink to={routes.about} variant="secondary">
                Read about Genova
              </ButtonLink>
            </div>
          </div>
          <img
            src="/images/community-circle.jpg"
            alt="Illustration of readers and writers sharing books in a courtyard"
            className="aspect-[16/10] w-full rounded-md object-cover"
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
          />
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="grid items-center gap-8 lg:grid-cols-2">
          <img
            src="/images/studio-desk.jpg"
            alt="Writer desk with manuscript pages and notebook"
            className="aspect-[16/10] w-full rounded-md object-cover"
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
          />
          <div>
            <SectionHeading
              eyebrow="For writers"
              title="A studio built for drafts, books and income."
              description="Creator Studio previews the publishing workspace. Authentication and payments arrive in later milestones—nothing here pretends to be live."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={routes.creator}>Preview Creator Studio</ButtonLink>
              <ButtonLink to={routes.createBook} variant="secondary">
                Create book placeholder
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
