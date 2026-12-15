import { routes } from '@/lib/routes'

export type AppNavItem = {
  to?: string
  href?: string
  label: string
  comingSoon?: boolean
}

export const creatorNavItems: AppNavItem[] = [
  { to: routes.creator, label: 'Dashboard' },
  { href: '#books', label: 'My Books' },
  { href: '#drafts', label: 'Drafts' },
  { href: '#published', label: 'Published' },
  { href: '#analytics', label: 'Analytics' },
  { to: routes.createBook, label: 'Create book' },
  { href: '#settings', label: 'Publication settings' },
  { label: 'Publishing tools', comingSoon: true },
]
