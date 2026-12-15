import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { routes } from '@/lib/routes'
import { WireframeNotice } from '@/features/wireframes/WireframeNotice'

const sidebarItems = [
  'Home',
  'Discover',
  'Bookshelf',
  'Following',
  'Groups',
  'Messages',
  'My Profile',
  'Creator Studio',
] as const

const feedCards = [
  {
    kind: 'New chapter',
    title: 'Letters from the Orange Grove — Chapter 4',
    body: 'Sample feed card for a newly published chapter.',
  },
  {
    kind: 'Discussion',
    title: 'How do you annotate diaspora romance?',
    body: 'Community discussion starter — architecture preview only.',
  },
  {
    kind: 'Author update',
    title: 'Naledi Dube (sample) shared Soft Armour notes',
    body: 'Author update card for the literary social feed.',
  },
] as const

function TopBar() {
  return (
    <header className="border-sand bg-ivory/95 sticky top-0 z-10 border-b">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 lg:px-6">
        <Logo variant="mark" to={routes.wireframes} />
        <span className="font-display text-forest hidden text-lg sm:inline">Genova</span>
        <label className="sr-only" htmlFor="wireframe-search">
          Global search
        </label>
        <input
          id="wireframe-search"
          className="border-forest/15 bg-sand/50 placeholder:text-charcoal/45 focus-visible:outline-terracotta min-w-0 flex-1 rounded-md border px-3 py-2 text-sm"
          placeholder="Search books, authors, discussions"
          disabled
        />
        <button
          type="button"
          className="border-forest/15 text-forest rounded-md border px-3 py-2 text-sm"
          disabled
          aria-label="Messages"
        >
          Messages
        </button>
        <button
          type="button"
          className="border-forest/15 text-forest rounded-md border px-3 py-2 text-sm"
          disabled
          aria-label="Notifications"
        >
          Alerts
        </button>
        <div
          className="bg-forest text-ivory flex h-9 w-9 items-center justify-center rounded-full text-xs"
          aria-hidden="true"
        >
          You
        </div>
      </div>
    </header>
  )
}

export function WireframeDashboardDesktopPage() {
  return (
    <div className="bg-ivory min-h-screen">
      <TopBar />
      <div className="mx-auto max-w-7xl px-4 py-4 lg:px-6">
        <WireframeNotice />
        <div className="mt-4 grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)_16rem]">
          <aside className="border-sand bg-sand/30 hidden rounded-md border p-3 lg:block">
            <p className="text-terracotta text-xs font-medium tracking-[0.16em] uppercase">
              Navigate
            </p>
            <nav aria-label="App sidebar" className="mt-3 flex flex-col gap-1">
              {sidebarItems.map((item) => (
                <span
                  key={item}
                  className={`rounded-md px-3 py-2 text-sm ${
                    item === 'Home' ? 'bg-ivory text-forest font-medium' : 'text-charcoal/80'
                  }`}
                >
                  {item}
                </span>
              ))}
            </nav>
          </aside>

          <section aria-labelledby="feed-heading">
            <h1 id="feed-heading" className="text-2xl sm:text-3xl">
              Home
            </h1>
            <p className="text-charcoal/75 mt-1 text-sm">
              Community posts, new publications, chapters and discussions.
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {feedCards.map((card) => (
                <li key={card.title}>
                  <Card>
                    <p className="text-terracotta text-xs tracking-wide uppercase">{card.kind}</p>
                    <h2 className="mt-1 text-xl">{card.title}</h2>
                    <p className="text-charcoal/80 mt-2 text-sm leading-relaxed">{card.body}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </section>

          <aside className="hidden flex-col gap-4 lg:flex">
            <Card>
              <h2 className="text-lg">Continue reading</h2>
              <p className="text-charcoal/75 mt-2 text-sm">Harbour at Low Tide — Ch. 2</p>
            </Card>
            <Card>
              <h2 className="text-lg">Suggested authors</h2>
              <p className="text-charcoal/75 mt-2 text-sm">Amina Okoro · Kofi Mensah (sample)</p>
            </Card>
            <Card>
              <h2 className="text-lg">Trending books</h2>
              <p className="text-charcoal/75 mt-2 text-sm">Night Market Cartography</p>
            </Card>
            <Card>
              <h2 className="text-lg">Recently published</h2>
              <p className="text-charcoal/75 mt-2 text-sm">Soft Armour · Salt on the Mango Leaf</p>
            </Card>
          </aside>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={routes.wireframeDashboardMobile} variant="secondary">
            Mobile layout
          </ButtonLink>
          <ButtonLink to={routes.wireframes} variant="ghost">
            Wireframe index
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}

export function WireframeDashboardMobilePage() {
  const bottom = ['Home', 'Discover', 'Library', 'Messages', 'Profile'] as const

  return (
    <div className="bg-ivory border-sand mx-auto min-h-screen max-w-md border-x">
      <header className="border-sand flex items-center justify-between border-b px-4 py-3">
        <Logo variant="mark" to={routes.wireframes} className="h-9 w-9" />
        <p className="font-display text-forest text-lg">Genova</p>
        <button
          type="button"
          className="border-forest/15 rounded-md border px-2 py-1 text-xs"
          disabled
        >
          Search
        </button>
      </header>
      <main className="px-4 py-4 pb-24">
        <WireframeNotice />
        <h1 className="mt-4 text-2xl">Home</h1>
        <p className="text-charcoal/75 mt-1 text-sm">Compact single-column literary feed.</p>
        <ul className="mt-5 flex flex-col gap-3">
          {feedCards.map((card) => (
            <li key={card.title}>
              <Card className="p-4">
                <p className="text-terracotta text-xs uppercase">{card.kind}</p>
                <h2 className="mt-1 text-lg">{card.title}</h2>
                <p className="text-charcoal/80 mt-2 text-sm">{card.body}</p>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link to={routes.wireframeDashboard} className="text-terracotta">
            View desktop dashboard wireframe
          </Link>
        </p>
      </main>
      <nav
        aria-label="Mobile bottom navigation"
        className="border-sand bg-ivory/95 fixed bottom-0 left-1/2 w-full max-w-md -translate-x-1/2 border-t"
      >
        <ul className="grid grid-cols-5 text-center text-[0.65rem]">
          {bottom.map((item) => (
            <li key={item} className="px-1 py-3">
              <span
                className={item === 'Home' ? 'text-terracotta font-medium' : 'text-charcoal/70'}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
