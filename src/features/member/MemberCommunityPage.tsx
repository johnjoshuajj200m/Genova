import { useMemo, useState, type FormEvent } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { PostActions } from '@/components/social/PostActions'
import { Button } from '@/components/ui/Button'
import { SampleNotice } from '@/components/ui/SampleNotice'
import { TextArea } from '@/components/ui/TextArea'
import { usePreviewSession } from '@/features/auth/PreviewSessionContext'
import {
  bookById,
  MEMBER_SAMPLE_DISCLAIMER,
  sampleCommunityPosts,
  type CommunityPost,
} from '@/lib/sampleMemberData'
import { routes } from '@/lib/routes'

type OutletCtx = { search: string }

export function MemberCommunityPage() {
  const { search = '' } = useOutletContext<OutletCtx>() || { search: '' }
  const { session } = usePreviewSession()
  const [posts, setPosts] = useState<CommunityPost[]>(sampleCommunityPosts)
  const [draft, setDraft] = useState('')
  const [composerOpen, setComposerOpen] = useState(false)
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [saved, setSaved] = useState<Record<string, boolean>>({})
  const [likeDelta, setLikeDelta] = useState<Record<string, number>>({})
  const [commentOpen, setCommentOpen] = useState<Record<string, boolean>>({})
  const [localComments, setLocalComments] = useState<Record<string, string[]>>({})
  const [commentDraft, setCommentDraft] = useState<Record<string, string>>({})
  const [menuFor, setMenuFor] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (p) =>
        p.body.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        p.handle.toLowerCase().includes(q),
    )
  }, [posts, search])

  function flash(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(null), 2800)
  }

  function submitPost(event: FormEvent) {
    event.preventDefault()
    const body = draft.trim()
    if (!body) return
    const next: CommunityPost = {
      id: `local-${Date.now()}`,
      authorName: session?.profile.displayName ?? 'Preview reader',
      handle: session?.profile.handle ?? 'preview.reader',
      portraitSrc: '/images/authors/amina-okoro.jpg',
      body,
      timeLabel: 'Just now',
      likeCount: 0,
      commentCount: 0,
    }
    setPosts((list) => [next, ...list])
    setDraft('')
    setComposerOpen(false)
    flash('Post added locally in this preview — not published to a server.')
  }

  return (
    <div className="mx-auto max-w-2xl">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-forest text-3xl">Community</h1>
          <p className="text-charcoal/75 mt-1 text-sm">
            A literary social feed — separate from Following. Interactions stay in this browser.
          </p>
          <p className="text-charcoal/60 mt-1 text-xs">
            Looking for reading circles?{' '}
            <Link to={routes.memberGroups} className="text-terracotta">
              Browse groups
            </Link>
          </p>
        </div>
        <Button type="button" size="md" onClick={() => setComposerOpen((v) => !v)}>
          Create post
        </Button>
      </header>
      <SampleNotice className="mt-4" />
      <p className="text-charcoal/60 mt-2 text-xs">{MEMBER_SAMPLE_DISCLAIMER}</p>
      {toast ? (
        <p
          className="border-terracotta/30 bg-terracotta/10 text-charcoal mt-3 rounded-md border px-3 py-2 text-xs"
          role="status"
        >
          {toast}
        </p>
      ) : null}

      {composerOpen ? (
        <form
          onSubmit={submitPost}
          className="border-forest/15 bg-sand/30 mt-5 rounded-md border p-4"
        >
          <TextArea
            label="Share a thought, discussion or recommendation"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={4}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="submit" size="md" disabled={!draft.trim()}>
              Publish (preview)
            </Button>
            <Button type="button" size="md" variant="ghost" onClick={() => setComposerOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : null}

      <ul className="mt-6 flex flex-col gap-4">
        {filtered.map((post) => {
          const book = post.bookId ? bookById(post.bookId) : undefined
          const likes = post.likeCount + (likeDelta[post.id] ?? 0)
          const comments = [...(localComments[post.id] ?? [])]
          return (
            <li key={post.id}>
              <article className="border-forest/10 bg-ivory rounded-md border p-4 shadow-sm">
                <header className="flex items-start gap-3">
                  <img
                    src={post.portraitSrc}
                    alt=""
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-forest text-sm leading-snug font-medium">
                      {post.authorName}
                    </p>
                    <p className="text-charcoal/55 text-xs">
                      @{post.handle} · {post.timeLabel}
                    </p>
                  </div>
                </header>
                <p className="text-charcoal/90 mt-3 text-sm leading-relaxed whitespace-pre-wrap">
                  {post.body}
                </p>
                {book ? (
                  <Link
                    to={`${routes.memberRead}/${book.id}`}
                    className="border-forest/10 bg-sand/40 mt-3 flex gap-3 rounded-md border p-2 no-underline"
                  >
                    <img src={book.coverSrc} alt="" className="h-16 w-12 rounded object-cover" />
                    <span className="min-w-0">
                      <span className="text-forest block text-sm font-medium">{book.title}</span>
                      <span className="text-charcoal/65 block text-xs">{book.author}</span>
                      <span className="text-terracotta block text-[0.65rem] uppercase">
                        {book.genre}
                      </span>
                    </span>
                  </Link>
                ) : null}
                {post.imageSrc && !book ? (
                  <img
                    src={post.imageSrc}
                    alt=""
                    className="border-forest/10 mt-3 max-h-56 w-full rounded-md border object-cover"
                  />
                ) : null}
                <PostActions
                  liked={Boolean(liked[post.id])}
                  saved={Boolean(saved[post.id])}
                  likeCount={likes}
                  commentCount={post.commentCount + comments.length}
                  onLike={() => {
                    setLiked((s) => {
                      const next = !s[post.id]
                      setLikeDelta((d) => ({
                        ...d,
                        [post.id]: (d[post.id] ?? 0) + (next ? 1 : -1),
                      }))
                      return { ...s, [post.id]: next }
                    })
                  }}
                  onComment={() => setCommentOpen((s) => ({ ...s, [post.id]: !s[post.id] }))}
                  onShare={() => flash('Share copied for preview only — no network share.')}
                  onSave={() => setSaved((s) => ({ ...s, [post.id]: !s[post.id] }))}
                  onMore={() => setMenuFor((id) => (id === post.id ? null : post.id))}
                  menuOpen={menuFor === post.id}
                  onReport={() => {
                    setMenuFor(null)
                    flash('Report recorded locally in preview — moderation is not live.')
                  }}
                />
                {commentOpen[post.id] ? (
                  <div className="border-sand mt-3 border-t pt-3">
                    {comments.map((c, i) => (
                      <p key={`${post.id}-c-${i}`} className="text-charcoal/80 mb-2 text-sm">
                        <span className="text-forest font-medium">You · </span>
                        {c}
                      </p>
                    ))}
                    <form
                      className="flex flex-col gap-2"
                      onSubmit={(e) => {
                        e.preventDefault()
                        const text = (commentDraft[post.id] ?? '').trim()
                        if (!text) return
                        setLocalComments((s) => ({
                          ...s,
                          [post.id]: [...(s[post.id] ?? []), text],
                        }))
                        setCommentDraft((s) => ({ ...s, [post.id]: '' }))
                        flash('Comment saved in this preview only.')
                      }}
                    >
                      <label className="sr-only" htmlFor={`comment-${post.id}`}>
                        Add a comment
                      </label>
                      <input
                        id={`comment-${post.id}`}
                        value={commentDraft[post.id] ?? ''}
                        onChange={(e) =>
                          setCommentDraft((s) => ({ ...s, [post.id]: e.target.value }))
                        }
                        placeholder="Write a comment (preview)"
                        className="border-forest/15 focus-visible:outline-terracotta rounded-md border px-3 py-2 text-sm"
                      />
                      <Button type="submit" size="md" className="self-start">
                        Comment (preview)
                      </Button>
                    </form>
                  </div>
                ) : null}
              </article>
            </li>
          )
        })}
      </ul>
      {filtered.length === 0 ? (
        <p className="text-charcoal/70 mt-6 text-sm">No community posts match this search.</p>
      ) : null}
    </div>
  )
}
