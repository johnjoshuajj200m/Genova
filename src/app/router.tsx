import { Navigate, Route, Routes } from 'react-router-dom'
import { CreatorShell } from '@/app/CreatorShell'
import { PublicShell } from '@/app/PublicShell'
import { ReaderShell } from '@/app/ReaderShell'
import { CreateBookPage } from '@/features/creator/CreateBookPage'
import { CreatorDashboardPage } from '@/features/creator/CreatorDashboardPage'
import { ExplorePage } from '@/features/landing/ExplorePage'
import { LandingPage } from '@/features/landing/LandingPage'
import { StaticInfoPage } from '@/features/legal/StaticInfoPage'
import { ReaderHomePage } from '@/features/reader/ReaderHomePage'
import {
  WireframeAccountRecoveryPage,
  WireframeEmailVerificationPage,
  WireframeLoginPage,
  WireframeOnboardingPage,
  WireframePasswordRecoveryPage,
  WireframeRegisterPage,
} from '@/features/wireframes/AuthWireframePages'
import {
  WireframeDashboardDesktopPage,
  WireframeDashboardMobilePage,
} from '@/features/wireframes/DashboardWireframePages'
import { WireframesIndexPage } from '@/features/wireframes/WireframesIndexPage'
import { routes } from '@/lib/routes'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<PublicShell />}>
        <Route index element={<LandingPage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="wireframes" element={<WireframesIndexPage />} />
        <Route
          path="about"
          element={
            <StaticInfoPage
              eyebrow="About"
              title="About Genova"
              paragraphs={[
                'Genova is an independent publishing platform for African queer literature—built so writers can publish carefully, readers can find work that matters, and communities can gather with privacy taken seriously.',
                'This Milestone 1 release is a visual and structural foundation. Authentication, live catalogue systems and messaging are not active yet.',
              ]}
            />
          }
        />
        <Route
          path="privacy"
          element={
            <StaticInfoPage
              eyebrow="Privacy"
              title="Privacy principles"
              paragraphs={[
                'Privacy is a product requirement for Genova. Account systems will support careful data handling, private profile settings and informed consent.',
                'No personal account data is collected by this Milestone 1 front-end shell. Formal policies will ship with authentication milestones.',
              ]}
            />
          }
        />
        <Route
          path="safety"
          element={
            <StaticInfoPage
              eyebrow="Safety"
              title="Safety and care"
              paragraphs={[
                'Genova is intended for a potentially vulnerable community. Blocking, reporting, moderation and rate limiting are planned foundations.',
                'This page is informational for Milestone 1. Safety tooling is not implemented yet and will not be presented as working until tested.',
              ]}
            />
          }
        />
      </Route>

      <Route path="wireframes/register" element={<WireframeRegisterPage />} />
      <Route path="wireframes/login" element={<WireframeLoginPage />} />
      <Route path="wireframes/password-recovery" element={<WireframePasswordRecoveryPage />} />
      <Route path="wireframes/email-verification" element={<WireframeEmailVerificationPage />} />
      <Route path="wireframes/account-recovery" element={<WireframeAccountRecoveryPage />} />
      <Route path="wireframes/onboarding" element={<WireframeOnboardingPage />} />
      <Route path="wireframes/dashboard" element={<WireframeDashboardDesktopPage />} />
      <Route path="wireframes/dashboard-mobile" element={<WireframeDashboardMobilePage />} />

      <Route path="app" element={<ReaderShell />}>
        <Route index element={<ReaderHomePage />} />
      </Route>

      <Route path="studio" element={<CreatorShell />}>
        <Route index element={<CreatorDashboardPage />} />
        <Route path="create" element={<CreateBookPage />} />
      </Route>

      <Route path="*" element={<Navigate to={routes.home} replace />} />
    </Routes>
  )
}
