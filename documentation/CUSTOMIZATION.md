# Customization

Everything that identifies your business lives in **one file**:
`src/data/businessData.js`. Most buyers never need to touch
anything else.

## 1. Your business details

Open `src/data/businessData.js` and edit the `BUSINESS_INFO` block at the top.

```js
export const BUSINESS_INFO = {
  name: 'Your Business Name',
  tagline: 'Complete Fire Safety, Surveillance & Access Control',
  owner: 'Owner Name',
  city: 'Your City',
  phones: ['+1 555 000 0000'],
  whatsapp: '+1 555 000 0000',
  whatsappLink: 'https://wa.me/15550000000?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.',
  email: 'hello@example.com',
  address: {
    line1: '123 Example Street,',
    line2: 'Example Area,',
    line3: 'Your City - 000 000.',
    full: '123 Example Street, Example Area, Your City - 000 000.',
  },
};
```

| Field | Where it appears |
|---|---|
| `name` | Navbar, footer, browser tab title, body copy on Home and About |
| `tagline` | Short descriptive line |
| `owner` | About and Contact pages, footer ("Managed by …") |
| `city` | Throughout the copy — hero badge, About, footer, Home stats |
| `phones` | Click-to-call links. Add as many as you like; the navbar uses the first |
| `whatsapp` | The number shown beside the WhatsApp button |
| `whatsappLink` | The prefilled WhatsApp link (see below) |
| `email` | Click-to-email link |
| `address` | `line1`/`line2`/`line3` stack in the footer; `full` is the one-line version |

### Getting the WhatsApp link right

The format is:

```
https://wa.me/<number>?text=<url-encoded message>
```

`<number>` is your full international number with **no** `+`, spaces or
dashes. A UK number `+44 7700 900123` becomes `447700900123`. An Indian number
`+91 98765 43210` becomes `919876543210`.

Keep the `whatsapp` field human-readable (`+44 7700 900123`) — that one is
only displayed. The contact form builds its own link from it automatically, so
you don't need to encode anything twice.

## 2. Your services

The `SERVICES` array sits below `BUSINESS_INFO` in the same file. Each entry
produces one card on the Home page and one panel on the Services page.

```js
{
  id: 'fire-alarm',
  title: 'Installation of Fire Alarm System',
  shortTitle: 'Fire Alarm Systems',
  category: 'Fire Safety',
  icon: 'BellRing',
  image: '/images/services/fire-alarm-1.jpg',
  images: ['/images/services/fire-alarm-1.jpg', '/images/services/fire-alarm-2.jpg'],
  summary: 'One or two sentences, shown on the card.',
  details: 'A longer paragraph, shown on the Services page.',
  idealFor: 'Apartments, IT Parks, Offices, Hospitals & Schools',
  compliance: 'IS 2189 / NBC Part IV',
  features: ['Four short bullet points', '…'],
}
```

| Field | Notes |
|---|---|
| `id` | Must be unique. Image filenames are built from it |
| `title` | Full name, used as the panel heading |
| `shortTitle` | Used on cards and in the footer list — keep it brief |
| `category` | Becomes a filter pill on the Services page. Reuse the same strings across services to group them |
| `icon` | A Lucide icon name — see below |
| `summary` / `details` | Your body copy |
| `idealFor` | Who the service suits |
| `compliance` | The standards badge |
| `features` | Exactly four reads best; more will still render |

**Adding or removing a service** — add or delete an entry in the array. Every
page derives its content from it, including the footer list and the Services
page filters. Nothing else needs changing.

### About the compliance field

The supplied text cites Indian standards (IS 2189, IS 3844, IS 15105,
IS 15683, NBC Part IV, ISI-marked, fire NOC) because they are a realistic
worked example. **If you operate outside India, replace these** with whatever
applies in your market — NFPA and UL in the United States, BS EN and BAFE in
the United Kingdom, AS in Australia. The same goes for any mention of ISI
marking or NOC renewals in the `summary`, `details` and `features` text.

### Changing an icon

`icon` takes a Lucide icon name. The names that work out of the box are mapped
in `src/components/ServiceIcon.jsx`. To use a different one, browse
<https://lucide.dev/icons>, then add it to both the `import` and the `ICON_MAP` object in that file:

```jsx
import { BellRing, Droplets, Flame, Camera, Wrench, Fingerprint, ShieldCheck } from 'lucide-react';

const ICON_MAP = {
  BellRing, Droplets, Flame, Camera, Wrench, Fingerprint, ShieldCheck,
};
```

An icon name that is not in the map falls back to the flame icon rather
than breaking the page.

## 3. Photos

Drop two images per service into `public/images/services/`, named
after each service's `id`:

```
fire-alarm-1.jpg          fire-alarm-2.jpg
sprinkler-hydrant-1.jpg   sprinkler-hydrant-2.jpg
fire-extinguisher-1.jpg   fire-extinguisher-2.jpg
cctv-1.jpg                cctv-2.jpg
amc-1.jpg                 amc-2.jpg
biometric-1.jpg           biometric-2.jpg
```

The first image appears on the Home page card; both appear on the Services
page.

**Images you don't supply are hidden automatically** — no broken-image icons.
You can launch with none and add them later. One thing to know: on a desktop
screen the Services page reserves a tall panel for the showcase, so until you
add photos that panel looks sparse. Adding even one pair fixes it.

Recommended: landscape, at least 1200×800, compressed under ~300 KB each.
Using `.png` or `.webp`? Update the paths in `businessData.js` to match.

## 4. Colours and branding

The brand colour is an orange-to-red gradient expressed in Tailwind classes.
To change it, find and replace across `src/`:

| Find | Meaning |
|---|---|
| `orange-500` | Primary |
| `red-600` | Gradient end |
| `orange-600` | Text and icon accents |
| `orange-400` | Light accents |

Pick a replacement pair from <https://tailwindcss.com/docs/colors> — for
example `blue-600` and `indigo-700` for a corporate look.

**Fonts** are loaded from Google Fonts in `index.html`: Outfit for headings,
Plus Jakarta Sans for body. Swap the `<link>` tag, then update the matching
names in `src/index.css` under `@theme`.

**The favicon** is `public/favicon.svg`, a generic orange flame. Replace it
with your own logo as an SVG of the same name.

**Page titles** are set in `src/components/PageTransition.jsx`. They already
append your business name automatically.

## 5. Navigation and pages

Menu links are defined in `src/components/Navbar.jsx` as `NAV_LINKS`, and the
routes themselves in `src/App.jsx`. To add a page: create it in `src/pages/`,
add a `<Route>` in `App.jsx`, add an entry to `NAV_LINKS`, and add its title to
the `titles` map in `PageTransition.jsx`.

## 6. The contact form

The form has **no backend**. On submit it validates the name and phone number,
then opens WhatsApp with the enquiry prefilled — the visitor presses Send. This
is deliberate: it needs no server, no database and no monthly cost.

To collect submissions by email instead, sign up with a form service such as
Formspree or Web3Forms and point the `<form>` in `src/pages/Contact.jsx` at the
endpoint they give you.

## After any change

```bash
npm run smoke
```

It renders every page and fails if something broke — a typo in `businessData.js`
that empties a field, a service missing its icon, or a page that throws.
