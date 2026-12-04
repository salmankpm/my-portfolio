import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';

import ErrorBoundary from './components/ErrorBoundary';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';

import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './admin/ProtectedRoute';

const AdminLoginPage = lazy(() => import('./admin/AdminLoginPage'));
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const AdminDashboardPage = lazy(() => import('./admin/AdminDashboardPage'));
const AdminProfilePage = lazy(() => import('./admin/AdminProfilePage'));
const AdminProjectsPage = lazy(() => import('./admin/AdminProjectsPage'));
const AdminSkillsPage = lazy(() => import('./admin/AdminSkillsPage'));
const AdminExperiencePage = lazy(() => import('./admin/AdminExperiencePage'));
const AdminEducationPage = lazy(() => import('./admin/AdminEducationPage'));
const AdminServicesPage = lazy(() => import('./admin/AdminServicesPage'));
const AdminMessagesPage = lazy(() => import('./admin/AdminMessagesPage'));
const AdminSettingsPage = lazy(() => import('./admin/AdminSettingsPage'));

function RouteLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-softBg">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <AuthProvider>
            <PortfolioProvider>
              <BrowserRouter>
                <Suspense fallback={<RouteLoader />}>
                  <Routes>
                    {/* Public Portfolio */}
                    <Route element={<PublicLayout />}>
                      <Route path="/" element={<HomePage />} />
                    </Route>

                    {/* Admin Login / Initial Setup */}
                    <Route path="/admin/login" element={<AdminLoginPage />} />
                    <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

                    {/* Protected Admin CMS */}
                    <Route element={<ProtectedRoute />}>
                      <Route element={<AdminLayout />}>
                        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                        <Route path="/admin/profile" element={<AdminProfilePage />} />
                        <Route path="/admin/projects" element={<AdminProjectsPage />} />
                        <Route path="/admin/skills" element={<AdminSkillsPage />} />
                        <Route path="/admin/experience" element={<AdminExperiencePage />} />
                        <Route path="/admin/education" element={<AdminEducationPage />} />
                        <Route path="/admin/services" element={<AdminServicesPage />} />
                        <Route path="/admin/messages" element={<AdminMessagesPage />} />
                        <Route path="/admin/settings" element={<AdminSettingsPage />} />
                      </Route>
                    </Route>

                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </PortfolioProvider>
          </AuthProvider>
        </ToastProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
