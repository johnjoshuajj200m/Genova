import { useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { PreviewBanner } from '@/features/auth/PreviewBanner'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { NotificationsPanel } from '@/features/member/NotificationsPanel'
import { sampleNotifications, sampleThreads } from '@/lib/sampleMemberData'
import { routes } from '@/lib/routes'

const sideNav = [
  { to: routes.memberHome, label: 'Home', end: true },
  { to: routes.memberDiscover, label: 'Discover' },
  { to: routes.memberBookshelf, label: 'Bookshelf' },
  { to: routes.memberFollowing, label: 'Following' },
  { to: routes.memberGroups, label: 'Groups' },
  { to: routes.memberMessages, label: 'Messages' },
  { to: routes.memberProfile, label: 'My Profile' },
  { to: routes.creator, label: 'Creator Studio' },
] as const

const mobileNav = [
  { to: routes.memberHome, label: 'Home', end: true },
  { to: routes.memberDiscover, label: 'Discover' },
  { to: routes.memberBookshelf, label: 'Library' },
  { to: routes.memberMessages, label: 'Messages' },
  { to: routes.memberProfile, label: 'Profile' },
] as const

const navClass = ({ isActive }: { isActive: boolean }) =>
  `block rounded-md px-3 py-2 text-sm ${
    isActive ? 'bg-ivory text-forest font-medium' : 'text-charcoal/80 hover:bg-ivory/70'
  }`

export function MemberShell() {
  const { session, exitPreview } = usePreviewSession()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [notesOpen, setNotesOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const unreadNotes = sampleNotifications.filter((n) => n.unread).length
  const unreadMessages = sampleThreads.filter((t) => t.unread).length
  const display = session?.profile.displayName ?? 'Preview reader'

  function leavePreview() {
    exitPreview()
    navigate(routes.home)
  }

  return (
    <div className="bg-ivory flex min-h-screen flex-col pb-16 lg:pb-0">
      <PreviewBanner />
      <header className="border-sand bg-ivory/95 sticky top-0 z-20 border-b">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:px-6">
          <Logo variant="mark" to={routes.memberHome} className="h-9 w-9 shrink-0" />
          <span className="font-display text-forest hidden text-lg sm:inline">Genova</span>
          <label className="sr-only" htmlFor="member-search">
            Search books, authors and discussions
          </label>
          <input
            id="member-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search books, authors, discussions"
            className="border-forest/15 bg-sand/50 placeholder:text-charcoal/45 focus-visible:outline-terracotta min-w-0 flex-1 rounded-md border px-3 py-2 text-sm"
          />
          <button
            type="button"
            className="border-forest/15 relative rounded-md border px-2.5 py-2 text-sm"
            aria-label={`Notifications${unreadNotes ? `, ${unreadNotes} unread` : ''}`}
            onClick={() => setNotesOpen((v) => !v)}
          >
            Alerts
            {unreadNotes > 0 ? (
              <span className="bg-terracotta absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full" />
            ) : null}
          </button>
          <Link
            to={routes.memberMessages}
            className="border-forest/15 relative hidden rounded-md border px-2.5 py-2 text-sm no-underline sm:inline-flex"
            aria-label={`Messages${unreadMessages ? `, ${unreadMessages} unread` : ''}`}
          >
            Messages
            {unreadMessages > 0 ? (
              <span className="bg-terracotta absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full" />
            ) : null}
          </Link>
          <div className="relative">
            <button
              type="button"
              className="bg-forest text-ivory flex h-9 w-9 items-center justify-center rounded-full text-xs"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {display.slice(0, 1).toUpperCase()}
            </button>
            {menuOpen ? (
              <div
                role="menu"
                className="border-forest/15 bg-ivory absolute right-0 z-30 mt-2 w-52 rounded-md border p-2 shadow-sm"
              >
                <p className="text-charcoal/60 px-2 py-1 text-xs">{display}</p>
                <Link
                  role="menuitem"
                  to={routes.memberProfile}
                  className="hover:bg-sand block rounded-md px-2 py-2 text-sm no-underline"
                  onClick={() => setMenuOpen(false)}
                >
                  Account settings
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  className="hover:bg-sand w-full rounded-md px-2 py-2 text-left text-sm"
                  onClick={leavePreview}
                >
                  Exit preview
                </button>
              </div>
            ) : null}
          </div>
        </div>
        {notesOpen ? <NotificationsPanel onClose={() => setNotesOpen(false)} /> : null}
      </header>

      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-4 lg:grid-cols-[14rem_minmax(0,1fr)] lg:px-6 lg:py-6 xl:grid-cols-[14rem_minmax(0,1fr)_16rem]">
        <aside className="border-sand bg-sand/30 hidden rounded-md border p-3 lg:block">
          <p className="text-terracotta text-xs font-medium tracking-[0.16em] uppercase">
            Navigate
          </p>
          <nav aria-label="Member" className="mt-3 flex flex-col gap-1">
            {sideNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={'end' in item && item.end}
                className={navClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main id="main-content" className="min-w-0">
          <Outlet context={{ search }} />
        </main>

        <aside className="hidden xl:block">
          <MemberRightRail />
        </aside>
      </div>

      <nav
        aria-label="Mobile member"
        className="border-sand bg-ivory/95 fixed inset-x-0 bottom-0 z-20 border-t lg:hidden"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5 text-center text-[0.65rem]">
          {mobileNav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={'end' in item && item.end}
                className={({ isActive }) =>
                  `block px-1 py-3 no-underline ${isActive ? 'text-terracotta font-medium' : 'text-charcoal/70'}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

function MemberRightRail() {
  return (
    <div className="flex flex-col gap-4">
      <RightCard title="Continue reading">
        <p className="text-sm">Harbour at Low Tide — Chapter 2</p>
        <p className="text-charcoal/60 mt-1 text-xs">Illustrative progress 34%</p>
      </RightCard>
      <RightCard title="Suggested authors">
        <p className="text-sm">Amina Okoro · Kofi Mensah (sample)</p>
      </RightCard>
      <RightCard title="Trending books">
        <p className="text-sm">Night Market Cartography</p>
      </RightCard>
      <RightCard title="Recently published">
        <p className="text-sm">Soft Armour · Salt on the Mango Leaf</p>
      </RightCard>
      <RightCard title="Community activity">
        <p className="text-sm">3 sample discussions updated this week</p>
      </RightCard>
    </div>
  )
}

function RightCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-forest/10 bg-ivory rounded-md border p-4">
      <h2 className="text-lg">{title}</h2>
      <div className="text-charcoal/80 mt-2">{children}</div>
    </section>
  )
}
