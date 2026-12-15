import { Link } from 'react-router-dom'
import { brand } from '@/lib/brand'
import { routes } from '@/lib/routes'

type LogoVariant = 'full' | 'compact' | 'nav' | 'mark'

type LogoProps = {
  variant?: LogoVariant
  /** Pass `null` to render without a link. */
  to?: string | null
  className?: string
}

const sizeClasses: Record<LogoVariant, string> = {
  full: 'h-auto w-full max-w-[16rem] object-contain object-left sm:max-w-[18rem]',
  compact: 'h-auto w-full max-w-[12rem] object-contain object-left sm:max-w-[14rem]',
  nav: 'h-10 w-auto max-h-10 object-contain object-left sm:h-11 sm:max-h-11',
  mark: 'h-10 w-10 object-contain sm:h-11 sm:w-11',
}

export function Logo({ variant = 'nav', to = routes.home, className = '' }: LogoProps) {
  const src =
    variant === 'mark'
      ? brand.markSrc
      : variant === 'compact'
        ? brand.logoCompactSrc
        : brand.logoSrc
  const alt = variant === 'mark' ? brand.markAlt : brand.logoAlt

  const image = (
    <img
      src={src}
      alt={alt}
      className={`${sizeClasses[variant]} bg-transparent ${className}`}
      width={variant === 'mark' ? 44 : variant === 'compact' ? 280 : 320}
      height={variant === 'mark' ? 44 : variant === 'compact' ? 176 : 280}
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
