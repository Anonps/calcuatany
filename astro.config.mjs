import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://calcuatany.com', trailingSlash: 'always', integrations: [sitemap()], build: { inlineStylesheets: 'always' } });

