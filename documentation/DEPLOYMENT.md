# Deployment

FireGuard Pro builds to plain static files. There is no server, no database
and no runtime cost — any static host will serve it.

## Before you deploy: set your domain

Three files ship with `https://www.example.com` as a placeholder. **Replace it
with your real domain** or search engines and link previews will point at the
wrong site.

| File | What to change |
|---|---|
| `index.html` | `canonical`, `og:url`, `og:image`, `twitter:image` |
| `public/robots.txt` | the `Sitemap:` line |
| `public/sitemap.xml` | all four `<loc>` entries |

While you're in `index.html`, set `og:title`, `og:description` and
`og:site_name` to your own business name. These are plain HTML and cannot read
`businessData.js`.

**Add `public/og-image.jpg` at 1200×630.** This is the picture shown when
someone shares your site on WhatsApp, Facebook or LinkedIn. Without it the
preview still shows your title and description, but no image — and on WhatsApp,
where most enquiries begin, that is a noticeably weaker link.

## Build

```bash
npm run build
```

Everything you upload is now in the `dist` folder.

## The one setting every host needs

This is a single-page application: the browser handles `/services`, `/about`
and `/contact` in JavaScript, and those paths do not exist as files on disk. If
your host doesn't know that, a visitor who loads `yoursite.com/services`
directly — or refreshes the page — gets a 404.

The fix is the same everywhere: **serve `index.html` for any path that isn't a
real file.** Each host below shows how.

---

## Cloudflare Workers (pre-configured)

`wrangler.jsonc` is already set up, including the SPA fallback.

```bash
npm install -g wrangler
wrangler login
npm run build
wrangler deploy
```

Change `"name": "fireguard-pro"` in `wrangler.jsonc` first if you want a
different subdomain. To attach your own domain, add a route in the Cloudflare
dashboard under Workers & Pages → your worker → Settings → Domains & Routes.

## Netlify

Drag the `dist` folder onto <https://app.netlify.com/drop>, or connect your Git
repository with:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Add a file `public/_redirects` containing:

```
/*  /index.html  200
```

## Vercel

```bash
npm install -g vercel
vercel
```

Accept the detected Vite settings. Vercel handles the SPA fallback
automatically for Vite projects.

## GitHub Pages

Works, with one wrinkle: if your site lives at
`username.github.io/repo-name/`, set the base path in `vite.config.js`:

```js
export default defineConfig({
  base: '/repo-name/',
  plugins: [react(), tailwindcss()],
});
```

Then push the `dist` folder to a `gh-pages` branch. GitHub Pages has no SPA
fallback, so also copy `dist/index.html` to `dist/404.html` before publishing —
that makes deep links work.

## Traditional hosting (cPanel, FTP, shared hosting)

Upload the **contents** of `dist` into `public_html` (not the folder itself).

For Apache, add a `.htaccess` file beside them:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## nginx

```nginx
server {
  listen 80;
  server_name yourdomain.com;
  root /var/www/fireguard/dist;

  location / {
    try_files $uri $uri/ /index.html;
  }

  location /assets/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }
}
```

The `/assets/` rule is safe because Vite fingerprints those filenames — a new
build produces new names, so long caching never serves stale code.

---

## After deploying: check these

1. Visit `/services` **directly** in the address bar, then refresh. If you get
   a 404, the SPA fallback above isn't configured.
2. Share the URL in a WhatsApp message to yourself. You should see a preview
   card, not a bare link.
3. Load the site on a phone.
4. Click a phone number and the WhatsApp button — both should open the right app.
5. Submit the contact form and confirm WhatsApp opens with the message filled in.
6. Check `yourdomain.com/robots.txt` and `/sitemap.xml` load and show your real
   domain.

## Submitting to search engines

Once live, register the site with
[Google Search Console](https://search.google.com/search-console) and
[Bing Webmaster Tools](https://www.bing.com/webmasters), then submit
`https://yourdomain.com/sitemap.xml` in each.

Also create a Google Business Profile. For a local trade business, that listing
usually brings in more enquiries than the website's own search ranking.

## HTTPS

Use it. Netlify, Vercel, Cloudflare and GitHub Pages all provision certificates
automatically. On traditional hosting, enable Let's Encrypt in your control
panel. Browsers flag sites without HTTPS, and a security-trade business cannot
afford a "Not secure" label in the address bar.
