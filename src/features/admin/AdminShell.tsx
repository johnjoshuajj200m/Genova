import { NavLink, Outlet } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { routes } from '@/lib/routes'

const items = [
  { to: routes.admin, label: 'Overview', end: true },
  { to: routes.adminUsers, label: 'Users' },
  { to: routes.adminPublications, label: 'Publications' },
  { to: routes.adminReports, label: 'Reported content' },
  { to: routes.adminVerification, label: 'Author verification' },
  { to: routes.adminSafety, label: 'Community safety' },
  { to: routes.adminAnalytics, label: 'Platform analytics' },
  { to: routes.adminSettings, label: 'System settings' },
] as const

export function AdminShell() {
  return (
    <div className="bg-ivory min-h-screen">
      <div
        role="status"
        className="border-terracotta/50 bg-terracotta/20 text-charcoal border-b px-4 py-2 text-center text-xs sm:text-sm"
      >
        Platform admin console UI only. Hiding nav is not authorization — server-side admin role is
        required before any real moderation actions.
      </div>
      <header className="border-sand border-b">
        <Container className="flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            <Logo variant="mark" to={routes.home} />
            <div>
              <p className="font-display text-forest text-lg">Genova Admin</p>
              <p className="text-charcoal/65 text-xs">Illustrative console</p>
            </div>
          </div>
          <ButtonLink to={routes.home} variant="secondary">
            Public site
          </ButtonLink>
        </Container>
      </header>
      <Container className="grid gap-6 py-6 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Admin" className="border-sand bg-sand/30 h-fit rounded-md border p-3">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={'end' in item && item.end}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2 text-sm no-underline ${
                      isActive ? 'bg-ivory text-forest font-medium' : 'text-charcoal/80'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <main id="main-content">
          <Outlet />
        </main>
      </Container>
    </div>
  )
}
