import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import { Link } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<PageTransition><section className="mx-auto max-w-7xl px-4 py-24"><h1 className="text-4xl font-bold">Page not found</h1><p className="mt-4 text-slate-300">This address does not match a page on our website.</p><Link to="/" className="mt-6 inline-block text-orange-400">Return home</Link></section></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.3 }}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-white via-orange-50/35 to-rose-50/25 text-slate-900">
        <Navbar />
        <div className="flex-1">
          <AnimatedRoutes />
        </div>
        <Footer />
      </div>
      </MotionConfig>
    </BrowserRouter>
  );
}
