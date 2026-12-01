import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ServiceIcon from '../components/ServiceIcon';
import { BUSINESS_INFO, SERVICES } from '../data/businessData';

const CATEGORIES = ['All', 'Fire Safety', 'Security', 'Maintenance'];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef([]);

  const filtered =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const safeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));
  const activeService = filtered[safeIndex] || filtered[0];

  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight * 0.48;
      let closestIdx = 0;
      let minDistance = Infinity;

      cardRefs.current.slice(0, filtered.length).forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [filtered.length]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setActiveIndex(0);
  };

  return (
    <PageTransition>
      {/* Header + Filter */}
      <section className="bg-grid-pattern relative border-b border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-wider text-orange-600 uppercase">
              Services Provided
            </p>
            <h1 className="font-display mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
              Engineered Fire Safety &amp; Security Systems
            </h1>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Scroll through our services on the left to inspect each system&apos;s live showcase on the right.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="relative z-0 mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="service-filter"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-orange-500 to-red-600 shadow-md shadow-orange-500/30"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sticky Scroll Showcase */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left: Scrollable Service Details */}
            <div className="space-y-12 lg:col-span-6 lg:space-y-24">
              {filtered.map((service, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <motion.div
                    key={service.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onClick={() => {
                      setActiveIndex(idx);
                      cardRefs.current[idx]?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      });
                    }}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={`cursor-pointer rounded-3xl border p-7 transition-all duration-300 sm:p-9 lg:min-h-[calc(100vh-8rem)] lg:flex lg:flex-col lg:justify-center ${
                      isActive
                        ? 'border-orange-500/50 bg-white shadow-xl shadow-orange-500/10'
                        : 'border-slate-200 bg-white/60 opacity-60 hover:border-slate-300 hover:opacity-100'
                    }`}
                  >
                    {/* Mobile-only inline images */}
                    <div className="mb-5 grid grid-cols-2 gap-3 lg:hidden">
                      {(service.images || [service.image]).map((imgSrc, i) => (
                        <div
                          key={imgSrc}
                          className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/50 empty:hidden"
                        >
                          <img
                            src={imgSrc}
                            alt={`${service.title} ${i + 1}`}
                            onError={(e) => {
                              e.currentTarget.parentElement.style.display = 'none';
                            }}
                            className="h-36 w-full object-cover object-top contrast-[1.06] saturate-[1.12] brightness-[1.03]"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl ring-1 transition-colors ${
                            isActive
                              ? 'bg-gradient-to-br from-orange-500/25 to-red-600/25 text-orange-400 ring-orange-500/40'
                              : 'bg-white/5 text-slate-400 ring-white/10'
                          }`}
                        >
                          <ServiceIcon name={service.icon} className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                          0{idx + 1} / {service.category}
                        </span>
                      </div>
                      {isActive && (
                        <span className="hidden rounded-full bg-orange-500/15 px-3 py-1 text-[11px] font-semibold text-orange-300 ring-1 ring-orange-500/30 lg:inline-block">
                          Viewing
                        </span>
                      )}
                    </div>

                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                    {service.details && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-500">
                        {service.details}
                      </p>
                    )}

                    {(service.idealFor || service.compliance) && (
                      <div className="mt-4 grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:grid-cols-2">
                        {service.idealFor && (
                          <div>
                            <span className="block font-semibold text-orange-600">Ideal For</span>
                            <span className="text-slate-700">{service.idealFor}</span>
                          </div>
                        )}
                        {service.compliance && (
                          <div>
                            <span className="block font-semibold text-emerald-600">Standard</span>
                            <span className="text-slate-700">{service.compliance}</span>
                          </div>
                        )}
                      </div>
                    )}

                    <ul className="mt-5 grid gap-2 border-t border-slate-200 pt-4 sm:grid-cols-2">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>

            {/* Right: Sticky Live Image Showcase (Desktop) */}
            <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
              <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white/95 p-7 shadow-2xl shadow-slate-200/70 backdrop-blur-xl sm:p-9 lg:min-h-[70vh]">
                <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-orange-400/15 blur-3xl" />

                <AnimatePresence mode="wait">
                  {activeService && (
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.98 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-1 flex-col justify-between"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <span className="text-xs font-semibold tracking-wider text-orange-600 uppercase">
                            {activeService.category}
                          </span>
                          <h3 className="font-display text-xl font-bold text-slate-900">
                            {activeService.shortTitle}
                          </h3>
                        </div>
                        <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                          0{safeIndex + 1} / 0{filtered.length}
                        </span>
                      </div>

                      {/* Side-by-side 2-Image Showcase */}
                      <div className="grid flex-1 grid-cols-2 gap-4">
                        {(activeService.images || [activeService.image]).map((imgSrc, i) => (
                          <div
                            key={imgSrc}
                            className="group/img relative h-full min-h-[18rem] overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60"
                          >
                            <img
                              src={imgSrc}
                              alt={`${activeService.title} ${i + 1}`}
                              onError={(e) => {
                                e.currentTarget.parentElement.style.display = 'none';
                              }}
                              className="h-full w-full object-cover object-top contrast-[1.06] saturate-[1.12] brightness-[1.03] transition-transform duration-700 group-hover/img:scale-105"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Quick Service Dots + Actions */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-orange-500/25 transition-transform hover:scale-[1.02]"
                          >
                            Request Quote <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={`tel:${BUSINESS_INFO.phones[0].replace(/\s+/g, '')}`}
                            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-200"
                          >
                            <Phone className="h-3.5 w-3.5 text-orange-600" />
                            {BUSINESS_INFO.phones[0]}
                          </a>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {filtered.map((s, i) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => setActiveIndex(i)}
                              aria-label={`View ${s.shortTitle}`}
                              className={`h-2 rounded-full transition-all ${
                                i === safeIndex
                                  ? 'w-6 bg-orange-500'
                                  : 'w-2 bg-slate-300 hover:bg-slate-400'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
