import { passwordStrength } from '@/lib/authValidation'

export function PasswordStrength({ password }: { password: string }) {
  if (!password) return null
  const { score, label } = passwordStrength(password)
  const widths = ['w-1/5', 'w-2/5', 'w-3/5', 'w-4/5', 'w-full'] as const
  const tones = [
    'bg-terracotta/40',
    'bg-terracotta/70',
    'bg-terracotta',
    'bg-forest/70',
    'bg-forest',
  ] as const

  return (
    <div className="mt-1" aria-live="polite">
      <div className="bg-sand h-1.5 overflow-hidden rounded-full">
        <div className={`h-full rounded-full transition-all ${widths[score]} ${tones[score]}`} />
      </div>
      <p className="text-charcoal/70 mt-1 text-xs">Password strength: {label}</p>
    </div>
  )
}
