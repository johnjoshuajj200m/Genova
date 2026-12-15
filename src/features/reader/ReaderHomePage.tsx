import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { EmptyState } from '@/components/ui/EmptyState'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/lib/routes'
import { sampleAuthors, sampleBooks, sampleFeedItems } from '@/lib/sampleData'

export function ReaderHomePage() {
  return (
    <div>
      <section className="border-sand border-b py-10">
        <Container>
          <SectionHeading
            eyebrow="Reader"
            title="Your reading home"
            description="A responsive reader shell with feed, discovery and profile navigation. Groups and Messages remain Coming Soon."
          />
          <SampleNotice className="mt-4" />
        </Container>
      </section>

      <section className="py-10" aria-labelledby="feed-heading">
        <Container>
          <h2 id="feed-heading" className="text-2xl">
            Home feed
          </h2>
          <ul className="mt-5 grid gap-4">
            {sampleFeedItems.map((item) => (
              <li key={item.id}>
                <Card>
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="text-charcoal/70 mt-1 text-sm">{item.author}</p>
                  <p className="text-charcoal/85 mt-3 text-sm leading-relaxed">{item.excerpt}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="discover" className="border-sand bg-sand/30 border-y py-10">
        <Container>
          <SectionHeading
            title="Book discovery"
            description="Illustrative titles arranged for browsing patterns."
          />
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {sampleBooks.map((book) => (
              <li key={book.id}>
                <Card className="h-full">
                  <p className="text-terracotta text-xs tracking-wide uppercase">{book.genre}</p>
                  <h3 className="mt-2 text-lg">{book.title}</h3>
                  <p className="text-charcoal/70 mt-1 text-sm">{book.author}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="authors" className="py-10">
        <Container>
          <SectionHeading
            title="Featured authors"
            description="Sample author cards for discovery."
          />
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {sampleAuthors.map((author) => (
              <li key={author.id}>
                <Card>
                  <h3 className="text-lg">{author.displayName}</h3>
                  <p className="text-charcoal/80 mt-2 text-sm">{author.focus}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="profile" className="border-sand bg-sand/20 border-t py-10">
        <Container>
          <SectionHeading
            title="Profile"
            description="Profile settings and authentication arrive in Milestone 2. This shell only reserves navigation."
          />
          <div className="mt-6">
            <EmptyState
              title="Sign-in not available yet"
              description="Pseudonymous accounts and private profile controls are planned. No fake authentication is presented here."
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
