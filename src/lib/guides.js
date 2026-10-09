import pmi from '../content-guides/pmi-guide.js';
import cgt from '../content-guides/capital-gains-tax-guide.js';
import snow from '../content-guides/snowball-vs-avalanche-guide.js';

// Long-form explainer articles that sit alongside the calculators. Each entry
// is a content file from src/content-guides/*.js; add a new import above to
// publish a new guide. Rendered by src/pages/guides/[slug].astro.
export const GUIDES = [
  { id: 'pmi-guide', ...pmi },
  { id: 'capital-gains-tax-guide', ...cgt },
  { id: 'snowball-vs-avalanche-guide', ...snow },
];
