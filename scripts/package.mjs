/**
 * Builds the distributable ZIP from this repository, so the package and the
 * source can never drift apart.
 *
 *   npm run package
 *
 * Produces FireGuard-Pro-v<version>.zip one level above the repo, laid out as
 * FireGuard-Pro/{source-code,documentation,README.md,LICENSE.txt,...}.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const staging = path.join(root, '..', '.package-staging');
const product = path.join(staging, 'FireGuard-Pro');
const source = path.join(product, 'source-code');
const zip = path.resolve(root, '..', `FireGuard-Pro-v${version}.zip`);

// Only ship what git tracks: no node_modules, no dist, no local scratch files.
const tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' })
  .split('\n')
  .filter(Boolean);

// These live at the package root, beside source-code/, not inside it.
const ROOT_DOCS = ['README.md', 'LICENSE.txt', 'CHANGELOG.md', 'THIRD-PARTY-NOTICES.txt'];
const isDoc = (f) => ROOT_DOCS.includes(f) || f.startsWith('documentation/');

fs.rmSync(staging, { recursive: true, force: true });
for (const file of tracked) {
  const dest = path.join(isDoc(file) ? product : source, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(root, file), dest);
}

// The worker name differs: the repo deploys the live site, the package ships
// under the product name so a buyer's first deploy is correctly labelled.
// The README is written for this repo, where the source sits at the root. In
// the package the source moves into source-code/, so adjust the paths a buyer
// will actually follow. Newlines are normalised first: the checkout may be
// CRLF on Windows or LF elsewhere.
const readme = path.join(product, 'README.md');
let doc = fs.readFileSync(readme, 'utf8').replace(/\r\n/g, '\n');
const swap = (from, to) => {
  if (!doc.includes(from)) throw new Error(`README transform failed on: ${from.slice(0, 48)}`);
  doc = doc.split(from).join(to);
};
swap(
  '> This repository is the product source. The distributable buyers receive is\n> built from it with \`npm run package\`.\n\n---\n\n',
  '',
);
swap('\`\`\`bash\nnpm install', '\`\`\`bash\ncd source-code\nnpm install');
swap('## Repository layout', "## What's in this package");
swap('\`\`\`\nsrc/\n', '\`\`\`\nsource-code/\n  src/\n');
swap('(src/data/businessData.js)', '(source-code/src/data/businessData.js)');
swap('| \`npm run package\` | Build the distributable ZIP |\n', '');
fs.writeFileSync(readme, doc);

const wrangler = path.join(source, 'wrangler.jsonc');
fs.writeFileSync(wrangler, fs.readFileSync(wrangler, 'utf8').replace('"fire-website"', '"fireguard-pro"'));

fs.rmSync(zip, { force: true });
execFileSync('powershell', [
  '-NoProfile', '-Command',
  `Compress-Archive -Path '${product}' -DestinationPath '${zip}' -CompressionLevel Optimal`,
], { stdio: 'inherit' });
fs.rmSync(staging, { recursive: true, force: true });

const kb = (fs.statSync(zip).size / 1024).toFixed(1);
console.log(`\npackaged ${tracked.length} files -> ${zip} (${kb} KB)`);
