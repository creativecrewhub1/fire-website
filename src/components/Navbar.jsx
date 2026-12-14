import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { m, AnimatePresence } from 'framer-motion';
import { Flame, Phone, Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/25 transition-transform duration-300 group-hover:scale-105">
            <Flame className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="font-display block text-lg font-bold tracking-tight text-slate-900">
              {BUSINESS_INFO.name}
            </span>
            <span className="block text-[11px] font-semibold tracking-wider text-orange-600 uppercase">
              {BUSINESS_INFO.city}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main" className="relative z-0 hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-100/90 p-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-orange-500 to-red-600 shadow-md shadow-orange-500/30"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${BUSINESS_INFO.phones[0].replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-600"
          >
            <Phone className="h-4 w-4 text-orange-400" />
            <span>{BUSINESS_INFO.phones[0]}</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-slate-100 p-2 text-slate-700 md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            id="mobile-nav"
            className="overflow-hidden border-t border-slate-200 bg-white/95 md:hidden"
          >
            <nav aria-label="Mobile" className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <a
                href={`tel:${BUSINESS_INFO.phones[0].replace(/\s+/g, '')}`}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-orange-400" />
                <span>Call {BUSINESS_INFO.phones[0]}</span>
              </a>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
