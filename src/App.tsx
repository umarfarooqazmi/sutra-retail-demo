import { lazy, Suspense, useEffect, type ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { domAnimation, LazyMotion, m, MotionConfig } from 'framer-motion';
import { site } from './config/site.config';
import { Layout } from './components/Layout';
import Home from './pages/Home';

const Collections = lazy(() => import('./pages/Collections'));
const Lookbook = lazy(() => import('./pages/Lookbook'));
const Tailoring = lazy(() => import('./pages/Tailoring'));
const FabricGuide = lazy(() => import('./pages/FabricGuide'));
const Brands = lazy(() => import('./pages/Brands'));
const About = lazy(() => import('./pages/About'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Visit = lazy(() => import('./pages/Visit'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Scroll to top (or to #hash) on navigation. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 350);
      return () => window.clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

/** Page entrance transition. */
function Page({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <m.div key={pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </m.div>
  );
}

const gate = (enabled: boolean, el: ReactNode) => (enabled ? el : <Navigate to="/" replace />);

export default function App() {
  const f = site.features;
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <ScrollManager />
        <Layout>
          <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
            <Page>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/lookbook" element={gate(f.showLookbook, <Lookbook />)} />
                <Route path="/tailoring" element={gate(f.showTailoring, <Tailoring />)} />
                <Route path="/fabric-guide" element={gate(f.showFabricGuide, <FabricGuide />)} />
                <Route path="/brands" element={gate(f.showBrandsWeCarry, <Brands />)} />
                <Route path="/about" element={<About />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/visit" element={<Visit />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Page>
          </Suspense>
        </Layout>
      </MotionConfig>
    </LazyMotion>
  );
}
