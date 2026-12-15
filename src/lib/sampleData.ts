/**
 * Illustrative sample catalogue for Milestone 1 design review only.
 * Not live inventory. Do not present as real published titles.
 */
export const SAMPLE_DISCLAIMER = 'Sample catalogue for design review — not live titles or accounts.'

export type SampleBook = {
  id: string
  title: string
  author: string
  authorId: string
  blurb: string
  genre: string
  theme: string
  coverSrc: string
  coverAlt: string
}

export type SampleAuthor = {
  id: string
  displayName: string
  focus: string
  locationLabel: string
  bio: string
  portraitSrc: string
  portraitAlt: string
}

export type SampleFeedItem = {
  id: string
  title: string
  excerpt: string
  author: string
  bookId?: string
}

export const sampleAuthors: SampleAuthor[] = [
  {
    id: 'sample-author-1',
    displayName: 'Amina Okoro (sample)',
    focus: 'Contemporary romance & diaspora fiction',
    locationLabel: 'Lagos / Berlin (illustrative)',
    bio: 'Writes intimate novels about love across distance and the courage of choosing yourself.',
    portraitSrc: '/images/authors/amina-okoro.jpg',
    portraitAlt: 'Illustrated portrait of sample author Amina Okoro',
  },
  {
    id: 'sample-author-2',
    displayName: 'Kofi Mensah (sample)',
    focus: 'Speculative & forbidden-love narratives',
    locationLabel: 'Accra (illustrative)',
    bio: 'Maps desire through city nights, markets and stories that refuse to stay quiet.',
    portraitSrc: '/images/authors/kofi-mensah.jpg',
    portraitAlt: 'Illustrated portrait of sample author Kofi Mensah',
  },
  {
    id: 'sample-author-3',
    displayName: 'Naledi Dube (sample)',
    focus: 'Essays & coming-of-age',
    locationLabel: 'Johannesburg (illustrative)',
    bio: 'Essays on body, belonging and the soft armour of language.',
    portraitSrc: '/images/authors/naledi-dube.jpg',
    portraitAlt: 'Illustrated portrait of sample author Naledi Dube',
  },
  {
    id: 'sample-author-4',
    displayName: 'Thandiwe Moyo (sample)',
    focus: 'Family & identity fiction',
    locationLabel: 'Harare (illustrative)',
    bio: 'Novels about houses that keep secrets and the names families try to forget.',
    portraitSrc: '/images/authors/thandiwe-moyo.jpg',
    portraitAlt: 'Illustrated portrait of sample author Thandiwe Moyo',
  },
  {
    id: 'sample-author-5',
    displayName: 'Esi Boateng (sample)',
    focus: 'African queer historical fiction',
    locationLabel: 'Cape Coast (illustrative)',
    bio: 'Recovers harbour histories and the loves that lived between the official records.',
    portraitSrc: '/images/authors/esi-boateng.jpg',
    portraitAlt: 'Illustrated portrait of sample author Esi Boateng',
  },
  {
    id: 'sample-author-6',
    displayName: 'Ifeanyi Chukwuma (sample)',
    focus: 'Emotional literary fiction',
    locationLabel: 'Enugu (illustrative)',
    bio: 'Quiet novels about grief, tenderness and the taste of home.',
    portraitSrc: '/images/authors/ifeanyi-chukwuma.jpg',
    portraitAlt: 'Illustrated portrait of sample author Ifeanyi Chukwuma',
  },
]

export const sampleBooks: SampleBook[] = [
  {
    id: 'sample-book-1',
    title: 'Letters from the Orange Grove',
    author: 'Amina Okoro (sample)',
    authorId: 'sample-author-1',
    blurb:
      'Two women rebuild a life between Lagos and Berlin—letter by letter—when love asks them to stay and leave at once.',
    genre: 'Contemporary romance',
    theme: 'Contemporary African romance',
    coverSrc: '/images/covers/letters-from-the-orange-grove.jpg',
    coverAlt: 'Sample cover for Letters from the Orange Grove',
  },
  {
    id: 'sample-book-2',
    title: 'Night Market Cartography',
    author: 'Kofi Mensah (sample)',
    authorId: 'sample-author-2',
    blurb:
      'In Accra after dark, a forbidden love is charted through alleys, lanterns and maps that were never meant to be shared.',
    genre: 'Speculative',
    theme: 'Forbidden love',
    coverSrc: '/images/covers/night-market-cartography.jpg',
    coverAlt: 'Sample cover for Night Market Cartography',
  },
  {
    id: 'sample-book-3',
    title: 'Soft Armour',
    author: 'Naledi Dube (sample)',
    authorId: 'sample-author-3',
    blurb:
      'A coming-of-age essay collection on growing into your body, your voice and the people who make room for both.',
    genre: 'Essays',
    theme: 'Coming-of-age',
    coverSrc: '/images/covers/soft-armour.jpg',
    coverAlt: 'Sample cover for Soft Armour',
  },
  {
    id: 'sample-book-4',
    title: 'The House of Unspoken Names',
    author: 'Thandiwe Moyo (sample)',
    authorId: 'sample-author-4',
    blurb:
      'A family house holds three generations of silence—until one child insists on saying every name out loud.',
    genre: 'Literary fiction',
    theme: 'Family and identity',
    coverSrc: '/images/covers/the-house-of-unspoken-names.jpg',
    coverAlt: 'Sample cover for The House of Unspoken Names',
  },
  {
    id: 'sample-book-5',
    title: 'Harbour at Low Tide',
    author: 'Esi Boateng (sample)',
    authorId: 'sample-author-5',
    blurb:
      'On the Cape Coast shoreline, a historical love story surfaces between the tide tables and the colonial archive.',
    genre: 'Historical fiction',
    theme: 'African queer historical fiction',
    coverSrc: '/images/covers/harbour-at-low-tide.jpg',
    coverAlt: 'Sample cover for Harbour at Low Tide',
  },
  {
    id: 'sample-book-6',
    title: 'Salt on the Mango Leaf',
    author: 'Ifeanyi Chukwuma (sample)',
    authorId: 'sample-author-6',
    blurb:
      'After a funeral in Enugu, two brothers reckon with tenderness, inheritance and the quiet work of staying.',
    genre: 'Literary fiction',
    theme: 'Emotional literary fiction',
    coverSrc: '/images/covers/salt-on-the-mango-leaf.jpg',
    coverAlt: 'Sample cover for Salt on the Mango Leaf',
  },
  {
    id: 'sample-book-7',
    title: 'Dusk Letters',
    author: 'Amina Okoro (sample)',
    authorId: 'sample-author-1',
    blurb: 'A novella of messages left under orange trees when two women cannot yet say stay.',
    genre: 'Romance',
    theme: 'Contemporary African romance',
    coverSrc: '/images/covers/dusk-letters.jpg',
    coverAlt: 'Sample cover for Dusk Letters',
  },
  {
    id: 'sample-book-8',
    title: 'Lantern at the Jetty',
    author: 'Esi Boateng (sample)',
    authorId: 'sample-author-5',
    blurb:
      'A harbour mystery unfolds when a vanished cartographer leaves only tide tables and a warm lantern.',
    genre: 'Mystery',
    theme: 'Mystery and suspense',
    coverSrc: '/images/covers/lantern-harbour.jpg',
    coverAlt: 'Sample cover for Lantern at the Jetty',
  },
  {
    id: 'sample-book-9',
    title: 'Woven Stories',
    author: 'Naledi Dube (sample)',
    authorId: 'sample-author-3',
    blurb:
      'Twelve short pieces on cloth, kinship and the queer futures threaded through ordinary rooms.',
    genre: 'Short stories',
    theme: 'Short stories',
    coverSrc: '/images/covers/woven-stories.jpg',
    coverAlt: 'Sample cover for Woven Stories',
  },
  {
    id: 'sample-book-10',
    title: 'Tide Against the Fort',
    author: 'Esi Boateng (sample)',
    authorId: 'sample-author-5',
    blurb:
      'Historical fiction recovering loves that the colonial archive tried to erase along the Cape Coast.',
    genre: 'Historical fiction',
    theme: 'African queer literature',
    coverSrc: '/images/covers/tide-fort.jpg',
    coverAlt: 'Sample cover for Tide Against the Fort',
  },
  {
    id: 'sample-book-11',
    title: 'Rain on the Night Market',
    author: 'Kofi Mensah (sample)',
    authorId: 'sample-author-2',
    blurb:
      'Suspense through Accra after midnight—puddles, neon stalls and a map that should not exist.',
    genre: 'Mystery',
    theme: 'Mystery and suspense',
    coverSrc: '/images/covers/rain-market.jpg',
    coverAlt: 'Sample cover for Rain on the Night Market',
  },
  {
    id: 'sample-book-12',
    title: 'Two Chairs, One Mango Tree',
    author: 'Ifeanyi Chukwuma (sample)',
    authorId: 'sample-author-6',
    blurb:
      'A quiet romance about waiting under the same tree until courage arrives with the salt breeze.',
    genre: 'Romance',
    theme: 'Romance and relationships',
    coverSrc: '/images/covers/mango-chairs.jpg',
    coverAlt: 'Sample cover for Two Chairs, One Mango Tree',
  },
]

export const sampleFeaturedBook = sampleBooks[0]!

export const sampleFeedItems: SampleFeedItem[] = [
  {
    id: 'sample-feed-1',
    title: 'New sample chapter: Letters from the Orange Grove',
    excerpt:
      'Amina’s letters cross a continent—this feed card shows how new work could surface for readers.',
    author: 'Amina Okoro (sample)',
    bookId: 'sample-book-1',
  },
  {
    id: 'sample-feed-2',
    title: 'Reading list: six sample titles for design review',
    excerpt:
      'A curated set of illustrative covers used to shape Genova’s bookstore layout before launch.',
    author: 'Genova editors (sample)',
  },
]

export const sampleAnalytics = {
  disclaimer: 'Illustrative analytics only — not connected to real metrics.',
  reads: 1284,
  followers: 96,
  drafts: 3,
  published: 1,
} as const

export const sampleCategories = [
  'Romance',
  'Literary',
  'Essays',
  'Historical',
  'Speculative',
  'Coming-of-age',
] as const
