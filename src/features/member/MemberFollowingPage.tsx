import { useMemo } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { AuthorCard } from '@/components/authors/AuthorCard'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { bookById, MEMBER_SAMPLE_DISCLAIMER, sampleFollowingUpdates } from '@/lib/sampleMemberData'
import { sampleAuthors } from '@/lib/sampleData'
import { routes } from '@/lib/routes'

type OutletCtx = { search: string }

const kindLabel: Record<(typeof sampleFollowingUpdates)[number]['kind'], string> = {
  chapter: 'New chapter',
  publication: 'Publication',
  author_update: 'Author update',
  discussion: 'Discussion',
  community: 'Reader activity',
}

export function MemberFollowingPage() {
  const { search = '' } = useOutletContext<OutletCtx>() || { search: '' }

  const updates = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return sampleFollowingUpdates
    return sampleFollowingUpdates.filter(
      (u) =>
        u.title.toLowerCase().includes(q) ||
        u.body.toLowerCase().includes(q) ||
        u.actorName.toLowerCase().includes(q),
    )
  }, [search])

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="font-display text-forest text-3xl">Following</h1>
        <p className="text-charcoal/75 mt-1 max-w-2xl text-sm">
          Personal activity from authors, readers and literary communities you follow — not the
          general Community feed.
        </p>
        <SampleNotice className="mt-4" />
        <p className="text-charcoal/60 mt-2 text-xs">{MEMBER_SAMPLE_DISCLAIMER}</p>
      </header>

      <section aria-labelledby="following-activity">
        <h2 id="following-activity" className="font-display text-forest text-xl">
          Activity from people you follow
        </h2>
        <ul className="mt-4 flex flex-col gap-3">
          {updates.map((item) => {
            const book = item.bookId ? bookById(item.bookId) : undefined
            return (
              <li key={item.id}>
                <article className="border-forest/10 bg-ivory flex gap-3 rounded-md border p-4">
                  <img
                    src={item.portraitSrc}
                    alt=""
                    className="h-11 w-11 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-terracotta text-[0.65rem] font-medium tracking-wide uppercase">
                      {kindLabel[item.kind]}
                    </p>
                    <h3 className="text-forest mt-1 text-sm font-medium">{item.title}</h3>
                    <p className="text-charcoal/80 mt-1 text-sm leading-relaxed">{item.body}</p>
                    <p className="text-charcoal/55 mt-2 text-xs">
                      {item.actorName} · {item.timeLabel}
                    </p>
                    {book ? (
                      <Link
                        to={`${routes.memberRead}/${book.id}`}
                        className="mt-3 inline-flex items-center gap-2 no-underline"
                      >
                        <img
                          src={book.coverSrc}
                          alt=""
                          className="border-forest/10 h-14 w-10 rounded object-cover"
                        />
                        <span className="text-forest text-sm">{book.title}</span>
                      </Link>
                    ) : null}
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
        {updates.length === 0 ? (
          <p className="text-charcoal/70 mt-4 text-sm">No following updates match this search.</p>
        ) : null}
      </section>

      <section aria-labelledby="following-people">
        <h2 id="following-people" className="font-display text-forest text-xl">
          Authors you follow
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {sampleAuthors.slice(0, 4).map((author) => (
            <li key={author.id}>
              <AuthorCard author={author} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
