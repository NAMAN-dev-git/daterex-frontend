import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { MarketingLayout } from '@/layouts/MarketingLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';

import { LandingPage } from '@/pages/marketing/LandingPage';
import { AuthPage } from '@/features/auth/AuthPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

import { ProtectedRoute, GuestRoute } from '@/features/auth/guards';
import { ROUTES } from '@/constants/routes';
import { PageLoader } from '@/components/feedback/PageLoader';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';

// Lazy-load dashboard pages to keep the initial marketing bundle lean.
const DashboardOverviewPage = lazy(() =>
  import('@/pages/dashboard/DashboardOverviewPage').then((m) => ({ default: m.DashboardOverviewPage })),
);
const UploadPage = lazy(() =>
  import('@/pages/dashboard/UploadPage').then((m) => ({ default: m.UploadPage })),
);
const AnalyticsPage = lazy(() =>
  import('@/pages/dashboard/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })),
);
const ChatPage = lazy(() =>
  import('@/pages/dashboard/ChatPage').then((m) => ({ default: m.ChatPage })),
);
const ReportPage = lazy(() =>
  import('@/pages/dashboard/ReportPage').then((m) => ({ default: m.ReportPage })),
);
const ForecastPage = lazy(() =>
  import('@/pages/dashboard/ForecastPage').then((m) => ({ default: m.ForecastPage })),
);
const LibraryPage = lazy(() =>
  import('@/pages/dashboard/LibraryPage').then((m) => ({ default: m.LibraryPage })),
);
const IntegrationsPage = lazy(() =>
  import('@/pages/dashboard/IntegrationsPage').then((m) => ({ default: m.IntegrationsPage })),
);
const AccountPage = lazy(() =>
  import('@/pages/dashboard/AccountPage').then((m) => ({ default: m.AccountPage })),
);
const DashboardStubPage = lazy(() =>
  import('@/pages/dashboard/DashboardStubPage').then((m) => ({ default: m.DashboardStubPage })),
);

// Wrap lazily-loaded pages with Suspense + ErrorBoundary once at the layout level.
function LazyPage({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>{children}</Suspense>
    </ErrorBoundary>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Marketing */}
      <Route element={<MarketingLayout />}>
        <Route path={ROUTES.landing} element={<LandingPage />} />
        <Route
          path={ROUTES.pricing}
          element={
            <LazyPage>
              <DashboardStubPage
                title="Pricing"
                description="Simple pricing for modern businesses. Full plans arrive with the marketing pass."
              />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.enterprise}
          element={
            <LazyPage>
              <DashboardStubPage
                title="Enterprise"
                description="Enterprise AI built for modern organisations. Book a workshop in the meantime."
              />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.docs}
          element={
            <LazyPage>
              <DashboardStubPage
                title="Documentation"
                description="Build with the Daterex Intelligence API. Full docs coming in the marketing pass."
              />
            </LazyPage>
          }
        />
      </Route>

      {/* Auth (guest only) */}
      <Route element={<AuthLayout />}>
        <Route
          path={ROUTES.auth}
          element={
            <GuestRoute>
              <AuthPage />
            </GuestRoute>
          }
        />
      </Route>

      {/* Dashboard (protected) */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path={ROUTES.dashboard}
          element={
            <LazyPage>
              <DashboardOverviewPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.upload}
          element={
            <LazyPage>
              <UploadPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.analytics}
          element={
            <LazyPage>
              <AnalyticsPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.chat}
          element={
            <LazyPage>
              <ChatPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.report}
          element={
            <LazyPage>
              <ReportPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.forecast}
          element={
            <LazyPage>
              <ForecastPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.library}
          element={
            <LazyPage>
              <LibraryPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.integrations}
          element={
            <LazyPage>
              <IntegrationsPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.account}
          element={
            <LazyPage>
              <AccountPage />
            </LazyPage>
          }
        />
        {/* /settings redirects into the Account Center */}
        <Route path={ROUTES.settings} element={<Navigate to={ROUTES.account} replace />} />
        {/* /reports index defers to the single report view for now */}
        <Route path={ROUTES.reports} element={<Navigate to={ROUTES.report} replace />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
