// Runs smoke-render.jsx through Vite's SSR loader, so the JSX is transformed by
// the bundler the project already uses. No extra tooling, no test framework.
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, logLevel: 'warn' });
try {
  await server.ssrLoadModule('/scripts/smoke-render.jsx');
} finally {
  await server.close();
}
