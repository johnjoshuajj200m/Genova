/**
 * Illustrative sample content for Milestone 1 visual shells only.
 * Not real catalogue data. Do not present as live product inventory.
 */
export const SAMPLE_DISCLAIMER =
  'Illustrative sample content for design review — not live catalogue data.'

export type SampleBook = {
  id: string
  title: string
  author: string
  blurb: string
  genre: string
}

export type SampleAuthor = {
  id: string
  displayName: string
  focus: string
  locationLabel: string
}

export type SampleFeedItem = {
  id: string
  title: string
  excerpt: string
  author: string
}

export const sampleFeaturedBook: SampleBook = {
  id: 'sample-book-1',
  title: 'Letters from the Orange Grove',
  author: 'Amina Okoro (sample)',
  blurb:
    'A tender novel about chosen family, migration, and the stories we keep when home is complicated.',
  genre: 'Literary fiction',
}

export const sampleBooks: SampleBook[] = [
  sampleFeaturedBook,
  {
    id: 'sample-book-2',
    title: 'Night Market Cartography',
    author: 'Kofi Mensah (sample)',
    blurb: 'Maps, markets, and quiet rebellions told across three coastal cities.',
    genre: 'Speculative',
  },
  {
    id: 'sample-book-3',
    title: 'Soft Armour',
    author: 'Naledi Dube (sample)',
    blurb: 'Essays on body, belonging, and writing as a form of care.',
    genre: 'Essays',
  },
]

export const sampleAuthors: SampleAuthor[] = [
  {
    id: 'sample-author-1',
    displayName: 'Amina Okoro (sample)',
    focus: 'Literary fiction & diaspora narratives',
    locationLabel: 'Lagos / Berlin (illustrative)',
  },
  {
    id: 'sample-author-2',
    displayName: 'Kofi Mensah (sample)',
    focus: 'Speculative short fiction',
    locationLabel: 'Accra (illustrative)',
  },
  {
    id: 'sample-author-3',
    displayName: 'Naledi Dube (sample)',
    focus: 'Essays and memoir',
    locationLabel: 'Johannesburg (illustrative)',
  },
]

export const sampleFeedItems: SampleFeedItem[] = [
  {
    id: 'sample-feed-1',
    title: 'New chapter drop: Letters from the Orange Grove',
    excerpt: 'Illustrative feed card showing how readers might discover ongoing work.',
    author: 'Amina Okoro (sample)',
  },
  {
    id: 'sample-feed-2',
    title: 'Community reading circle — soft launches',
    excerpt: 'Placeholder activity describing a future community gathering format.',
    author: 'Genova Community (sample)',
  },
]

export const sampleAnalytics = {
  disclaimer: 'Illustrative analytics preview — not connected to real metrics.',
  reads: 1284,
  followers: 96,
  drafts: 3,
  published: 1,
} as const
