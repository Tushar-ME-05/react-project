import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { DataContext } from './data.js';
import Navbar from './components/Navbar.jsx';
import Loader from './components/Loader.jsx';
import SpaceBackground from './components/SpaceBackground.jsx';
import Cursor from './components/Cursor.jsx';
import Footer from './components/Footer.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

const pages = [
  ['/', lazy(() => import('./pages/Home.jsx')), 'Home'],
  ['/about', lazy(() => import('./pages/About.jsx')), 'About'],
  ['/experience', lazy(() => import('./pages/Experience.jsx')), 'Experience'],
  ['/projects', lazy(() => import('./pages/Projects.jsx')), 'Projects'],
  ['/education', lazy(() => import('./pages/Education.jsx')), 'Education'],
  ['/skills', lazy(() => import('./pages/Skills.jsx')), 'Skills'],
  ['/achievements', lazy(() => import('./pages/Achievements.jsx')), 'Achievements'],
  ['/interests', lazy(() => import('./pages/Interests.jsx')), 'Interests'],
  ['/contact', lazy(() => import('./pages/Contact.jsx')), 'Contact'],
];
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

export default function App() {
  const location = useLocation();
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [intro, setIntro] = useState(true);
  const { scrollYProgress } = useScroll();

  const load = useCallback(() => {
    setFailed(false);
    fetch('/portfolio-data.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  useEffect(load, [load]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setIntro(false), reduced ? 300 : 2400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const page = pages.find(([path]) => path === location.pathname)?.[2] ?? 'Page not found';
    document.title = page === 'Home' ? 'Tushar Meshram | Full Stack Developer' : `${page} | Tushar Meshram`;
  }, [location.pathname]);

  if (failed) {
    return (
      <div className="state-screen" role="alert">
        <h1>Could not load the portfolio</h1>
        <p>Check your connection and try again.</p>
        <button className="btn btn-primary" onClick={load}>Retry</button>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>{(intro || !data) && <Loader key="loader" />}</AnimatePresence>
      {data && (
        <DataContext.Provider value={data}>
          <a className="skip-link" href="#main">Skip to content</a>
          <SpaceBackground />
          <Cursor />
          <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
          <Navbar />
          <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
            <motion.main
              id="main"
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="warp" aria-hidden="true" />
              <ErrorBoundary>
                <Suspense fallback={<div className="route-loading" role="status"><span />Plotting course…</div>}>
                  <Routes location={location}>
                    {pages.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
              <Footer />
            </motion.main>
          </AnimatePresence>
        </DataContext.Provider>
      )}
    </>
  );
}
