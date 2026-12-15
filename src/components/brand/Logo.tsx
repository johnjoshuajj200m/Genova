import { Link } from 'react-router-dom'
import { brand } from '@/lib/brand'
import { routes } from '@/lib/routes'

type LogoVariant = 'full' | 'nav'

type LogoProps = {
  variant?: LogoVariant
  /** Pass `null` to render the mark without a link. */
  to?: string | null
  className?: string
}

const sizeClasses: Record<LogoVariant, string> = {
  full: 'h-auto w-full max-w-md object-contain object-left',
  // Same approved artwork; cropped to the G mark for compact navigation.
  nav: 'h-12 w-12 object-cover object-top sm:h-14 sm:w-14',
}

export function Logo({ variant = 'nav', to = routes.home, className = '' }: LogoProps) {
  const image = (
    <img
      src={brand.logoSrc}
      alt={brand.logoAlt}
      className={`${sizeClasses[variant]} ${className}`}
      width={variant === 'full' ? 480 : 56}
      height={variant === 'full' ? 600 : 56}
      decoding="async"
    />
  )

  if (to === null) {
    return image
  }

  return (
    <Link
      to={to}
      className="focus-visible:outline-terracotta inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2"
      aria-label={`${brand.wordmark} home`}
    >
      {image}
    </Link>
  )
}
