import { PREVIEW_BANNER_TEXT } from '@/lib/previewSession'

export function PreviewBanner({ className = '' }: { className?: string }) {
  return (
    <div
      role="status"
      className={`border-terracotta/40 bg-terracotta/15 text-charcoal border-b px-4 py-2 text-center text-xs leading-relaxed sm:text-sm ${className}`}
    >
      {PREVIEW_BANNER_TEXT}
    </div>
  )
}
