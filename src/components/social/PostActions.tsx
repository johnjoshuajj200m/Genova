import { IconBookmark, IconComment, IconHeart, IconMore, IconShare } from '@/components/ui/icons'
import { IconButton } from '@/components/ui/IconButton'

type PostActionsProps = {
  liked: boolean
  saved: boolean
  likeCount: number
  commentCount: number
  onLike: () => void
  onComment: () => void
  onShare: () => void
  onSave: () => void
  onMore: () => void
  menuOpen: boolean
  onReport: () => void
}

export function PostActions({
  liked,
  saved,
  likeCount,
  commentCount,
  onLike,
  onComment,
  onShare,
  onSave,
  onMore,
  menuOpen,
  onReport,
}: PostActionsProps) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-1">
      <IconButton
        label={liked ? 'Unlike (preview)' : 'Like (preview)'}
        active={liked}
        className="h-9 w-9"
        onClick={onLike}
      >
        <IconHeart className="h-4 w-4" />
      </IconButton>
      <span className="text-charcoal/55 mr-2 text-xs tabular-nums">{likeCount}</span>
      <IconButton label="Comments (preview)" className="h-9 w-9" onClick={onComment}>
        <IconComment className="h-4 w-4" />
      </IconButton>
      <span className="text-charcoal/55 mr-2 text-xs tabular-nums">{commentCount}</span>
      <IconButton label="Share (preview)" className="h-9 w-9" onClick={onShare}>
        <IconShare className="h-4 w-4" />
      </IconButton>
      <IconButton
        label={saved ? 'Remove bookmark (preview)' : 'Bookmark (preview)'}
        active={saved}
        className="h-9 w-9"
        onClick={onSave}
      >
        <IconBookmark className="h-4 w-4" />
      </IconButton>
      <div className="relative ml-auto">
        <IconButton
          label="More actions"
          className="h-9 w-9"
          active={menuOpen}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          onClick={onMore}
        >
          <IconMore className="h-4 w-4" />
        </IconButton>
        {menuOpen ? (
          <div
            role="menu"
            className="border-forest/15 bg-ivory absolute right-0 z-10 mt-1 w-44 rounded-md border p-1 shadow-sm"
          >
            <button
              type="button"
              role="menuitem"
              className="hover:bg-sand w-full rounded-md px-3 py-2 text-left text-sm"
              onClick={onReport}
            >
              Report (preview)
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
