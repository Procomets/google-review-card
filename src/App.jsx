import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { AuthProvider } from './contexts/AuthContext.jsx';

const AuthPage = lazy(() => import('./pages/AuthPage.jsx'));
const LandingPage = lazy(() => import('./pages/LandingPage.jsx'));
const PublicFeedbackPage = lazy(() => import('./pages/PublicFeedbackPage.jsx'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'));

import Navbar from './components/Navbar';
import SubtleBackground from './components/ParticleBackground';
import Footer from './components/Footer';
import Home from './pages/Home';
const About = lazy(() => import('./pages/About'));

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const scrollToElement = (attempts) => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else if (attempts > 0) {
          setTimeout(() => scrollToElement(attempts - 1), 100);
        }
      };
      scrollToElement(10);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  useEffect(() => {
    const handleGlobalClick = (e) => {
      const anchor = e.target.closest('a');
      if (anchor) {
        const href = anchor.getAttribute('href') || anchor.getAttribute('to') || '';
        if (href.includes('#')) {
          const id = href.split('#')[1];
          const element = document.getElementById(id);
          if (element) {
            e.preventDefault();
            element.scrollIntoView({ behavior: 'smooth' });
            window.history.pushState(null, '', href);
          }
        }
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollHandler />
        <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-gray-500 text-sm">Loading...</div>}>
          <Routes>
          {/* Procomets Website Routes */}
          <Route path="/" element={
            <div className="relative min-h-screen hero-gradient">
              <SubtleBackground />
              <Navbar />
              <Home />
              <Footer />
            </div>
          } />
          <Route path="/about" element={
            <div className="relative min-h-screen hero-gradient">
              <SubtleBackground />
              <Navbar />
              <About />
              <Footer />
            </div>
          } />

          {/* Review Card Routes */}
          <Route path="/reviewcard" element={<LandingPage />} />
          <Route path="/reviewcard/login" element={<AuthPage />} />
          <Route path="/reviewcard/f/:slug" element={<PublicFeedbackPage />} />
          <Route path="/reviewcard/admin/*" element={<AdminDashboard />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
