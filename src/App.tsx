import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import ConsumerLayout from '@/components/layout/ConsumerLayout'
import AppLayout from '@/components/layout/AppLayout'
import { useUiStore } from '@/stores/ui'
import { useAuthStore } from '@/stores/auth'

// Consumer (public catalog + playback)
const HomePage = lazy(() => import('@/pages/consumer/HomePage'))
const BrowsePage = lazy(() => import('@/pages/consumer/BrowsePage'))
const TitleDetailPage = lazy(() => import('@/pages/consumer/TitleDetailPage'))
const WatchPage = lazy(() => import('@/pages/consumer/WatchPage'))
const MyListPage = lazy(() => import('@/pages/consumer/MyListPage'))
const PlansPage = lazy(() => import('@/pages/consumer/PlansPage'))

// Auth (standalone / blank)
const LoginPage = lazy(() => import('@/pages/consumer/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/consumer/RegisterPage'))

// Admin app (guarded)
const DashboardPage = lazy(() => import('@/pages/app/DashboardPage'))
const ContentPage = lazy(() => import('@/pages/app/ContentPage'))
const SubscribersPage = lazy(() => import('@/pages/app/SubscribersPage'))
const AudiencePage = lazy(() => import('@/pages/app/AudiencePage'))
const SettingsPage = lazy(() => import('@/pages/app/SettingsPage'))
const NotFoundPage = lazy(() => import('@/pages/app/NotFoundPage'))

function RequireAuth({ children }: { children: React.ReactNode }) {
  const isAuth = useAuthStore((s) => s.isAuthenticated())
  const location = useLocation()
  if (!isAuth) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />
  }
  return <>{children}</>
}

function PageLoader() {
  return (
    <div className="flex h-screen w-full items-center justify-center" style={{ backgroundColor: 'var(--tx-body-bg)' }}>
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
    </div>
  )
}

export default function App() {
  const applyTheme = useUiStore((s) => s.applyTheme)

  useEffect(() => {
    applyTheme()
    document.title = 'Streaming — Filmes & Séries'
  }, [applyTheme])

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Consumer site (translucent navbar + footer) */}
        <Route element={<ConsumerLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/titulo/:slug" element={<TitleDetailPage />} />
          <Route path="/assistir/:slug" element={<WatchPage />} />
          <Route path="/minha-lista" element={<MyListPage />} />
          <Route path="/planos" element={<PlansPage />} />
        </Route>

        {/* Auth (blank layout) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegisterPage />} />

        {/* Admin app (guarded, sidebar + topbar) */}
        <Route
          path="/app"
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="conteudo" element={<ContentPage />} />
          <Route path="assinantes" element={<SubscribersPage />} />
          <Route path="audiencia" element={<AudiencePage />} />
          <Route path="configuracoes" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
