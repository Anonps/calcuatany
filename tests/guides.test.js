import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { GUIDES } from '../src/lib/guides.js';

test('guide slugs are unique and URL-safe', () => {
  assert.equal(new Set(GUIDES.map(g => g.id)).size, GUIDES.length);
  for (const g of GUIDES) assert.match(g.id, /^[a-z0-9-]+$/, `${g.id} is URL-safe`);
});

test('guide intros, FAQs, titles, descriptions and CTA text carry no raw HTML', () => {
  for (const g of GUIDES) {
    const plain = [
      g.title, g.desc, ...(g.intro ?? []), g.cta?.text ?? '',
      ...(g.faqs ?? []).flatMap(f => [f.q, f.a]),
    ];
    for (const s of plain) {
      assert.ok(!/<[a-z][^>]*>/i.test(s), `${g.id}: raw HTML in a plain-text field: ${s.slice(0, 80)}`);
    }
  }
});

test('every guide source is a direct HTTPS link with a path', () => {
  for (const g of GUIDES) {
    assert.ok(g.sources.length > 0, `${g.id} lists sources`);
    for (const s of g.sources) {
      assert.match(s.url, /^https:\/\/[^/]+\/.+/, `${g.id}: not a direct HTTPS link: ${s.url}`);
    }
  }
});

test('FAQ questions are non-empty and unique per guide', () => {
  for (const g of GUIDES) {
    const qs = g.faqs.map(f => f.q);
    assert.equal(new Set(qs).size, qs.length, `${g.id} has duplicate FAQ questions`);
    for (const f of g.faqs) {
      assert.ok(f.q.length > 0 && f.a.length > 0, `${g.id} has an incomplete FAQ`);
    }
  }
});

// The remaining checks read the built output and run after `npm run build`.
// When dist/ is absent (fresh clone, no build yet) they are skipped.
const built = existsSync(new URL('../dist/sitemap-0.xml', import.meta.url));

test('all three guides are listed in the generated sitemap', { skip: !built }, () => {
  const xml = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
  for (const g of GUIDES) {
    assert.ok(xml.includes(`https://calcuatany.com/guides/${g.id}/`), `${g.id} is in the sitemap`);
  }
});

test('FAQ schema in each built guide matches the visible FAQ content', { skip: !built }, () => {
  for (const g of GUIDES) {
    const html = readFileSync(new URL(`../dist/guides/${g.id}/index.html`, import.meta.url), 'utf8');
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => m[1]);
    const faqBlock = blocks.find(b => b.includes('"@type":"FAQPage"'));
    assert.ok(faqBlock, `${g.id} page carries FAQPage JSON-LD`);
    const schema = JSON.parse(faqBlock);
    const schemaQs = schema.mainEntity.map(e => e.name);
    const visibleQs = [...html.matchAll(/<details><summary>([^<]+)<\/summary>/g)].map(m => m[1]);
    assert.deepEqual(schemaQs, visibleQs, `${g.id} FAQ schema matches the visible FAQs`);
  }
});
