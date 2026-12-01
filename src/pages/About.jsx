import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Target,
  Users,
  CheckCircle2,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { BUSINESS_INFO } from '../data/businessData';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Inspection & Risk Audit',
    desc: 'We visit your premises in Bengaluru to evaluate fire hazards, blind spots, and access control requirements.',
  },
  {
    step: '02',
    title: 'Custom System Design',
    desc: 'Our team designs a compliant layout for alarms, sprinklers, hydrants, extinguishers, CCTV, or biometrics.',
  },
  {
    step: '03',
    title: 'Certified Installation',
    desc: 'Clean, timely execution using ISI-marked and industry-grade equipment tested for peak reliability.',
  },
  {
    step: '04',
    title: 'Annual Maintenance (AMC)',
    desc: 'Ongoing scheduled inspections, refilling, and rapid support to keep your systems audit-ready 365 days a year.',
  },
];

export default function About() {
  return (
    <PageTransition>
      <section className="bg-grid-pattern border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-wider text-orange-600 uppercase">
              About Us
            </p>
            <h1 className="font-display mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
              Dedicated to Fire Safety &amp; Smart Security
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Led by <strong className="text-slate-900">{BUSINESS_INFO.owner}</strong>,{' '}
              <strong className="text-slate-900">{BUSINESS_INFO.name}</strong> is a Bengaluru-based fire protection and security systems provider committed to safeguarding commercial buildings, factories, apartments, schools, and offices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Uncompromising Safety',
                desc: 'Every fire alarm, hydrant, sprinkler, and extinguisher we install adheres to strict safety standards and operational reliability.',
              },
              {
                icon: Target,
                title: 'End-to-End Execution',
                desc: 'From initial supply and installation to Annual Maintenance Contracts (AMC), we handle everything under one roof.',
              },
              {
                icon: Users,
                title: 'Client-First Support',
                desc: 'Direct communication with our leadership and technicians ensures fast response times across K.R. Puram and all of Bengaluru.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.45 }}
                  className="rounded-3xl border border-slate-200 bg-white/90 p-7 shadow-sm"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-600 ring-1 ring-orange-500/30">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900">{item.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-slate-200 bg-white/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-orange-600 uppercase">
              How We Work
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Our 4-Step Installation &amp; Care Process
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="font-display text-3xl font-extrabold text-orange-500">
                  {item.step}
                </span>
                <h3 className="font-display mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Banner */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-orange-500/30 bg-gradient-to-r from-orange-50 via-rose-50/70 to-white p-8 shadow-sm sm:flex-row sm:items-center">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-orange-600 uppercase">
                <MapPin className="h-4 w-4" />
                Headquarters
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                {BUSINESS_INFO.name} — K.R. Puram, Bengaluru
              </h3>
              <p className="text-sm text-slate-700">{BUSINESS_INFO.address.full}</p>
              <div className="flex items-center gap-2 pt-1 text-xs text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Serving all residential, commercial &amp; industrial zones in Bengaluru</span>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-transform hover:scale-[1.02]"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
