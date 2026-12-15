import { useMemo, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { BookCover } from '@/components/books/BookCover'
import { IconButton } from '@/components/ui/IconButton'
import {
  IconBell,
  IconBook,
  IconClose,
  IconCompass,
  IconFollow,
  IconHome,
  IconMessage,
  IconSearch,
  IconUser,
  IconUsers,
} from '@/components/ui/icons'
import { PreviewBanner } from '@/features/auth/PreviewBanner'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { NotificationsPanel } from '@/features/member/NotificationsPanel'
import {
  authorById,
  bookById,
  sampleContinueReading,
  sampleNotifications,
  sampleThreads,
} from '@/lib/sampleMemberData'
import { sampleAuthors, sampleBooks } from '@/lib/sampleData'
import { routes } from '@/lib/routes'

type SideNavItem = {
  to: string
  label: string
  end?: boolean
  icon: ReactNode
}

const sideNav: SideNavItem[] = [
  { to: routes.memberHome, label: 'Home', end: true, icon: <IconHome className="h-4 w-4" /> },
  { to: routes.memberDiscover, label: 'Discover', icon: <IconCompass className="h-4 w-4" /> },
  { to: routes.memberCommunity, label: 'Community', icon: <IconUsers className="h-4 w-4" /> },
  { to: routes.memberFollowing, label: 'Following', icon: <IconFollow className="h-4 w-4" /> },
  { to: routes.memberBookshelf, label: 'Bookshelf', icon: <IconBook className="h-4 w-4" /> },
  { to: routes.memberMessages, label: 'Messages', icon: <IconMessage className="h-4 w-4" /> },
  { to: routes.memberProfile, label: 'My Profile', icon: <IconUser className="h-4 w-4" /> },
  { to: routes.creator, label: 'Creator Studio', icon: <IconBook className="h-4 w-4" /> },
  { to: routes.memberSettings, label: 'Settings', icon: <IconMoreSettings /> },
]

const mobileNav = [
  { to: routes.memberHome, label: 'Home', end: true, icon: IconHome },
  { to: routes.memberDiscover, label: 'Discover', icon: IconCompass },
  { to: routes.memberCommunity, label: 'Community', icon: IconUsers },
  { to: routes.memberBookshelf, label: 'Bookshelf', icon: IconBook },
  { to: routes.memberProfile, label: 'Profile', icon: IconUser },
] as const

const navClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm no-underline ${
    isActive ? 'bg-ivory text-forest font-medium' : 'text-charcoal/80 hover:bg-ivory/70'
  }`

function IconMoreSettings() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

export function MemberShell() {
  const { session, exitPreview } = usePreviewSession()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [notesOpen, setNotesOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const unreadNotes = sampleNotifications.filter((n) => n.unread).length
  const unreadMessages = sampleThreads.filter((t) => t.unread).length
  const display = session?.profile.displayName ?? 'Preview reader'

  function leavePreview() {
    exitPreview()
    navigate(routes.home)
  }

  return (
    <div className="bg-ivory flex min-h-screen flex-col pb-[4.5rem] lg:pb-0">
      <PreviewBanner />
      <header className="border-sand bg-ivory/95 sticky top-0 z-20 border-b">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 lg:px-6">
          <Logo variant="mark" to={routes.memberHome} className="h-9 w-9 shrink-0" />
          <span className="font-display text-forest hidden text-lg md:inline">Genova</span>

          <div className="mx-1 hidden min-w-0 flex-1 sm:block">
            <label className="sr-only" htmlFor="member-search">
              Search books, authors, genres and discussions
            </label>
            <div className="relative">
              <IconSearch className="text-charcoal/45 pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <input
                id="member-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search books, authors, genres…"
                className="border-forest/15 bg-sand/40 placeholder:text-charcoal/45 focus-visible:outline-terracotta w-full rounded-md border py-2 pr-3 pl-9 text-sm"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <IconButton
              label="Open search"
              className="sm:hidden"
              onClick={() => setMobileSearchOpen(true)}
            >
              <IconSearch className="h-5 w-5" />
            </IconButton>
            <IconButton
              label={`Notifications${unreadNotes ? `, ${unreadNotes} unread` : ''}`}
              active={notesOpen}
              badge={unreadNotes > 0}
              onClick={() => {
                setNotesOpen((v) => !v)
                setMenuOpen(false)
              }}
            >
              <IconBell className="h-5 w-5" />
            </IconButton>
            <Link
              to={routes.memberMessages}
              className="border-forest/15 relative inline-flex h-10 w-10 items-center justify-center rounded-md border no-underline"
              aria-label={`Messages${unreadMessages ? `, ${unreadMessages} unread` : ''}`}
              title="Messages"
            >
              <IconMessage className="text-charcoal/80 h-5 w-5" />
              {unreadMessages > 0 ? (
                <span
                  className="bg-terracotta absolute top-1.5 right-1.5 h-2 w-2 rounded-full"
                  aria-hidden
                />
              ) : null}
            </Link>
            <div className="relative">
              <button
                type="button"
                className="bg-forest text-ivory flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium"
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label="Account menu"
                title="Account menu"
                onClick={() => {
                  setMenuOpen((v) => !v)
                  setNotesOpen(false)
                }}
              >
                {display.slice(0, 1).toUpperCase()}
              </button>
              {menuOpen ? (
                <div
                  role="menu"
                  className="border-forest/15 bg-ivory absolute right-0 z-30 mt-2 w-56 rounded-md border p-2 shadow-sm"
                >
                  <p className="text-charcoal/60 px-2 py-1 text-xs">{display}</p>
                  <Link
                    role="menuitem"
                    to={routes.memberProfile}
                    className="hover:bg-sand block rounded-md px-2 py-2 text-sm no-underline"
                    onClick={() => setMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    role="menuitem"
                    to={routes.memberSettings}
                    className="hover:bg-sand block rounded-md px-2 py-2 text-sm no-underline"
                    onClick={() => setMenuOpen(false)}
                  >
                    Settings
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
        </div>
        {notesOpen ? <NotificationsPanel onClose={() => setNotesOpen(false)} /> : null}
      </header>

      {mobileSearchOpen ? (
        <div
          className="bg-ivory/98 fixed inset-0 z-40 flex flex-col sm:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="border-sand flex items-center gap-2 border-b px-3 py-3">
            <IconSearch className="text-charcoal/45 h-5 w-5 shrink-0" />
            <label className="sr-only" htmlFor="member-search-mobile">
              Search books, authors, genres and discussions
            </label>
            <input
              id="member-search-mobile"
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search books, authors, genres…"
              className="placeholder:text-charcoal/45 focus-visible:outline-terracotta min-w-0 flex-1 bg-transparent py-2 text-base"
            />
            <IconButton label="Close search" onClick={() => setMobileSearchOpen(false)}>
              <IconClose className="h-5 w-5" />
            </IconButton>
          </div>
          <MobileSearchResults query={search} onNavigate={() => setMobileSearchOpen(false)} />
        </div>
      ) : null}

      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-5 px-3 py-4 sm:px-4 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-6 lg:px-6 lg:py-6 xl:grid-cols-[13.5rem_minmax(0,1fr)_15.5rem]">
        <aside className="border-sand bg-sand/25 hidden self-start rounded-md border p-3 lg:block">
          <p className="text-terracotta text-xs font-medium tracking-[0.16em] uppercase">
            Navigate
          </p>
          <nav aria-label="Member" className="mt-3 flex flex-col gap-0.5">
            {sideNav.map((item) => (
              <NavLink key={item.to} to={item.to} end={Boolean(item.end)} className={navClass}>
                <span className="text-charcoal/55">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main id="main-content" className="min-w-0">
          <Outlet context={{ search }} />
        </main>

        <aside className="hidden self-start xl:block">
          <MemberRightRail />
        </aside>
      </div>

      <nav
        aria-label="Mobile member"
        className="border-sand bg-ivory/95 fixed inset-x-0 bottom-0 z-20 border-t lg:hidden"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {mobileNav.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={'end' in item && item.end}
                  className={({ isActive }) =>
                    `flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 py-2 text-[0.65rem] no-underline ${
                      isActive ? 'text-terracotta font-medium' : 'text-charcoal/65'
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

function MobileSearchResults({ query, onNavigate }: { query: string; onNavigate: () => void }) {
  const q = query.trim().toLowerCase()
  const books = useMemo(() => {
    if (!q) return sampleBooks.slice(0, 4)
    return sampleBooks.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q),
    )
  }, [q])
  const authors = useMemo(() => {
    if (!q) return sampleAuthors.slice(0, 3)
    return sampleAuthors.filter((a) => a.displayName.toLowerCase().includes(q))
  }, [q])

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4">
      <p className="text-charcoal/55 text-xs">
        {q ? 'Matching sample catalogue' : 'Suggested from sample catalogue'}
      </p>
      <ul className="mt-3 flex flex-col gap-3">
        {books.map((book) => (
          <li key={book.id}>
            <Link
              to={routes.memberDiscover}
              className="flex gap-3 no-underline"
              onClick={onNavigate}
            >
              <img
                src={book.coverSrc}
                alt=""
                className="border-forest/10 h-16 w-12 rounded object-cover"
              />
              <span>
                <span className="text-forest block text-sm font-medium">{book.title}</span>
                <span className="text-charcoal/65 block text-xs">{book.author}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {authors.length > 0 ? (
        <>
          <p className="text-charcoal/55 mt-6 text-xs">Authors</p>
          <ul className="mt-2 flex flex-col gap-2">
            {authors.map((author) => (
              <li key={author.id}>
                <Link
                  to={routes.memberFollowing}
                  className="text-forest text-sm no-underline"
                  onClick={onNavigate}
                >
                  {author.displayName}
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {q && books.length === 0 && authors.length === 0 ? (
        <p className="text-charcoal/70 mt-6 text-sm">No sample matches for “{query}”.</p>
      ) : null}
    </div>
  )
}

function MemberRightRail() {
  const continueBook = bookById(sampleContinueReading.bookId)
  const suggested = sampleAuthors.slice(0, 2)
  const trending = sampleBooks.slice(1, 3)
  const recent = sampleBooks.slice(3, 5)

  return (
    <div className="flex flex-col gap-4">
      <RightCard title="Continue reading">
        {continueBook ? (
          <Link to={`${routes.memberRead}/${continueBook.id}`} className="flex gap-3 no-underline">
            <BookCover book={continueBook} showMeta={false} className="w-14 shrink-0" />
            <div>
              <p className="text-forest text-sm leading-snug font-medium">{continueBook.title}</p>
              <p className="text-charcoal/65 mt-1 text-xs">{sampleContinueReading.chapterLabel}</p>
              <p className="text-charcoal/55 mt-1 text-xs">{sampleContinueReading.progressLabel}</p>
            </div>
          </Link>
        ) : null}
      </RightCard>
      <RightCard title="Suggested authors">
        <ul className="flex flex-col gap-3">
          {suggested.map((author) => (
            <li key={author.id} className="flex items-center gap-2">
              <img src={author.portraitSrc} alt="" className="h-9 w-9 rounded-full object-cover" />
              <div>
                <p className="text-sm leading-snug">{author.displayName}</p>
                <p className="text-charcoal/55 text-xs">{author.focus}</p>
              </div>
            </li>
          ))}
        </ul>
      </RightCard>
      <RightCard title="Trending">
        <ul className="flex flex-col gap-3">
          {trending.map((book) => (
            <li key={book.id} className="flex gap-2">
              <img
                src={book.coverSrc}
                alt=""
                className="border-forest/10 h-14 w-10 rounded object-cover"
              />
              <div>
                <p className="text-sm leading-snug">{book.title}</p>
                <p className="text-charcoal/55 text-xs">{book.author}</p>
              </div>
            </li>
          ))}
        </ul>
      </RightCard>
      <RightCard title="Recently published">
        <ul className="flex flex-col gap-2">
          {recent.map((book) => (
            <li key={book.id} className="text-sm">
              {book.title}
              <span className="text-charcoal/55 block text-xs">
                {authorById(book.authorId)?.displayName}
              </span>
            </li>
          ))}
        </ul>
      </RightCard>
    </div>
  )
}

function RightCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-forest/10 bg-ivory rounded-md border p-4">
      <h2 className="font-display text-forest text-base">{title}</h2>
      <div className="text-charcoal/80 mt-3">{children}</div>
    </section>
  )
}
