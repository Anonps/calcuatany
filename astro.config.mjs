import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { collectCommittedDates, lastmodForPath } from './src/lib/sitemap-dates.js';

// Latest trustworthy commit date per source file. Empty when git history is
// shallow (as on Cloudflare Pages) or unavailable - pages without a known
// date simply omit <lastmod> instead of sharing one invented date.
const committed = collectCommittedDates();

export default defineConfig({
  site: 'https://calcuatany.com',
  trailingSlash: 'always',
  integrations: [sitemap({
    serialize: item => {
      const path = new URL(item.url).pathname;
      const d = lastmodForPath(path, committed);
      return d ? { ...item, lastmod: d } : item;
    },
  })],
  build: { inlineStylesheets: 'always' },
  vite: { server: { allowedHosts: true } },
});