import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { IconBookmark } from '@/components/ui/icons'
import { IconButton } from '@/components/ui/IconButton'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { bookById, chaptersForBook } from '@/lib/sampleMemberData'
import { routes } from '@/lib/routes'

const FONT_SIZES = [
  { id: 'sm', label: 'A−', className: 'text-base leading-relaxed' },
  { id: 'md', label: 'A', className: 'text-lg leading-relaxed' },
  { id: 'lg', label: 'A+', className: 'text-xl leading-relaxed' },
] as const

type FontSizeId = (typeof FONT_SIZES)[number]['id']

export function MemberReadPage() {
  const { bookId } = useParams()
  const book = bookId ? bookById(bookId) : undefined
  const chapters = useMemo(() => (bookId ? chaptersForBook(bookId) : []), [bookId])
  const [chapterIndex, setChapterIndex] = useState(0)
  const [trackedBookId, setTrackedBookId] = useState(bookId)
  const [fontSize, setFontSize] = useState<FontSizeId>('md')
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({})
  const [toast, setToast] = useState<string | null>(null)

  if (bookId !== trackedBookId) {
    setTrackedBookId(bookId)
    setChapterIndex(0)
  }

  if (!book) {
    return (
      <EmptyState
        title="Book not found"
        description="This sample title is not in the preview catalogue."
        action={
          <Link to={routes.memberBookshelf} className="text-terracotta text-sm">
            Back to bookshelf
          </Link>
        }
      />
    )
  }

  const chapter = chapters[chapterIndex] ?? chapters[0]!
  const progress = Math.round(((chapterIndex + 1) / chapters.length) * 100)
  const fontClass = FONT_SIZES.find((f) => f.id === fontSize)?.className ?? FONT_SIZES[1].className
  const bookmarkKey = `${book.id}:${chapter.id}`

  function flash(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(null), 2500)
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-terracotta text-xs font-medium tracking-wide uppercase">Reading</p>
          <h1 className="font-display text-forest mt-1 text-2xl sm:text-3xl">{book.title}</h1>
          <p className="text-charcoal/70 mt-1 text-sm">{book.author}</p>
        </div>
        <Link
          to={routes.memberBookshelf}
          className="text-charcoal/70 hover:text-forest text-sm no-underline"
        >
          ← Bookshelf
        </Link>
      </div>
      <SampleNotice className="mt-4" />
      {toast ? (
        <p
          className="border-terracotta/30 bg-terracotta/10 mt-3 rounded-md border px-3 py-2 text-xs"
          role="status"
        >
          {toast}
        </p>
      ) : null}

      <div className="border-sand bg-sand/25 mt-5 flex flex-wrap items-center gap-2 rounded-md border p-3">
        <label className="sr-only" htmlFor="chapter-select">
          Chapter
        </label>
        <select
          id="chapter-select"
          className="border-forest/15 bg-ivory focus-visible:outline-terracotta min-w-0 flex-1 rounded-md border px-3 py-2 text-sm"
          value={chapterIndex}
          onChange={(e) => setChapterIndex(Number(e.target.value))}
        >
          {chapters.map((ch, i) => (
            <option key={ch.id} value={i}>
              {ch.title}
            </option>
          ))}
        </select>
        <div className="flex items-center gap-1" role="group" aria-label="Typography size">
          {FONT_SIZES.map((size) => (
            <Button
              key={size.id}
              type="button"
              size="md"
              variant={fontSize === size.id ? 'primary' : 'secondary'}
              aria-pressed={fontSize === size.id}
              onClick={() => setFontSize(size.id)}
            >
              {size.label}
            </Button>
          ))}
        </div>
        <IconButton
          label={
            bookmarks[bookmarkKey] ? 'Remove bookmark (preview)' : 'Bookmark chapter (preview)'
          }
          active={Boolean(bookmarks[bookmarkKey])}
          onClick={() => {
            setBookmarks((s) => {
              const next = !s[bookmarkKey]
              flash(
                next
                  ? 'Bookmark saved in this preview only.'
                  : 'Bookmark removed from this preview.',
              )
              return { ...s, [bookmarkKey]: next }
            })
          }}
        >
          <IconBookmark className="h-4 w-4" />
        </IconButton>
      </div>

      <div className="mt-3">
        <div
          className="bg-sand h-1.5 overflow-hidden rounded-full"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Chapter progress ${progress} percent`}
        >
          <div className="bg-forest h-full rounded-full" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-charcoal/55 mt-1 text-xs">
          Chapter {chapterIndex + 1} of {chapters.length} · {progress}% · illustrative
        </p>
      </div>

      <article className="border-forest/10 bg-ivory mt-6 rounded-md border p-5 sm:p-8">
        <div className="mb-6 flex gap-4">
          <img
            src={book.coverSrc}
            alt=""
            className="border-forest/10 hidden h-28 w-20 rounded object-cover sm:block"
          />
          <h2 className="font-display text-forest text-xl sm:text-2xl">{chapter.title}</h2>
        </div>
        {chapter.body.split('\n\n').map((para, i) => (
          <p key={i} className={`text-charcoal/90 mb-4 ${fontClass}`}>
            {para}
          </p>
        ))}
      </article>

      <div className="mt-6 flex flex-wrap justify-between gap-3">
        <Button
          type="button"
          size="md"
          variant="secondary"
          disabled={chapterIndex === 0}
          onClick={() => setChapterIndex((i) => Math.max(0, i - 1))}
        >
          Previous chapter
        </Button>
        <Button
          type="button"
          size="md"
          disabled={chapterIndex >= chapters.length - 1}
          onClick={() => setChapterIndex((i) => Math.min(chapters.length - 1, i + 1))}
        >
          Next chapter
        </Button>
      </div>
    </div>
  )
}
