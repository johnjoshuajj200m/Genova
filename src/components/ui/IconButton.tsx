import type { ButtonHTMLAttributes, ReactNode } from 'react'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  active?: boolean
  badge?: boolean
  children: ReactNode
}

export function IconButton({
  label,
  active = false,
  badge = false,
  children,
  className = '',
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={`border-forest/15 relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-colors ${
        active ? 'bg-forest text-ivory border-forest' : 'bg-ivory text-charcoal/80 hover:bg-sand/80'
      } focus-visible:outline-terracotta ${className}`}
      {...props}
    >
      {children}
      {badge ? (
        <span
          className="bg-terracotta absolute top-1.5 right-1.5 h-2 w-2 rounded-full"
          aria-hidden
        />
      ) : null}
    </button>
  )
}
