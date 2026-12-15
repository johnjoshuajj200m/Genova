import { Button } from '@/components/ui/Button'
import { brand } from '@/lib/brand'

export function HomePage() {
  return (
    <div>
      <section className="border-sand border-b bg-[linear-gradient(180deg,#F7F3EB_0%,#E6DDD0_100%)]">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <p className="text-terracotta text-sm font-medium tracking-[0.2em] uppercase">
            Milestone 0
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight sm:text-5xl">{brand.name}</h1>
          <p className="text-charcoal/85 mt-4 max-w-2xl text-lg leading-relaxed">
            {brand.tagline}. A digital publishing and community platform where African queer
            writers, readers and communities can discover stories, publish books, express themselves
            and connect with care.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button type="button">Foundation ready</Button>
            <Button type="button" variant="secondary">
              Docs in /docs
            </Button>
          </div>
        </div>
      </section>

      <section id="mission" className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-3xl">Mission</h2>
        <p className="text-charcoal/85 mt-4 max-w-3xl leading-relaxed">
          Genova exists to centre African queer literary voices with privacy, safety and
          craftsmanship. Product features such as the bookstore, social network, messaging and
          payments will arrive in later milestones after this foundation is stable.
        </p>
      </section>

      <section id="foundation" className="border-sand bg-sand/40 border-t">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-3xl">Engineering foundation</h2>
          <ul className="text-charcoal/90 mt-6 grid gap-4 text-sm leading-relaxed sm:grid-cols-2">
            <li className="border-forest/10 bg-ivory rounded-md border p-4">
              React, TypeScript and Vite with strict typing and path aliases.
            </li>
            <li className="border-forest/10 bg-ivory rounded-md border p-4">
              Tailwind CSS themed to the approved Genova palette and typography.
            </li>
            <li className="border-forest/10 bg-ivory rounded-md border p-4">
              Vitest and React Testing Library configured for component and unit tests.
            </li>
            <li className="border-forest/10 bg-ivory rounded-md border p-4">
              Modular structure prepared for Cloudflare Workers, D1 and R2.
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
