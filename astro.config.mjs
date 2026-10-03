import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));

// Latest commit date per source file, gathered in a single git call.
// A plain filesystem mtime would be wrong: on a fresh clone or in CI every
// file gets the checkout time, so every URL would claim to be brand new on
// every deploy and Google would have no signal worth recrawling on.
const committed = (() => {
  const m = new Map();
  try {
    const out = execFileSync('git', ['log', '-n', '500', '--pretty=format:%aI', '--name-only'],
      { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    let date = '';
    for (const line of out.split('\n')) {
      if (/^\d{4}-\d{2}-\d{2}T/.test(line)) { date = line.trim(); continue; }
      const f = line.trim().replace(/\\/g, '/');
      if (f && date && !m.has(f)) m.set(f, date);   // git log is newest-first
    }
  } catch { /* no git available: fall through to mtime */ }
  return m;
})();

const LEGAL = ['/about/', '/privacy/', '/terms/', '/contact/',
  '/cookie-policy/', '/disclaimer/', '/editorial-policy/'];

// Which source files back a given page. Listed newest-relevance-first.
const sources = path =>
  path === '/' ? ['src/pages/index.astro']
  : path.startsWith('/category/') ? ['src/lib/hubs.js', 'src/pages/category/[cat].astro']
  : LEGAL.includes(path) ? ['src/lib/legal.js', 'src/pages/[id].astro']
  : [`src/content${path.slice(0, -1)}.js`, 'src/lib/calcs.js', 'src/pages/[id].astro'];

const lastmod = path => {
  const files = sources(path);
  for (const f of files) { const d = committed.get(f); if (d) return d; }
  for (const f of files) {
    try { return statSync(ROOT + f).mtime.toISOString(); } catch { /* try next */ }
  }
  return undefined;
};

export default defineConfig({
  site: 'https://calcuatany.com',
  trailingSlash: 'always',
  integrations: [sitemap({
    serialize: item => {
      const path = new URL(item.url).pathname;
      const d = lastmod(path);
      return d ? { ...item, lastmod: d } : item;
    },
  })],
  build: { inlineStylesheets: 'always' },
});