import { NavLink } from 'react-router-dom'
import type { AppNavItem } from '@/components/layout/navItems'
import { Badge } from '@/components/ui/Badge'

type AppNavProps = {
  items: AppNavItem[]
  ariaLabel: string
}

export function AppNav({ items, ariaLabel }: AppNavProps) {
  return (
    <nav aria-label={ariaLabel} className="border-sand bg-sand/40 border-b">
      <ul className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-6 py-2">
        {items.map((item) => (
          <li key={item.label} className="shrink-0">
            {item.comingSoon ? (
              <span className="text-charcoal/55 inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm">
                {item.label}
                <Badge tone="neutral">Coming soon</Badge>
              </span>
            ) : item.href ? (
              <a
                href={item.href}
                className="text-charcoal hover:bg-ivory/70 hover:text-forest inline-flex rounded-md px-3 py-2 text-sm transition-colors"
              >
                {item.label}
              </a>
            ) : item.to ? (
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-ivory text-forest'
                      : 'text-charcoal hover:bg-ivory/70 hover:text-forest'
                  }`
                }
                end
              >
                {item.label}
              </NavLink>
            ) : null}
          </li>
        ))}
      </ul>
    </nav>
  )
}
