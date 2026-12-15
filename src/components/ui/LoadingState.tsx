type LoadingStateProps = {
  label?: string
}

export function LoadingState({ label = 'Loading…' }: LoadingStateProps) {
  return (
    <div
      className="border-forest/10 bg-sand/50 text-charcoal flex items-center gap-3 rounded-md border px-4 py-3 text-sm"
      role="status"
      aria-live="polite"
    >
      <span
        className="bg-terracotta/70 inline-block h-4 w-4 animate-pulse rounded-full"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  )
}
