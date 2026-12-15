import { brand } from '@/lib/brand'

export function SiteHeader() {
  return (
    <header className="border-sand bg-ivory/95 border-b">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <div>
          <p className="font-display text-forest text-2xl tracking-wide">{brand.name}</p>
          <p className="text-charcoal/70 mt-0.5 text-xs tracking-wide uppercase">{brand.tagline}</p>
        </div>
        <nav aria-label="Primary" className="hidden sm:block">
          <ul className="text-charcoal flex items-center gap-6 text-sm">
            <li>
              <a className="hover:text-terracotta" href="#mission">
                Mission
              </a>
            </li>
            <li>
              <a className="hover:text-terracotta" href="#foundation">
                Foundation
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
