import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { routes } from '@/lib/routes'
import { WireframeNotice } from '@/features/wireframes/WireframeNotice'

const links = [
  { to: routes.wireframeRegister, label: 'Registration' },
  { to: routes.wireframeLogin, label: 'Login' },
  { to: routes.wireframePasswordRecovery, label: 'Password recovery' },
  { to: routes.wireframeEmailVerification, label: 'Email verification' },
  { to: routes.wireframeAccountRecovery, label: 'Account recovery' },
  { to: routes.wireframeOnboarding, label: 'Onboarding' },
  { to: routes.wireframeDashboard, label: 'Desktop dashboard' },
  { to: routes.wireframeDashboardMobile, label: 'Mobile dashboard' },
] as const

export function WireframesIndexPage() {
  return (
    <Container className="py-10 sm:py-14">
      <SectionHeading
        eyebrow="Phase 2"
        title="Authenticated product wireframes"
        description="Design-system layouts for registration, recovery and the literary social app shell. Backend auth is not connected."
      />
      <div className="mt-6 max-w-xl">
        <WireframeNotice />
      </div>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {links.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className="border-forest/15 hover:border-terracotta/40 bg-sand/40 text-forest block rounded-md border px-4 py-3 no-underline transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-charcoal/70 mt-8 text-sm">
        <Link to={routes.home} className="text-terracotta">
          Return to public landing
        </Link>
      </p>
    </Container>
  )
}
