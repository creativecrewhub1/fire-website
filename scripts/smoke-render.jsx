/**
 * Smoke test: server-renders every page and asserts the markup is real.
 * Catches the failure modes a production build does not: a motion component
 * resolving to undefined, a page throwing on render, or placeholder data
 * failing to reach the output.
 *
 * Run with: npm run smoke
 */
import assert from 'node:assert';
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
console.log('smoke: PASS');
