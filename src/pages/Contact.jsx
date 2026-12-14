import { useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  User,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { BUSINESS_INFO, SERVICES } from '../data/businessData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const confirmationRef = useRef(null);
  const inquiryText = `Hello ${BUSINESS_INFO.name},\nName: ${formData.name.trim()}\nPhone: ${formData.phone.trim()}\nService: ${formData.service}\nProject details: ${formData.message.trim() || 'Please contact me to discuss.'}`;
  const inquiryLink = `https://wa.me/${BUSINESS_INFO.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(inquiryText)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      e.currentTarget.elements.name.setCustomValidity('Please enter your name.');
      e.currentTarget.reportValidity();
      return;
    }
    if (!/^\+?\d[\d ()-]*$/.test(formData.phone.trim()) || !/^\d{10,15}$/.test(formData.phone.replace(/\D/g, ''))) {
      e.currentTarget.elements.phone.setCustomValidity('Please enter a valid phone number with 10 to 15 digits.');
      e.currentTarget.reportValidity();
      return;
    }
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <section className="bg-grid-pattern border-b border-slate-200 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-wider text-orange-600 uppercase">
              Get In Touch
            </p>
            <h1 className="font-display mt-2 text-4xl font-extrabold text-slate-900 sm:text-5xl">
              Request a Site Visit or Free Quote
            </h1>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Reach out directly to <strong className="text-slate-900">{BUSINESS_INFO.owner}</strong> for fire safety installations, CCTV, biometric systems, or annual maintenance contracts.
            </p>
          </m.div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Info Cards */}
          <m.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-600">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Contact Person</p>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {BUSINESS_INFO.owner}
                  </h2>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm space-y-5">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Phone Numbers</p>
                  <div className="mt-1 flex flex-col gap-1">
                    {BUSINESS_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="text-base font-semibold text-slate-900 transition-colors hover:text-orange-600"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">WhatsApp</p>
                  <a
                    href={BUSINESS_INFO.whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-base font-semibold text-emerald-700 transition-colors hover:text-emerald-600"
                  >
                    {BUSINESS_INFO.whatsapp} (Chat Now)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Email</p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="mt-1 inline-block text-base font-semibold text-slate-900 transition-colors hover:text-orange-600"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-orange-600" />
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Office Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {BUSINESS_INFO.address.line1}
                    <br />
                    {BUSINESS_INFO.address.line2}
                    <br />
                    {BUSINESS_INFO.address.line3}
                  </p>
                </div>
              </div>
            </div>
          </m.div>

          {/* Inquiry Form */}
          <m.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-7 sm:p-9">
              <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <m.div
                  key="confirmation"
                  onAnimationComplete={() => confirmationRef.current?.focus({ preventScroll: true })}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  aria-live="polite"
                  className="py-12 text-center"
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 ref={confirmationRef} tabIndex={-1} className="font-display text-2xl font-bold text-white outline-none">
                    Your inquiry is ready
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
                    {formData.name}, your details for <strong>{formData.service}</strong> are ready. Open WhatsApp and press Send to deliver your inquiry to {BUSINESS_INFO.owner}.
                  </p>
                  <a href={inquiryLink} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"><MessageCircle className="h-4 w-4" />Open WhatsApp to Send</a>
                  <p className="mt-3 text-xs text-slate-400">Your inquiry has not been sent yet.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        service: SERVICES[0].title,
                        message: '',
                      });
                    }}
                    className="mt-6 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Send Another Inquiry
                  </button>
                </m.div>
              ) : (
                <m.form key="inquiry" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-2xl font-bold text-white">
                    Send an Inquiry
                  </h2>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Your Name *
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        autoComplete="name"
                        maxLength={100}
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => { e.target.setCustomValidity(''); setFormData({ ...formData, name: e.target.value }); }}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="inquiry-phone" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Phone Number *
                      </label>
                      <input
                        id="inquiry-phone"
                        name="phone"
                        autoComplete="tel"
                        title="Enter a phone number using 10 to 20 digits, spaces, brackets, or a leading plus sign."
                        minLength={10}
                        maxLength={20}
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => { e.target.setCustomValidity(''); setFormData({ ...formData, phone: e.target.value }); }}
                        placeholder="+91 9XXXXXXXXX"
                        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-service" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Service Required
                    </label>
                    <select
                      id="inquiry-service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inquiry-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Project Details / Location
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      maxLength={2000}
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your building, requirements, or preferred time for a site visit..."
                      className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-orange-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-transform hover:scale-[1.01]"
                  >
                    <Send className="h-4 w-4" />
                    Prepare WhatsApp Inquiry
                  </button>
                  <p className="text-xs leading-relaxed text-slate-400">Review your inquiry, then send it through WhatsApp. You can also call or email us directly.</p>
                </m.form>
              )}
              </AnimatePresence>
            </div>
          </m.div>
        </div>
      </section>
    </PageTransition>
  );
}
