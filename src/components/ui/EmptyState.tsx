import type { ReactNode } from 'react'

type EmptyStateProps = {
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="border-forest/20 bg-sand/40 rounded-md border border-dashed px-6 py-10 text-center">
      <h3 className="font-display text-forest text-xl">{title}</h3>
      <p className="text-charcoal/80 mx-auto mt-2 max-w-md text-sm leading-relaxed">
        {description}
      </p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  )
}
