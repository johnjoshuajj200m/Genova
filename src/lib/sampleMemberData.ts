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
