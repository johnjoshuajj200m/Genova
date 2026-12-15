import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { PreviewBanner } from '@/features/auth/PreviewBanner'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import { routes } from '@/lib/routes'

export function AuthLayout({
  title,
  description,
  children,
  footer,
}: {
  title: string
  description: string
  children: ReactNode
  footer?: ReactNode
}) {
  const { isPreview } = usePreviewSession()

  return (
    <div className="bg-ivory flex min-h-screen flex-col">
      {isPreview ? <PreviewBanner /> : null}
      <div className="grid flex-1 lg:grid-cols-2">
        <div className="flex flex-col px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
          <div className="flex items-center justify-between gap-4">
            <Link to={routes.home} className="inline-flex items-center gap-3 no-underline">
              <Logo variant="mark" to={null} className="h-11 w-11" />
              <span className="font-display text-forest text-xl">Genova</span>
            </Link>
            <Link to={routes.home} className="text-charcoal/70 hover:text-terracotta text-sm">
              Back to site
            </Link>
          </div>
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
            <p className="text-terracotta text-xs font-medium tracking-[0.18em] uppercase">
              African queer literature
            </p>
            <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">{title}</h1>
            <p className="text-charcoal/80 mt-3 text-sm leading-relaxed sm:text-base">
              {description}
            </p>
            <div className="mt-8">{children}</div>
            {footer ? <div className="mt-6 text-sm">{footer}</div> : null}
          </div>
        </div>
        <div className="border-sand relative hidden overflow-hidden border-l lg:block">
          <img
            src="/images/hero-literary-shelf.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            width={1280}
            height={720}
          />
          <div className="from-forest/80 via-forest/45 absolute inset-0 bg-gradient-to-t to-transparent" />
          <div className="text-ivory absolute inset-x-0 bottom-0 p-10">
            <p className="font-display text-2xl leading-snug">
              A careful home for stories that deserve to be read.
            </p>
            <p className="text-ivory/80 mt-3 max-w-sm text-sm leading-relaxed">
              Preview mode only — accounts and sessions will be issued by the Genova API when
              authentication is activated.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
