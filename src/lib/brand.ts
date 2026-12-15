/**
 * Approved GENOVA brand tokens.
 * Do not introduce alternate colour systems without an ADR in docs/DECISIONS.md.
 */
export const brand = {
  name: 'GENOVA',
  tagline: 'African Queer Stories & Community',
  colors: {
    forest: '#253D35',
    ivory: '#F7F3EB',
    terracotta: '#B65E50',
    charcoal: '#292725',
    sand: '#E6DDD0',
  },
} as const

export type BrandColor = keyof typeof brand.colors
