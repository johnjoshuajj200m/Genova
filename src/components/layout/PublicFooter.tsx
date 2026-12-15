import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { Container } from '@/components/ui/Container'
import { brand } from '@/lib/brand'
import { routes } from '@/lib/routes'

export function PublicFooter() {
  return (
    <footer className="border-sand bg-forest text-ivory border-t">
      <Container className="grid gap-8 py-10 sm:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="bg-ivory inline-flex items-center gap-3 rounded-md px-3 py-2">
            <Logo variant="mark" to={routes.home} />
            <span className="font-display text-forest text-lg">{brand.wordmark}</span>
          </div>
          <p className="text-ivory/85 mt-4 max-w-md text-sm leading-relaxed">
            An independent publishing home for African queer literature—built for craft, privacy and
            writers who deserve to earn from their work.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-ivory/70 font-medium tracking-wide uppercase">Explore</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link className="hover:underline" to={routes.explore}>
                  Stories
                </Link>
              </li>
              <li>
                <Link className="hover:underline" to={routes.reader}>
                  Reader
                </Link>
              </li>
              <li>
                <Link className="hover:underline" to={routes.creator}>
                  Creator Studio
                </Link>
              </li>
              <li>
                <Link className="hover:underline" to={routes.wireframes}>
                  Architecture wireframes
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-ivory/70 font-medium tracking-wide uppercase">Trust</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link className="hover:underline" to={routes.about}>
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:underline" to={routes.privacy}>
                  Privacy
                </Link>
              </li>
              <li>
                <Link className="hover:underline" to={routes.safety}>
                  Safety
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <Container className="border-ivory/15 text-ivory/70 border-t py-4 text-xs">
        © 2026 {brand.wordmark}. Literary publishing platform — auth not live yet.
      </Container>
    </footer>
  )
}
