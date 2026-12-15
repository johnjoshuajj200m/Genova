import { Link } from 'react-router-dom'
import { sampleAuthors, sampleBooks, sampleCategories } from '@/lib/sampleData'
import { sampleCommunityPosts } from '@/lib/sampleMemberData'
import { routes } from '@/lib/routes'

type MemberSearchResultsProps = {
  query: string
  onNavigate?: () => void
  compact?: boolean
}

export function MemberSearchResults({
  query,
  onNavigate,
  compact = false,
}: MemberSearchResultsProps) {
  const q = query.trim().toLowerCase()
  const books = q
    ? sampleBooks.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.genre.toLowerCase().includes(q) ||
          b.theme.toLowerCase().includes(q),
      )
    : sampleBooks.slice(0, 4)
  const authors = q
    ? sampleAuthors.filter((a) => a.displayName.toLowerCase().includes(q))
    : sampleAuthors.slice(0, 3)
  const genres = q
    ? sampleCategories.filter((g) => g.toLowerCase().includes(q))
    : [...sampleCategories].slice(0, 4)
  const discussions = q
    ? sampleCommunityPosts.filter((p) => p.body.toLowerCase().includes(q))
    : sampleCommunityPosts.slice(0, 2)

  const empty = q && books.length === 0 && authors.length === 0 && genres.length === 0

  return (
    <div className={compact ? 'px-4 py-4' : 'p-3'}>
      <p className="text-charcoal/55 text-xs">
        {q ? 'Matching sample catalogue' : 'Suggested from sample catalogue'}
      </p>

      <section className="mt-3">
        <h3 className="text-forest text-xs font-medium tracking-wide uppercase">Books</h3>
        <ul className="mt-2 flex flex-col gap-2">
          {books.slice(0, 5).map((book) => (
            <li key={book.id}>
              <Link
                to={`${routes.memberRead}/${book.id}`}
                className="flex gap-3 no-underline"
                onClick={onNavigate}
              >
                <img
                  src={book.coverSrc}
                  alt=""
                  className="border-forest/10 h-14 w-10 rounded object-cover"
                />
                <span className="min-w-0">
                  <span className="text-forest block truncate text-sm font-medium">
                    {book.title}
                  </span>
                  <span className="text-charcoal/65 block truncate text-xs">{book.author}</span>
                  <span className="text-terracotta block text-[0.65rem] uppercase">
                    {book.genre}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {authors.length > 0 ? (
        <section className="mt-4">
          <h3 className="text-forest text-xs font-medium tracking-wide uppercase">Authors</h3>
          <ul className="mt-2 flex flex-col gap-1.5">
            {authors.slice(0, 4).map((author) => (
              <li key={author.id}>
                <Link
                  to={routes.memberFollowing}
                  className="text-forest text-sm no-underline"
                  onClick={onNavigate}
                >
                  {author.displayName}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {genres.length > 0 ? (
        <section className="mt-4">
          <h3 className="text-forest text-xs font-medium tracking-wide uppercase">Genres</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {genres.map((genre) => (
              <li key={genre}>
                <Link
                  to={routes.memberDiscover}
                  className="border-forest/15 text-charcoal/80 hover:bg-sand inline-flex rounded-md border px-2 py-1 text-xs no-underline"
                  onClick={onNavigate}
                >
                  {genre}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {discussions.length > 0 ? (
        <section className="mt-4">
          <h3 className="text-forest text-xs font-medium tracking-wide uppercase">Discussions</h3>
          <ul className="mt-2 flex flex-col gap-2">
            {discussions.slice(0, 3).map((post) => (
              <li key={post.id}>
                <Link
                  to={routes.memberCommunity}
                  className="text-charcoal/80 block text-sm no-underline"
                  onClick={onNavigate}
                >
                  <span className="text-forest font-medium">@{post.handle}</span> —{' '}
                  {post.body.slice(0, 80)}
                  {post.body.length > 80 ? '…' : ''}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {empty ? (
        <p className="text-charcoal/70 mt-4 text-sm">No sample matches for “{query}”.</p>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-3 text-xs">
        <Link
          to={routes.memberDiscover}
          className="text-terracotta no-underline"
          onClick={onNavigate}
        >
          Open Discover
        </Link>
        <Link
          to={routes.memberCommunity}
          className="text-terracotta no-underline"
          onClick={onNavigate}
        >
          Open Community
        </Link>
      </div>
    </div>
  )
}
