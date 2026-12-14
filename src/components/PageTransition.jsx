import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { m, useReducedMotion } from 'framer-motion';
import { BUSINESS_INFO } from '../data/businessData';

export default function PageTransition({ children }) {
  const mainRef = useRef(null);
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();

  // Run when the incoming page mounts, after AnimatePresence finishes its exit.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    mainRef.current?.focus({ preventScroll: true });
    const titles = { '/': 'Home', '/services': 'Services', '/about': 'About', '/contact': 'Contact' };
    document.title = `${titles[pathname] || 'Page not found'} | ${BUSINESS_INFO.name}`;
  }, [pathname]);

  return (
    <m.main
      ref={mainRef}
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -12 }}
      transition={{ duration: reducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-[calc(100vh-4rem)] outline-none"
    >
      {children}
    </m.main>
  );
}
