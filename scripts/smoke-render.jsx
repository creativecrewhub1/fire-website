/**
 * Smoke test: server-renders every page and asserts the markup is real.
 * Catches the failure modes a production build does not: a motion component
 * resolving to undefined, a page throwing on render, or placeholder data
 * failing to reach the output.
 *
 * Run with: npm run smoke
 */
import assert from 'node:assert';
import fs from 'node:fs';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { AnimatePresence, LazyMotion, MotionConfig } from 'framer-motion';
import Navbar from '../src/components/Navbar.jsx';
import Footer from '../src/components/Footer.jsx';
import Home from '../src/pages/Home.jsx';
import Services from '../src/pages/Services.jsx';
import About from '../src/pages/About.jsx';
import Contact from '../src/pages/Contact.jsx';
import features from '../src/motionFeatures.js';
import { BUSINESS_INFO, SERVICES } from '../src/data/businessData.js';

const render = (node) =>
  renderToString(
    <MemoryRouter>
      <LazyMotion features={features}>
        <MotionConfig>
          <AnimatePresence>{node}</AnimatePresence>
        </MotionConfig>
      </LazyMotion>
    </MemoryRouter>,
  );

// domMax must carry every feature the pages rely on. Dropping to domAnimation
// would silently break the navbar's layoutId pill.
for (const feature of ['animation', 'exit', 'inView', 'hover', 'layout']) {
  assert(features[feature], `motionFeatures is missing the "${feature}" feature`);
}

for (const [name, Page] of Object.entries({ Home, Services, About, Contact })) {
  const html = render(
    <>
      <Navbar />
      <Page />
      <Footer />
    </>,
  );
  assert(html.length > 5000, `${name}: render is suspiciously short (${html.length} chars)`);
  assert(html.includes(BUSINESS_INFO.name), `${name}: business name missing from output`);
  assert(html.includes(BUSINESS_INFO.city), `${name}: city missing from output`);
  assert(!/undefined|\[object Object\]/.test(html), `${name}: rendered a broken value`);
  console.log(`  ${name.padEnd(9)} ${html.length} chars`);
}

// Every service must resolve an icon and an image path, or cards render empty.
for (const service of SERVICES) {
  assert(service.icon, `${service.id}: no icon`);
  assert(service.image?.startsWith('/images/services/'), `${service.id}: bad image path`);
  assert(service.images?.length === 2, `${service.id}: expected 2 images`);
}

console.log(`  ${SERVICES.length} services, icons and image paths OK`);
// Navigation integrity: every menu link must resolve to a declared route, and
// every route must have a document title. A menu entry pointing at a path with
// no route would silently fall through to the 404 page.
const appSrc = fs.readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const navSrc = fs.readFileSync(new URL('../src/components/Navbar.jsx', import.meta.url), 'utf8');
const titleSrc = fs.readFileSync(new URL('../src/components/PageTransition.jsx', import.meta.url), 'utf8');

const routes = [...appSrc.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1]);
const navPaths = [...navSrc.matchAll(/\{\s*path:\s*'([^']+)'/g)].map((m) => m[1]);
const titled = [...titleSrc.matchAll(/'([^']+)':\s*'[^']+'/g)].map((m) => m[1]);

assert(routes.includes('*'), 'App.jsx has no catch-all route: unknown URLs would render nothing');
for (const path of navPaths) {
  assert(routes.includes(path), `navbar links to "${path}" but App.jsx declares no such route`);
  assert(titled.includes(path), `"${path}" has no entry in the PageTransition title map`);
}
console.log(`  ${navPaths.length} menu links -> ${routes.length} routes, all resolved`);

// Responsive: the viewport meta tag is what makes every breakpoint work.
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert(/name="viewport"[^>]*width=device-width/.test(html), 'index.html is missing the viewport meta tag');
for (const [name, Page] of Object.entries({ Home, Services, About, Contact })) {
  const markup = render(<Page />);
  assert(/\b(sm|md|lg):/.test(markup), `${name}: no responsive breakpoint classes in output`);
}
console.log('  viewport meta + responsive classes present on every page');

console.log('smoke: PASS');
