import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import HomePage from './pages/HomePage';

const WorkPage = lazy(() => import('./pages/WorkPage'));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const TechStackPage = lazy(() => import('./pages/TechStackPage'));
const CertificatesPage = lazy(() => import('./pages/CertificatesPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hash) {
      const id = hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }, 60);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function PageFallback() {
  return (
    <div className="min-h-screen bg-[#0A1411] text-[#F0E6D2] flex items-center justify-center font-code text-xs uppercase tracking-[0.2em]">
      Loading…
    </div>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A1411] text-[#16130F]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#E8C24A] focus:text-[#0A1411] focus:font-code focus:text-xs focus:font-bold"
        >
          Skip to main content
        </a>
        <ScrollManager />
        <main id="main-content">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />
              <Route path="/tech-stack" element={<TechStackPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/certificates" element={<CertificatesPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Clean redirects for legacy routes */}
              <Route path="/projects" element={<Navigate to="/work" replace />} />
              <Route path="/skills" element={<Navigate to="/tech-stack" replace />} />
              <Route path="/education" element={<Navigate to="/about#education" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
