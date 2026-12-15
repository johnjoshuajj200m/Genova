import type { ReactNode } from 'react'

type CardProps = {
  children: ReactNode
  className?: string
  as?: 'article' | 'div' | 'section'
}

export function Card({ children, className = '', as: Tag = 'article' }: CardProps) {
  return (
    <Tag className={`border-forest/10 bg-ivory rounded-md border p-5 shadow-none ${className}`}>
      {children}
    </Tag>
  )
}
