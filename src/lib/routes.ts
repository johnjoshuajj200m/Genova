export const routes = {
  home: '/',
  explore: '/explore',
  reader: '/app',
  creator: '/studio',
  createBook: '/studio/create',
  about: '/about',
  privacy: '/privacy',
  safety: '/safety',
} as const

export type AppRoute = (typeof routes)[keyof typeof routes]
