/**
 * Approved GENOVA brand tokens.
 * Do not introduce alternate colour systems without an ADR in docs/DECISIONS.md.
 */
export const brand = {
  name: 'GENOVA',
  wordmark: 'Genova',
  tagline: 'African Queer Stories & Community',
  colors: {
    forest: '#253D35',
    ivory: '#F7F3EB',
    terracotta: '#B65E50',
    charcoal: '#292725',
    sand: '#E6DDD0',
  },
  /** Full lockup — transparent PNG */
  logoSrc: '/brand/genova-logo.png',
  /** Compact lockup (mark + wordmark) — transparent PNG for hero / tight layouts */
  logoCompactSrc: '/brand/genova-logo-compact.png',
  /** Compact G mark — transparent PNG for nav / favicon */
  markSrc: '/brand/genova-mark.png',
  logoAlt: 'Genova — African Queer Stories & Community logo',
  markAlt: 'Genova mark',
} as const

export type BrandColor = keyof typeof brand.colors
