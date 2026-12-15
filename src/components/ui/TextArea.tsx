import type { TextareaHTMLAttributes } from 'react'

export type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
  hint?: string
}

export function TextArea({ label, hint, id, className = '', ...props }: TextAreaProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <label className="flex flex-col gap-1.5 text-sm" htmlFor={inputId}>
      <span className="text-charcoal font-medium">{label}</span>
      <textarea
        id={inputId}
        className={`border-forest/20 bg-ivory text-charcoal placeholder:text-charcoal/45 focus-visible:outline-terracotta min-h-28 rounded-md border px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
        {...props}
      />
      {hint ? <span className="text-charcoal/70 text-xs">{hint}</span> : null}
    </label>
  )
}
