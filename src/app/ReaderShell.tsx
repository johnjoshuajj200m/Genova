import { Outlet } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { AppNav } from '@/components/layout/AppNav'
import { readerNavItems } from '@/components/layout/navItems'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { routes } from '@/lib/routes'

export function ReaderShell() {
  return (
    <div className="bg-ivory flex min-h-screen flex-col">
      <header className="border-sand bg-ivory border-b">
        <Container className="flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-4">
            <Logo variant="nav" to={routes.home} />
            <p className="text-charcoal/70 hidden text-sm sm:block">Reader</p>
          </div>
          <ButtonLink to={routes.creator} variant="secondary">
            Creator Studio
          </ButtonLink>
        </Container>
      </header>
      <AppNav items={readerNavItems} ariaLabel="Reader sections" />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
