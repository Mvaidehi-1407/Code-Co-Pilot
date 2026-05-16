import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import WorkspacePage from './pages/WorkspacePage';
import ProfilePage from './pages/ProfilePage';
import TemplatesPage from './pages/TemplatesPage';
import LoginPage from './pages/LoginPage';
import { AppProvider, useApp } from './context/AppContext';
import ParticleField from './components/ParticleField';

// Protected route — redirects to /login if not authenticated
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function AppShell() {
  const [splashDone, setSplashDone] = useState(false);
  const { isAuthenticated } = useApp();

  return (
    <>
      <ParticleField />
      {!splashDone && <SplashScreen onDone={() => setSplashDone(true)} />}
      {splashDone && (
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/workspace" replace /> : <LoginPage />
          } />
          <Route path="/" element={
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
              <Navbar />
              <div style={{ flex: 1 }}>
                <LandingPage />
              </div>
            </div>
          } />

          {/* Protected routes */}
          <Route path="/workspace" element={
            <ProtectedRoute>
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
                <Navbar />
                <div style={{ display: 'flex', flex: 1, paddingTop: 'var(--nav-height)' }}>
                  <Sidebar />
                  <WorkspacePage />
                </div>
              </div>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
                <Navbar />
                <div style={{ display: 'flex', flex: 1, paddingTop: 'var(--nav-height)' }}>
                  <ProfilePage />
                </div>
              </div>
            </ProtectedRoute>
          } />
          <Route path="/templates" element={
            <ProtectedRoute>
              <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
                <Navbar />
                <div style={{ display: 'flex', flex: 1, paddingTop: 'var(--nav-height)' }}>
                  <TemplatesPage />
                </div>
              </div>
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  );
}
