import type { InputHTMLAttributes } from 'react'

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string | undefined
}

export function Input({ label, hint, id, className = '', ...props }: InputProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <label className="flex flex-col gap-1.5 text-sm" htmlFor={inputId}>
      <span className="text-charcoal font-medium">{label}</span>
      <input
        id={inputId}
        className={`border-forest/20 bg-ivory text-charcoal placeholder:text-charcoal/45 focus-visible:outline-terracotta rounded-md border px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
        {...props}
      />
      {hint ? <span className="text-charcoal/70 text-xs">{hint}</span> : null}
    </label>
  )
}
