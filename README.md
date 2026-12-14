# FireGuard Pro

A complete, ready-to-launch website for fire protection, CCTV and access
control businesses. Four pages, a WhatsApp enquiry flow, and every business
detail editable in a single file.

**Version 1.0.0** · React 19 · Vite · Tailwind CSS 4

> This repository is the product source. The distributable buyers receive is
> built from it with `npm run package`.

---

## Get running

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>.

To make it yours, open [`src/data/businessData.js`](src/data/businessData.js)
and edit the block at the top. That one file drives the navbar, footer, every
page and the browser tab.

---

## Documentation

| Guide | Covers |
|---|---|
| [INSTALLATION.md](documentation/INSTALLATION.md) | Requirements, setup, every command, troubleshooting |
| [CUSTOMIZATION.md](documentation/CUSTOMIZATION.md) | Business details, services, photos, colours, fonts |
| [DEPLOYMENT.md](documentation/DEPLOYMENT.md) | Going live on seven hosts, plus a launch checklist |

Also at the root: [LICENSE.txt](LICENSE.txt) (licence terms),
[CHANGELOG.md](CHANGELOG.md) (version history) and
[THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) (open-source components).

## Repository layout

```
src/
  data/businessData.js     Every business detail and service — start here
  pages/                   Home, Services, About, Contact
  components/              Navbar, Footer, PageTransition, ServiceIcon
  motionFeatures.js        Animation features, loaded on demand
public/
  images/services/         Drop your photos here
  robots.txt, sitemap.xml  Set your domain before going live
scripts/
  smoke-render.jsx         The self-check assertions
  smoke.mjs                Runs them through Vite's SSR loader
  package.mjs              Builds the distributable ZIP
documentation/             Buyer-facing guides
```

## Pages

| Page | What it does |
|---|---|
| **Home** | Hero, trust statistics, service cards, closing call-to-action |
| **Services** | Filterable by category, with an image showcase per service |
| **About** | Mission and values, four-step process, location banner |
| **Contact** | Validated enquiry form that opens WhatsApp with the message ready to send |

A 404 page handles any unrecognised address.

## Built in

- **One-file rebranding** — business name, owner, phones, WhatsApp, email,
  address and city all live in `businessData.js`
- **Six services preconfigured** — fire alarm, sprinkler and hydrant,
  extinguishers, CCTV, annual maintenance, biometric access. Add or remove
  freely; every page follows
- **No backend required** — the contact form opens WhatsApp, so there is no
  server, database or monthly cost
- **Launch without photos** — any image you haven't supplied is hidden rather
  than showing a broken icon
- **Accessible** — skip link, keyboard focus outlines, screen-reader
  announcements, full reduced-motion support
- **Fast** — 108 kB gzipped initial load, with the animation library and inner
  pages loaded on demand
- **Search-ready** — Open Graph and Twitter previews, canonical URL,
  `robots.txt` and `sitemap.xml` included

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies — run this first |
| `npm run dev` | Development server with live reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check code style |
| `npm run smoke` | Render every page and assert nothing is broken |
| `npm run package` | Build the distributable ZIP |

`npm run smoke` renders all four pages and fails if a page throws, if business
details aren't reaching the output, if a service is missing its icon or image
paths, or if a menu link points at a route that doesn't exist. Run it after
editing `businessData.js`.

## Requirements

Node.js 20.19 or newer. Nothing else — no database, no PHP, no server runtime.

---

## Before you go live

Two things are easy to miss, both covered in
[DEPLOYMENT.md](documentation/DEPLOYMENT.md):

1. **Replace the `example.com` placeholder** in `index.html`, `robots.txt` and
   `sitemap.xml` with your real domain.
2. **Configure the SPA fallback** on your host, or direct links to `/services`
   will 404.

## A note on compliance text

The service descriptions cite Indian fire-safety standards (IS, NBC, ISI) as a
realistic worked example. **If you operate elsewhere, replace them** with the
standards that apply in your market. These are sample marketing words, not
regulatory guidance — see
[CUSTOMIZATION.md](documentation/CUSTOMIZATION.md) and clause 6 of
[LICENSE.txt](LICENSE.txt).

## Licence

One production website per licence. You may modify the code freely and deploy
the finished site commercially without attribution. You may not resell or
redistribute the template itself. Full terms in [LICENSE.txt](LICENSE.txt).
