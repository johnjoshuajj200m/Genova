import { routes } from '@/lib/routes'

export type AppNavItem = {
  to?: string
  href?: string
  label: string
  comingSoon?: boolean
}

export const readerNavItems: AppNavItem[] = [
  { to: routes.reader, label: 'Home feed' },
  { href: '#discover', label: 'Discover' },
  { href: '#authors', label: 'Authors' },
  { href: '#profile', label: 'Profile' },
  { label: 'Groups', comingSoon: true },
  { label: 'Messages', comingSoon: true },
]

export const creatorNavItems: AppNavItem[] = [
  { to: routes.creator, label: 'Dashboard' },
  { href: '#books', label: 'Books & drafts' },
  { href: '#analytics', label: 'Analytics' },
  { to: routes.createBook, label: 'Create book' },
  { label: 'Publishing tools', comingSoon: true },
]
