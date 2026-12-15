import type { ReactNode } from 'react'

type BadgeTone = 'neutral' | 'accent' | 'warning'

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-sand text-charcoal',
  accent: 'bg-forest/10 text-forest',
  warning: 'bg-terracotta/15 text-terracotta',
}

type BadgeProps = {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}

export function Badge({ children, tone = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium tracking-wide ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
