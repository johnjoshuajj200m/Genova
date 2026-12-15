import { useState } from 'react'

type PasswordFieldProps = {
  id: string
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  error?: string | undefined
  autoComplete?: string
  hint?: string | undefined
}

export function PasswordField({
  id,
  label,
  name,
  value,
  onChange,
  error,
  autoComplete = 'current-password',
  hint,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="flex flex-col gap-1.5 text-sm">
      <label htmlFor={id} className="text-charcoal font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          className={`border-forest/20 bg-ivory text-charcoal focus-visible:outline-terracotta w-full rounded-md border px-3 py-2.5 pr-20 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            error ? 'border-terracotta' : ''
          }`}
        />
        <button
          type="button"
          className="text-charcoal/70 hover:text-forest absolute top-1/2 right-2 -translate-y-1/2 px-2 text-xs font-medium"
          onClick={() => setVisible((v) => !v)}
          aria-pressed={visible}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
      {hint ? <p className="text-charcoal/65 text-xs">{hint}</p> : null}
      {error ? (
        <p className="text-terracotta text-xs" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
