import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const slug = 'snowball-vs-avalanche-guide';
const legacyPath = `/${slug}`;
const destination = `/guides/${slug}/`;
const redirects = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8')
  .split(/\r?\n/)
  .filter(Boolean)
  .map(line => line.trim().split(/\s+/));

function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? sourceFiles(path) : /\.(?:js|jsx|ts|tsx|astro|html|md|mdx)$/.test(entry.name) ? [path] : [];
  });
}

test('both legacy guide paths permanently redirect to the canonical guide URL', () => {
  for (const source of [legacyPath, `${legacyPath}/`]) {
    const rule = redirects.find(([from]) => from === source);
    assert.ok(rule, `redirect exists for ${source}`);
    assert.equal(rule[1], destination, `${source} points to the canonical guide URL`);
    assert.equal(rule[2], '301', `${source} uses a permanent redirect`);
  }
});

test('project source contains no internal link to either legacy path', () => {
  const oldLink = new RegExp(`(?:^|[\\"'(])${legacyPath.replaceAll('-', '\\\\-')}(?:/|[\\"')?#]|$)`, 'm');
  const matches = sourceFiles(new URL('../src', import.meta.url).pathname)
    .filter(path => oldLink.test(readFileSync(path, 'utf8')));
  assert.deepEqual(matches, [], 'all internal links use the /guides/ route');
});

test('canonical snowball guide remains in the generated sitemap', {
  skip: !existsSync(new URL('../dist/sitemap-0.xml', import.meta.url)),
}, () => {
  const xml = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
  assert.ok(xml.includes(`https://calcuatany.com${destination}`), 'canonical guide URL is listed');
});
