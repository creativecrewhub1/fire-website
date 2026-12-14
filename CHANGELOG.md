# Changelog

All notable changes to FireGuard Pro are recorded here.

This project follows [Semantic Versioning](https://semver.org): MAJOR.MINOR.PATCH.

---

## [1.0.0] — 2026-12-14

First public release.

### Pages

- **Home** — hero with call-to-action, statistics row, service cards, closing CTA
- **Services** — filterable by category, with a sticky image showcase on desktop and inline images on mobile
- **About** — mission and values, four-step process, location banner
- **Contact** — validated enquiry form that opens WhatsApp with the message prefilled, plus direct call and email links
- **404** — handled in-app for any unrecognised path

### Features

- Single-file rebranding: all business details and services live in `src/data/businessData.js`
- Six preconfigured services: fire alarm, sprinkler and hydrant, extinguishers, CCTV, annual maintenance, biometric access
- Click-to-call and click-to-email links throughout
- WhatsApp enquiry flow requiring no backend, database or hosting cost
- Graceful image handling: any photo you have not supplied is hidden rather than showing a broken image
- Responsive from 320px upwards
- Page transitions and scroll-triggered animations

### Accessibility

- Skip-to-content link
- Named navigation landmarks with `aria-current` on the active link
- Mobile menu toggle with `aria-expanded` and `aria-controls`
- Form confirmation announced via `role="status"`
- Visible focus outlines on all interactive elements
- Full `prefers-reduced-motion` support

### Performance

- Initial JavaScript 335 kB (108 kB gzipped)
- Animation library loaded on demand after first paint
- Services, About and Contact code-split and loaded on navigation
- Production build completes in under a second

### SEO

- Open Graph and Twitter Card tags for link previews
- Canonical URL
- `robots.txt` and `sitemap.xml`
- Per-page document titles

### Included

- Installation, customization and deployment guides
- Commercial licence
- Third-party notices
- `npm run smoke` self-check that renders every page and asserts nothing is broken

---

## Release notes

Planned for future releases:

- Optional email-backed contact form
- Gallery and testimonials sections
- Additional colour presets

Suggestions are welcome through the support channel listed in LICENSE.txt.
