import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { AuthorCard } from '@/components/authors/AuthorCard'
import { BookCover } from '@/components/books/BookCover'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { authorById, bookById, sampleFeed, MEMBER_SAMPLE_DISCLAIMER } from '@/lib/sampleMemberData'
import { sampleAuthors } from '@/lib/sampleData'

type OutletCtx = { search: string }

export function MemberHomePage() {
  const { search = '' } = useOutletContext<OutletCtx>() || { search: '' }
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [saved, setSaved] = useState<Record<string, boolean>>({})
  const [following, setFollowing] = useState<Record<string, boolean>>({})

  const feed = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return sampleFeed
    return sampleFeed.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        (item.authorId && authorById(item.authorId)?.displayName.toLowerCase().includes(q)),
    )
  }, [search])

  return (
    <div>
      <h1 className="text-3xl">Home</h1>
      <p className="text-charcoal/75 mt-1 text-sm">
        Community posts, chapters and discussions — literary social preview.
      </p>
      <SampleNotice className="mt-4" />
      <p className="text-charcoal/60 mt-2 text-xs">{MEMBER_SAMPLE_DISCLAIMER}</p>

      <ul className="mt-6 flex flex-col gap-4">
        {feed.map((item) => {
          const book = item.bookId ? bookById(item.bookId) : undefined
          const author = item.authorId ? authorById(item.authorId) : undefined
          return (
            <li key={item.id}>
              <Card>
                <p className="text-terracotta text-xs tracking-wide uppercase">{item.kind}</p>
                <div className="mt-3 grid gap-4 sm:grid-cols-[7rem_1fr]">
                  {book ? (
                    <BookCover book={book} showMeta={false} className="max-w-[7rem]" />
                  ) : (
                    <div className="bg-sand aspect-[3/4] max-w-[7rem] rounded-md" aria-hidden />
                  )}
                  <div>
                    <h2 className="text-xl">{item.title}</h2>
                    <p className="text-charcoal/80 mt-2 text-sm leading-relaxed">{item.body}</p>
                    {author ? (
                      <p className="text-charcoal/65 mt-2 text-xs">{author.displayName}</p>
                    ) : null}
                    <p className="text-charcoal/50 mt-1 text-xs">{item.timeLabel}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button
                        type="button"
                        size="md"
                        variant={liked[item.id] ? 'primary' : 'secondary'}
                        onClick={() => setLiked((s) => ({ ...s, [item.id]: !s[item.id] }))}
                      >
                        {liked[item.id] ? 'Liked' : 'Like'}
                      </Button>
                      <Button
                        type="button"
                        size="md"
                        variant="secondary"
                        onClick={() => setSaved((s) => ({ ...s, [item.id]: !s[item.id] }))}
                      >
                        {saved[item.id] ? 'Saved' : 'Save'}
                      </Button>
                      {author ? (
                        <Button
                          type="button"
                          size="md"
                          variant="ghost"
                          onClick={() =>
                            setFollowing((s) => ({
                              ...s,
                              [author.id]: !s[author.id],
                            }))
                          }
                        >
                          {following[author.id] ? 'Following' : 'Follow'}
                        </Button>
                      ) : null}
                    </div>
                    <p className="text-charcoal/55 mt-2 text-xs">
                      Interactions stay in this browser preview only.
                    </p>
                  </div>
                </div>
              </Card>
            </li>
          )
        })}
      </ul>

      <section className="mt-10">
        <h2 className="text-2xl">Suggested authors</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {sampleAuthors.slice(0, 2).map((author) => (
            <li key={author.id}>
              <AuthorCard author={author} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
