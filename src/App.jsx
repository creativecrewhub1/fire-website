import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, LazyMotion, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';

// Home ships in the initial bundle; the rest load on navigation.
const Services = lazy(() => import('./pages/Services'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

const loadFeatures = () => import('./motionFeatures').then((mod) => mod.default);

function NotFound() {
  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-4 py-24">
        <h1 className="font-display text-4xl font-extrabold text-slate-900">Page not found</h1>
        <p className="mt-4 text-slate-600">This address does not match a page on our website.</p>
        <Link
          to="/"
          className="mt-6 inline-block font-semibold text-orange-600 underline underline-offset-4 hover:text-orange-700"
        >
          Return home
        </Link>
      </section>
    </PageTransition>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      {/* min-height matches PageTransition so lazy pages don't collapse the layout */}
      <Suspense fallback={<div className="min-h-[calc(100vh-4rem)]" />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LazyMotion features={loadFeatures}>
        <MotionConfig reducedMotion="user" transition={{ duration: 0.3 }}>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <div className="flex min-h-screen flex-col bg-gradient-to-br from-white via-orange-50/35 to-rose-50/25 text-slate-900">
            <Navbar />
            <div className="flex-1">
              <AnimatedRoutes />
            </div>
            <Footer />
          </div>
        </MotionConfig>
      </LazyMotion>
    </BrowserRouter>
  );
}
