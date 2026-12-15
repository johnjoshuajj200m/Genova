import { sampleAuthors, sampleBooks } from '@/lib/sampleData'

export const MEMBER_SAMPLE_DISCLAIMER =
  'Illustrative member data for UI preview — not live activity or accounts.'

export type FeedCard = {
  id: string
  kind: 'chapter' | 'discussion' | 'author_update' | 'recommendation' | 'book'
  title: string
  body: string
  authorId?: string
  bookId?: string
  timeLabel: string
}

export type SampleThread = {
  id: string
  participantName: string
  participantPortrait: string
  preview: string
  timeLabel: string
  unread: boolean
  messages: { id: string; fromMe: boolean; body: string; timeLabel: string }[]
}

export type SampleNotification = {
  id: string
  kind: 'follow' | 'comment' | 'reply' | 'publication'
  title: string
  body: string
  timeLabel: string
  unread: boolean
}

export const sampleFeed: FeedCard[] = [
  {
    id: 'feed-1',
    kind: 'chapter',
    title: 'New chapter: Letters from the Orange Grove',
    body: 'Amina publishes Chapter 4 — letters across Lagos and Berlin.',
    authorId: 'sample-author-1',
    bookId: 'sample-book-1',
    timeLabel: '2h ago',
  },
  {
    id: 'feed-2',
    kind: 'discussion',
    title: 'How do you annotate diaspora romance?',
    body: 'A community discussion starter for careful reading notes.',
    timeLabel: '5h ago',
  },
  {
    id: 'feed-3',
    kind: 'author_update',
    title: 'Naledi Dube shared Soft Armour notes',
    body: 'An author update on essays, body and belonging.',
    authorId: 'sample-author-3',
    bookId: 'sample-book-3',
    timeLabel: 'Yesterday',
  },
  {
    id: 'feed-4',
    kind: 'recommendation',
    title: 'Recommended: Night Market Cartography',
    body: 'Forbidden-love cartography through Accra after dark.',
    authorId: 'sample-author-2',
    bookId: 'sample-book-2',
    timeLabel: 'Yesterday',
  },
  {
    id: 'feed-5',
    kind: 'book',
    title: 'Recently published: Harbour at Low Tide',
    body: 'Historical fiction on the Cape Coast shoreline.',
    authorId: 'sample-author-5',
    bookId: 'sample-book-5',
    timeLabel: 'This week',
  },
]

export const sampleContinueReading = {
  bookId: 'sample-book-5',
  chapterLabel: 'Chapter 2',
  progressLabel: 'Illustrative progress 34%',
}

export type CommunityPost = {
  id: string
  authorName: string
  handle: string
  portraitSrc: string
  body: string
  timeLabel: string
  bookId?: string
  imageSrc?: string
  likeCount: number
  commentCount: number
}

export type FollowingUpdate = {
  id: string
  kind: 'chapter' | 'publication' | 'author_update' | 'discussion' | 'community'
  actorName: string
  portraitSrc: string
  title: string
  body: string
  timeLabel: string
  bookId?: string
}

export const sampleCommunityPosts: CommunityPost[] = [
  {
    id: 'post-1',
    authorName: sampleAuthors[0]!.displayName,
    handle: 'amina.okoro',
    portraitSrc: sampleAuthors[0]!.portraitSrc,
    body: 'Chapter 4 of Letters from the Orange Grove is up. If you annotate diaspora romance, I’d love to hear how you mark distance on the page.',
    timeLabel: '2h',
    bookId: 'sample-book-1',
    likeCount: 24,
    commentCount: 6,
  },
  {
    id: 'post-2',
    authorName: 'Adaeze Nwosu (sample)',
    handle: 'adaeze.reads',
    portraitSrc: sampleAuthors[2]!.portraitSrc,
    body: 'Soft Armour made me pause on the bus. Essays that treat the body as a home you are still furnishing.',
    timeLabel: '5h',
    bookId: 'sample-book-3',
    likeCount: 41,
    commentCount: 11,
  },
  {
    id: 'post-3',
    authorName: sampleAuthors[1]!.displayName,
    handle: 'kofi.maps',
    portraitSrc: sampleAuthors[1]!.portraitSrc,
    body: 'Starting a discussion: what maps do you trust in queer speculative fiction? Night Market Cartography is my current answer.',
    timeLabel: 'Yesterday',
    bookId: 'sample-book-2',
    likeCount: 18,
    commentCount: 9,
  },
  {
    id: 'post-4',
    authorName: 'Jordan Mensah (sample)',
    handle: 'jordan.pages',
    portraitSrc: sampleAuthors[5]!.portraitSrc,
    body: 'Recommendation circle: if you loved Salt on the Mango Leaf, try Two Chairs, One Mango Tree for a quieter aftertaste.',
    timeLabel: 'Yesterday',
    bookId: 'sample-book-12',
    likeCount: 33,
    commentCount: 4,
  },
  {
    id: 'post-5',
    authorName: sampleAuthors[4]!.displayName,
    handle: 'esi.harbour',
    portraitSrc: sampleAuthors[4]!.portraitSrc,
    body: 'Harbour notes from Cape Coast — Tide Against the Fort drafts are living in the margins of the colonial archive this week.',
    timeLabel: '2d',
    bookId: 'sample-book-10',
    imageSrc: '/images/covers/tide-fort.jpg',
    likeCount: 57,
    commentCount: 14,
  },
]

export const sampleFollowingUpdates: FollowingUpdate[] = [
  {
    id: 'follow-1',
    kind: 'chapter',
    actorName: sampleAuthors[0]!.displayName,
    portraitSrc: sampleAuthors[0]!.portraitSrc,
    title: 'New chapter from an author you follow',
    body: 'Letters from the Orange Grove — Chapter 4 published (sample).',
    timeLabel: '1h',
    bookId: 'sample-book-1',
  },
  {
    id: 'follow-2',
    kind: 'publication',
    actorName: sampleAuthors[4]!.displayName,
    portraitSrc: sampleAuthors[4]!.portraitSrc,
    title: 'Publication update',
    body: 'Tide Against the Fort is now in the sample catalogue.',
    timeLabel: '4h',
    bookId: 'sample-book-10',
  },
  {
    id: 'follow-3',
    kind: 'author_update',
    actorName: sampleAuthors[2]!.displayName,
    portraitSrc: sampleAuthors[2]!.portraitSrc,
    title: 'Author update',
    body: 'Naledi shared process notes on Soft Armour’s essay sequence.',
    timeLabel: 'Yesterday',
    bookId: 'sample-book-3',
  },
  {
    id: 'follow-4',
    kind: 'discussion',
    actorName: 'Annotating diaspora romance (sample)',
    portraitSrc: sampleAuthors[1]!.portraitSrc,
    title: 'Community you follow',
    body: 'New replies in the diaspora romance annotation circle.',
    timeLabel: 'Yesterday',
  },
  {
    id: 'follow-5',
    kind: 'community',
    actorName: sampleAuthors[5]!.displayName,
    portraitSrc: sampleAuthors[5]!.portraitSrc,
    title: 'Reader you follow',
    body: 'Ifeanyi saved Woven Stories to a public collection.',
    timeLabel: '2d',
    bookId: 'sample-book-9',
  },
]

export const sampleThreads: SampleThread[] = [
  {
    id: 'thread-1',
    participantName: sampleAuthors[0]!.displayName,
    participantPortrait: sampleAuthors[0]!.portraitSrc,
    preview: 'Would love your thoughts on the letter structure…',
    timeLabel: '1h',
    unread: true,
    messages: [
      {
        id: 'm1',
        fromMe: false,
        body: 'Would love your thoughts on the letter structure in chapter 3.',
        timeLabel: '1h',
      },
      {
        id: 'm2',
        fromMe: true,
        body: 'The pacing between Lagos and Berlin feels right — more soon.',
        timeLabel: '45m',
      },
    ],
  },
  {
    id: 'thread-2',
    participantName: sampleAuthors[1]!.displayName,
    participantPortrait: sampleAuthors[1]!.portraitSrc,
    preview: 'Message request accepted — welcome to the night market notes.',
    timeLabel: 'Wed',
    unread: false,
    messages: [
      {
        id: 'm3',
        fromMe: false,
        body: 'Thanks for accepting the message request. Happy to share map drafts.',
        timeLabel: 'Wed',
      },
    ],
  },
]

export const sampleNotifications: SampleNotification[] = [
  {
    id: 'n1',
    kind: 'follow',
    title: 'New follower (sample)',
    body: `${sampleAuthors[2]!.displayName} followed you.`,
    timeLabel: '20m',
    unread: true,
  },
  {
    id: 'n2',
    kind: 'comment',
    title: 'Comment on Soft Armour',
    body: 'A reader left a sample comment on your saved discussion.',
    timeLabel: '3h',
    unread: true,
  },
  {
    id: 'n3',
    kind: 'publication',
    title: 'Publication update',
    body: `${sampleBooks[3]!.title} has a new sample chapter card.`,
    timeLabel: '1d',
    unread: false,
  },
  {
    id: 'n4',
    kind: 'reply',
    title: 'Reply in Groups',
    body: 'Someone replied in “Annotating diaspora romance” (sample).',
    timeLabel: '2d',
    unread: false,
  },
]

export function bookById(id: string) {
  return sampleBooks.find((b) => b.id === id)
}

export function authorById(id: string) {
  return sampleAuthors.find((a) => a.id === id)
}

function booksByIds(ids: string[]) {
  return ids.map((id) => bookById(id)).filter((b): b is NonNullable<typeof b> => Boolean(b))
}

/** Home discovery shelves — illustrative groupings, not live rankings. */
export const discoveryShelves = [
  {
    id: 'recommended',
    title: 'Recommended for you',
    description: 'A personal shelf shaped from sample preferences.',
    bookIds: ['sample-book-1', 'sample-book-7', 'sample-book-2', 'sample-book-12', 'sample-book-5'],
  },
  {
    id: 'trending',
    title: 'Trending this week',
    description: 'Illustrative engagement leaders in the preview catalogue.',
    bookIds: ['sample-book-2', 'sample-book-11', 'sample-book-8', 'sample-book-1'],
  },
  {
    id: 'popular',
    title: 'Popular books',
    description: 'Frequently opened sample titles.',
    bookIds: ['sample-book-1', 'sample-book-3', 'sample-book-6', 'sample-book-4', 'sample-book-9'],
  },
  {
    id: 'new-releases',
    title: 'New releases',
    description: 'Recently added sample covers.',
    bookIds: [
      'sample-book-12',
      'sample-book-11',
      'sample-book-10',
      'sample-book-9',
      'sample-book-8',
    ],
  },
  {
    id: 'most-discussed',
    title: 'Most discussed books',
    description: 'Titles with active sample conversation cards.',
    bookIds: ['sample-book-1', 'sample-book-3', 'sample-book-2', 'sample-book-5'],
  },
  {
    id: 'romance',
    title: 'Romance and relationships',
    description: 'Intimate stories of choosing each other.',
    bookIds: ['sample-book-1', 'sample-book-7', 'sample-book-12', 'sample-book-2'],
  },
  {
    id: 'african-queer',
    title: 'African queer literature',
    description: 'Work centred in African queer lives and histories.',
    bookIds: ['sample-book-5', 'sample-book-10', 'sample-book-4', 'sample-book-6', 'sample-book-3'],
  },
  {
    id: 'mystery',
    title: 'Mystery and suspense',
    description: 'Maps, harbours and night markets.',
    bookIds: ['sample-book-8', 'sample-book-11', 'sample-book-2'],
  },
  {
    id: 'short-stories',
    title: 'Short stories',
    description: 'Compact pieces for a single sitting.',
    bookIds: ['sample-book-9', 'sample-book-3'],
  },
  {
    id: 'updated-chapters',
    title: 'Recently updated chapters',
    description: 'Sample chapter drops from followed creators.',
    bookIds: ['sample-book-1', 'sample-book-5', 'sample-book-2', 'sample-book-10'],
  },
] as const

export function shelfBooks(shelfId: (typeof discoveryShelves)[number]['id']) {
  const shelf = discoveryShelves.find((s) => s.id === shelfId)
  return shelf ? booksByIds([...shelf.bookIds]) : []
}

export const sampleChapterMeta: Record<string, string> = {
  'sample-book-1': 'Chapter 4 · illustrative',
  'sample-book-5': 'Chapter 2 · illustrative',
  'sample-book-2': 'Chapter 6 · illustrative',
  'sample-book-10': 'Chapter 1 · illustrative',
}

export const continueReadingShelf = {
  bookId: sampleContinueReading.bookId,
  meta: `${sampleContinueReading.chapterLabel} · ${sampleContinueReading.progressLabel}`,
}

export type BookshelfShelfId =
  'currently-reading' | 'want-to-read' | 'completed' | 'saved' | 'history' | 'collections'

export const bookshelfShelves: {
  id: BookshelfShelfId
  title: string
  description: string
  bookIds: string[]
  progress?: Record<string, number>
}[] = [
  {
    id: 'currently-reading',
    title: 'Currently reading',
    description: 'In-progress sample titles with illustrative progress.',
    bookIds: ['sample-book-5', 'sample-book-1', 'sample-book-2'],
    progress: {
      'sample-book-5': 34,
      'sample-book-1': 62,
      'sample-book-2': 18,
    },
  },
  {
    id: 'want-to-read',
    title: 'Want to read',
    description: 'Queued from Discover and recommendations.',
    bookIds: ['sample-book-8', 'sample-book-11', 'sample-book-12', 'sample-book-9'],
  },
  {
    id: 'completed',
    title: 'Completed',
    description: 'Finished in this preview library.',
    bookIds: ['sample-book-3', 'sample-book-6'],
  },
  {
    id: 'saved',
    title: 'Saved books',
    description: 'Bookmarked covers kept for later.',
    bookIds: ['sample-book-4', 'sample-book-7', 'sample-book-10'],
  },
  {
    id: 'history',
    title: 'Reading history',
    description: 'Recently opened sample chapters.',
    bookIds: ['sample-book-5', 'sample-book-1', 'sample-book-3', 'sample-book-2'],
  },
  {
    id: 'collections',
    title: 'Personal collections',
    description: 'Harbour nights — illustrative curated set.',
    bookIds: ['sample-book-5', 'sample-book-8', 'sample-book-10', 'sample-book-2'],
  },
]

export type SampleChapter = {
  id: string
  title: string
  body: string
}

export const sampleChaptersByBook: Record<string, SampleChapter[]> = {
  'sample-book-5': [
    {
      id: 'ch-1',
      title: 'Chapter 1 — Low water',
      body: 'The tide left a mirror on the Cape Coast sand, and in it Esi thought she saw a name the archive had refused to keep. She walked the jetty with a notebook already damp at the corners, counting lanterns instead of minutes.\n\nSomewhere behind the fort wall, a cartographer she was not supposed to love folded maps that only told the truth after dark.',
    },
    {
      id: 'ch-2',
      title: 'Chapter 2 — Tide tables',
      body: 'By the second morning the tide tables felt like correspondence. Each high-water mark was a sentence someone had risked writing. She copied them carefully, then closed the book before the clerk returned.\n\nIllustrative preview text only — not a published chapter.',
    },
    {
      id: 'ch-3',
      title: 'Chapter 3 — The fort light',
      body: 'When the fort light swung across the water, the two of them stood apart on purpose. Distance was a language they had learned from the colonial record; tenderness was the dialect they invented anyway.',
    },
  ],
  'sample-book-1': [
    {
      id: 'ch-1',
      title: 'Chapter 1 — Orange blossom',
      body: 'Lagos arrived in the letter as heat and orange blossom. Berlin answered with train schedules and a careful handwriting that never quite said stay.\n\nSample chapter text for the Genova reading preview.',
    },
    {
      id: 'ch-2',
      title: 'Chapter 2 — Two clocks',
      body: 'They kept two clocks on the desk: one for the grove, one for the flat above the Spree. Love, they discovered, was a problem of simultaneous presence.',
    },
  ],
}

export function chaptersForBook(bookId: string): SampleChapter[] {
  return (
    sampleChaptersByBook[bookId] ?? [
      {
        id: 'ch-1',
        title: 'Chapter 1 — Opening',
        body: 'This sample title includes a short reading preview. Full manuscripts will arrive with live publishing.\n\nIllustrative text only — authentication and content servers are not connected.',
      },
      {
        id: 'ch-2',
        title: 'Chapter 2 — Continuation',
        body: 'A second sample chapter so navigation and progress controls can be exercised in preview mode.',
      },
    ]
  )
}
