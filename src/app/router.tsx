import { Navigate, Route, Routes } from 'react-router-dom'
import { CreatorShell } from '@/app/CreatorShell'
import { PublicShell } from '@/app/PublicShell'
import {
  AdminAnalyticsPage,
  AdminOverviewPage,
  AdminPublicationsPage,
  AdminReportsPage,
  AdminSafetyPage,
  AdminSettingsPage,
  AdminUsersPage,
  AdminVerificationPage,
} from '@/features/admin/AdminPages'
import { AdminShell } from '@/features/admin/AdminShell'
import { LoginPage } from '@/features/auth/LoginPage'
import { OnboardingPage } from '@/features/auth/OnboardingPage'
import { PreviewAckPage } from '@/features/auth/PreviewAckPage'
import { PreviewGate } from '@/features/auth/PreviewGate'
import { RecoverPage } from '@/features/auth/RecoverPage'
import { RegisterPage } from '@/features/auth/RegisterPage'
import { VerifyEmailPage } from '@/features/auth/VerifyEmailPage'
import { CreateBookPage } from '@/features/creator/CreateBookPage'
import { CreatorDashboardPage } from '@/features/creator/CreatorDashboardPage'
import { ExplorePage } from '@/features/landing/ExplorePage'
import { LandingPage } from '@/features/landing/LandingPage'
import { StaticInfoPage } from '@/features/legal/StaticInfoPage'
import { MemberBookshelfPage } from '@/features/member/MemberBookshelfPage'
import { MemberCommunityPage } from '@/features/member/MemberCommunityPage'
import { MemberDiscoverPage } from '@/features/member/MemberDiscoverPage'
import { MemberFollowingPage } from '@/features/member/MemberFollowingPage'
import { MemberGroupsPage } from '@/features/member/MemberGroupsPage'
import { MemberHomePage } from '@/features/member/MemberHomePage'
import { MemberMessagesPage } from '@/features/member/MemberMessagesPage'
import { MemberProfilePage } from '@/features/member/MemberProfilePage'
import { MemberReadPage } from '@/features/member/MemberReadPage'
import { MemberSettingsPage } from '@/features/member/MemberSettingsPage'
import { MemberShell } from '@/features/member/MemberShell'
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
          path="auth-setup"
          element={
            <StaticInfoPage
              eyebrow="Auth setup"
              title="What real authentication requires"
              paragraphs={[
                'Genova’s Sign up and Log in screens validate forms in the browser and open an illustrative preview session only. They do not create server accounts.',
                'Continue with Google is disabled until a Cloudflare Worker OAuth callback and Google Cloud client secrets exist. See docs/AUTH_SETUP.md in the repository for the exact checklist. Never place OAuth secrets in VITE_* variables.',
                'Email verification, password reset delivery and HttpOnly sessions also require the Worker identity module and an email provider — not activated in this milestone.',
              ]}
            />
          }
        />
        <Route
          path="about"
          element={
            <StaticInfoPage
              eyebrow="About"
              title="About Genova"
              paragraphs={[
                'Genova is an independent publishing platform for African queer literature—built so writers can publish carefully, readers can find work that matters, and communities can gather with privacy taken seriously.',
                'Member experiences you can open today are labelled preview sessions. Live authentication is not active yet.',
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
                'Preview sessions store a display profile in sessionStorage for UI review only. Formal policies ship with authentication activation.',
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
                'The admin console UI is separate and cannot grant real privileges from the browser alone.',
              ]}
            />
          }
        />
      </Route>

      <Route path="signup" element={<RegisterPage />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="recover" element={<RecoverPage />} />
      <Route path="verify-email" element={<VerifyEmailPage />} />
      <Route path="preview-ack" element={<PreviewAckPage />} />
      <Route path="onboarding" element={<OnboardingPage />} />

      <Route element={<PreviewGate />}>
        <Route path="app" element={<MemberShell />}>
          <Route index element={<MemberHomePage />} />
          <Route path="discover" element={<MemberDiscoverPage />} />
          <Route path="community" element={<MemberCommunityPage />} />
          <Route path="bookshelf" element={<MemberBookshelfPage />} />
          <Route path="following" element={<MemberFollowingPage />} />
          <Route path="groups" element={<MemberGroupsPage />} />
          <Route path="messages" element={<MemberMessagesPage />} />
          <Route path="profile" element={<MemberProfilePage />} />
          <Route path="settings" element={<MemberSettingsPage />} />
          <Route path="read/:bookId" element={<MemberReadPage />} />
        </Route>
        <Route path="studio" element={<CreatorShell />}>
          <Route index element={<CreatorDashboardPage />} />
          <Route path="create" element={<CreateBookPage />} />
        </Route>
      </Route>

      <Route path="admin" element={<AdminShell />}>
        <Route index element={<AdminOverviewPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="publications" element={<AdminPublicationsPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="verification" element={<AdminVerificationPage />} />
        <Route path="safety" element={<AdminSafetyPage />} />
        <Route path="analytics" element={<AdminAnalyticsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      <Route path="wireframes/register" element={<WireframeRegisterPage />} />
      <Route path="wireframes/login" element={<WireframeLoginPage />} />
      <Route path="wireframes/password-recovery" element={<WireframePasswordRecoveryPage />} />
      <Route path="wireframes/email-verification" element={<WireframeEmailVerificationPage />} />
      <Route path="wireframes/account-recovery" element={<WireframeAccountRecoveryPage />} />
      <Route path="wireframes/onboarding" element={<WireframeOnboardingPage />} />
      <Route path="wireframes/dashboard" element={<WireframeDashboardDesktopPage />} />
      <Route path="wireframes/dashboard-mobile" element={<WireframeDashboardMobilePage />} />

      <Route path="*" element={<Navigate to={routes.home} replace />} />
    </Routes>
  )
}
