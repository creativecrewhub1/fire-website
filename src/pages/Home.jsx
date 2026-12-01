import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  ArrowRight,
  Phone,
  MessageCircle,
  CheckCircle2,
  Clock,
  Award,
  Building2,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ServiceIcon from '../components/ServiceIcon';
import { BUSINESS_INFO, SERVICES } from '../data/businessData';

const STATS = [
  { label: 'Core Services', value: '6+', icon: ShieldCheck },
  { label: 'Response Support', value: '24/7', icon: Clock },
  { label: 'ISI & NBC Compliant', value: '100%', icon: Award },
  { label: 'Bengaluru Coverage', value: 'All Zones', icon: Building2 },
];

export default function Home() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="bg-grid-pattern relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-orange-400/20 via-red-400/15 to-transparent blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-orange-700 uppercase">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
                Bengaluru&apos;s Trusted Fire &amp; Security Partner
              </div>

              <h1 className="font-display text-4xl leading-[1.1] font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Protecting Lives &amp; Property with{' '}
                <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-red-600 bg-clip-text text-transparent">
                  Precision Fire Safety
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                From Fire Alarm, Sprinkler &amp; Hydrant installations to Fire Extinguishers, CCTV surveillance, Biometric access control, and Annual Maintenance (AMC) —{' '}
                <strong className="text-slate-900">{BUSINESS_INFO.name}</strong> delivers end-to-end protection led by{' '}
                <strong className="text-slate-900">{BUSINESS_INFO.owner}</strong>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.02] hover:shadow-orange-500/40"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:bg-slate-100"
                >
                  Request Free Quote
                </Link>

                <a
                  href={BUSINESS_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-700 transition-all hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Right Interactive Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-xl shadow-slate-200/60 backdrop-blur-xl sm:p-8">
                <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-orange-600 uppercase">
                      Quick Contact
                    </p>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      {BUSINESS_INFO.owner}
                    </h2>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-500/30">
                    Available
                  </span>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                    <p className="text-xs text-slate-500">Direct Phone Numbers</p>
                    <div className="mt-1.5 flex flex-col gap-1 font-semibold text-slate-900">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-2 transition-colors hover:text-orange-600"
                        >
                          <Phone className="h-4 w-4 text-orange-500" />
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                    <p className="text-xs text-slate-500">Office Location</p>
                    <p className="mt-1 text-slate-700">{BUSINESS_INFO.address.full}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-1 text-xs text-slate-500">
                    <CheckCircle2 className="h-4 w-4 text-orange-500" />
                    <span>Commercial • Industrial • Residential • IT Parks</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-slate-200 bg-white/70">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-600 ring-1 ring-orange-500/20">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-600">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-orange-600 uppercase">
                What We Do
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                Complete Fire &amp; Security Solutions
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 transition-colors hover:text-orange-500"
            >
              View all 6 services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.07, duration: 0.45 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm transition-all hover:border-orange-500/40 hover:shadow-xl hover:shadow-orange-500/5"
              >
                <div>
                  <div className="mb-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 empty:hidden">
                    <img
                      src={service.image}
                      alt={service.shortTitle}
                      onError={(e) => {
                        e.currentTarget.parentElement.style.display = 'none';
                      }}
                      className="h-44 w-full object-cover contrast-[1.06] saturate-[1.12] brightness-[1.03] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/15 to-red-600/15 text-orange-600 ring-1 ring-orange-500/30 transition-transform duration-300 group-hover:scale-110">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-700">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>

                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 transition-colors group-hover:text-orange-500"
                >
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
