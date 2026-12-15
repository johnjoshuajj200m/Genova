import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { routes } from '@/lib/routes'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors hover:text-terracotta ${isActive ? 'text-terracotta' : 'text-charcoal'}`

export function PublicHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="border-sand bg-ivory/95 border-b">
      <Container className="flex items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <Logo variant="mark" />
          <span className="font-display text-forest text-lg sm:text-xl">Genova</span>
        </div>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <NavLink to={routes.home} className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to={routes.explore} className={navLinkClass}>
            Explore
          </NavLink>
          <NavLink to={routes.about} className={navLinkClass}>
            About
          </NavLink>
          <NavLink to={routes.reader} className={navLinkClass}>
            Reader
          </NavLink>
          <NavLink to={routes.creator} className={navLinkClass}>
            Studio
          </NavLink>
          <ButtonLink to={routes.explore} size="md">
            Explore Stories
          </ButtonLink>
        </nav>
        <button
          type="button"
          className="border-forest/15 text-forest rounded-md border px-3 py-2 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
      </Container>
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile primary"
          className="border-sand bg-ivory border-t md:hidden"
        >
          <Container className="flex flex-col gap-3 py-4">
            <NavLink to={routes.home} className={navLinkClass} end onClick={() => setOpen(false)}>
              Home
            </NavLink>
            <NavLink to={routes.explore} className={navLinkClass} onClick={() => setOpen(false)}>
              Explore
            </NavLink>
            <NavLink to={routes.about} className={navLinkClass} onClick={() => setOpen(false)}>
              About
            </NavLink>
            <NavLink to={routes.reader} className={navLinkClass} onClick={() => setOpen(false)}>
              Reader
            </NavLink>
            <NavLink to={routes.creator} className={navLinkClass} onClick={() => setOpen(false)}>
              Studio
            </NavLink>
            <ButtonLink to={routes.explore} onClick={() => setOpen(false)}>
              Explore Stories
            </ButtonLink>
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
