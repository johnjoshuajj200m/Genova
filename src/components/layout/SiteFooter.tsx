import { brand } from '@/lib/brand'

export function SiteFooter() {
  return (
    <footer className="border-sand bg-forest text-ivory border-t">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-lg">{brand.name}</p>
        <p className="text-ivory/80 text-sm">
          A publishing and community home for African queer stories.
        </p>
      </div>
    </footer>
  )
}
