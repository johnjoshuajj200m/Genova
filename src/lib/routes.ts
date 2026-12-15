export const routes = {
  home: '/',
  explore: '/explore',
  reader: '/app',
  creator: '/studio',
  createBook: '/studio/create',
  about: '/about',
  privacy: '/privacy',
  safety: '/safety',
  wireframes: '/wireframes',
  wireframeRegister: '/wireframes/register',
  wireframeLogin: '/wireframes/login',
  wireframePasswordRecovery: '/wireframes/password-recovery',
  wireframeEmailVerification: '/wireframes/email-verification',
  wireframeAccountRecovery: '/wireframes/account-recovery',
  wireframeOnboarding: '/wireframes/onboarding',
  wireframeDashboard: '/wireframes/dashboard',
  wireframeDashboardMobile: '/wireframes/dashboard-mobile',
} as const

export type AppRoute = (typeof routes)[keyof typeof routes]
