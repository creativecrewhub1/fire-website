# Fire Safety & Security Website Template

A ready-to-launch marketing site for a fire protection, CCTV and access control
business. React 19 + Vite + Tailwind CSS 4, four pages (Home, Services, About,
Contact), a WhatsApp enquiry form, page transitions and reduced-motion support.

## Quick start

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run lint     # oxlint
npm run smoke    # server-renders every page and asserts it isn't broken
```

## 1. Rebrand it — one file

Everything about your business lives in
[`src/data/businessData.js`](src/data/businessData.js). Edit `BUSINESS_INFO` and
the whole site updates — navbar, footer, page titles, every call-to-action:

| Field | What it is |
|---|---|
| `name` | Your business name (navbar, footer, browser tab) |
| `tagline` | Short descriptive line |
| `owner` | Named on the About and Contact pages |
| `city` | Used throughout the copy ("Your City's Trusted Fire & Security Partner") |
| `phones` | Array — add one or several; each becomes a click-to-call link |
| `whatsapp` | Number shown next to the WhatsApp button |
| `whatsappLink` | Prefilled WhatsApp link. Use `https://wa.me/<digits only>?text=<url-encoded message>` |
| `email` | Click-to-email link |
| `address` | `line1`/`line2`/`line3` for the stacked footer address, `full` for the one-line version |

## 2. Add your photos

Drop two images per service into `public/images/services/`. The filenames are
listed in [`public/images/README.md`](public/images/README.md).

Images you don't supply are hidden automatically — no broken-image icons and no
empty gaps — so you can launch with none and add them later.

## 3. Edit the services

The `SERVICES` array in the same data file. Each entry controls one card on the
Home page and one panel on the Services page:

- `title`, `shortTitle`, `category` — headings and the filter pills
- `summary`, `details` — the two blocks of body copy
- `idealFor` — who the service suits
- `compliance` — the standards badge. The defaults cite Indian standards
  (IS / NBC / ISI); change these to whatever applies where you operate
- `features` — the bulleted list
- `icon` — a Lucide icon name; available names are mapped in
  [`src/components/ServiceIcon.jsx`](src/components/ServiceIcon.jsx)

Add or remove services freely — every page derives its content from this array.
Each `id` must be unique, and image filenames follow it (`<id>-1.jpg`).

## 4. Set your domain

Three files carry a `https://www.example.com` placeholder. Replace it with your
own domain or search engines and link previews will point at the wrong site:

- [`index.html`](index.html) — `canonical`, `og:url`, `og:image`, `twitter:image`
- [`public/robots.txt`](public/robots.txt) — the `Sitemap:` line
- [`public/sitemap.xml`](public/sitemap.xml) — all four `<loc>` entries

While you're in `index.html`, set `og:title`, `og:description` and
`og:site_name` to your own business name. These are plain HTML, so they can't
read `businessData.js`.

**Add `public/og-image.jpg`** at 1200x630. This is the picture that appears when
someone shares your site on WhatsApp, Facebook or LinkedIn. Without it the
preview still shows your title and description, but no image — on WhatsApp,
where most enquiries start, that is a noticeably weaker link.

## 5. Deploy

Configured for Cloudflare Workers static assets via
[`wrangler.jsonc`](wrangler.jsonc). Change `"name": "fire-website"` to your own
worker name, then:

```bash
npm run build
npx wrangler deploy
```

The build output in `dist/` is plain static files, so any static host
(Netlify, Vercel, GitHub Pages, S3, nginx) works just as well. Routing uses
`not_found_handling: single-page-application` — on other hosts, configure the
equivalent SPA fallback to `index.html`.

## Notes

- The contact form has no backend. Submitting it opens WhatsApp with the
  enquiry prefilled. To collect submissions by email instead, point the form at
  a service like Formspree or Web3Forms in
  [`src/pages/Contact.jsx`](src/pages/Contact.jsx).
- The brand colour is the orange→red gradient used throughout the Tailwind
  classes. Search for `orange-500` and `red-600` to change it.
- The favicon is a generic flame at [`public/favicon.svg`](public/favicon.svg).
