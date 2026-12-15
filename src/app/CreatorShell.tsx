import { Outlet } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { AppNav } from '@/components/layout/AppNav'
import { creatorNavItems } from '@/components/layout/navItems'
import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PreviewBanner } from '@/features/auth/PreviewBanner'
import { routes } from '@/lib/routes'

export function CreatorShell() {
  return (
    <div className="bg-ivory flex min-h-screen flex-col">
      <PreviewBanner />
      <header className="border-sand bg-ivory border-b">
        <Container className="flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-4">
            <Logo variant="mark" to={routes.memberHome} />
            <div className="hidden sm:block">
              <p className="font-display text-forest text-lg">Genova</p>
              <p className="text-charcoal/70 text-xs">Creator Studio</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <ButtonLink to={routes.memberHome} variant="ghost">
              Member home
            </ButtonLink>
            <ButtonLink to={routes.createBook} variant="secondary">
              Create book
            </ButtonLink>
          </div>
        </Container>
      </header>
      <AppNav items={creatorNavItems} ariaLabel="Creator studio sections" />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
