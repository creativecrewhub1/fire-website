import { Link } from 'react-router-dom';
import { Flame, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/businessData';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-100/90 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600">
                <Flame className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="text-xs font-medium text-orange-600">Managed by {BUSINESS_INFO.owner}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Trusted fire protection, CCTV surveillance, biometric access control, and annual maintenance specialists serving {BUSINESS_INFO.city}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display mb-4 text-sm font-semibold tracking-wider text-slate-900 uppercase">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-orange-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-orange-400">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-orange-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-orange-400">
                  Contact &amp; Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display mb-4 text-sm font-semibold tracking-wider text-slate-900 uppercase">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to="/services" className="transition-colors hover:text-orange-600">
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display mb-4 text-sm font-semibold tracking-wider text-slate-900 uppercase">
              Contact Details
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
                <span className="text-slate-600">{BUSINESS_INFO.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-orange-400" />
                <div className="flex flex-col">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="transition-colors hover:text-orange-600"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={BUSINESS_INFO.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-emerald-300"
                >
                  WhatsApp: {BUSINESS_INFO.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-orange-400" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="transition-colors hover:text-orange-600"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {YEAR} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>{BUSINESS_INFO.address.line3}</p>
        </div>
      </div>
    </footer>
  );
}
