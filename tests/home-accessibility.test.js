import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
const grid = source.match(/<div class="grid" id="grid"[^>]*>([\s\S]*?)<\/div>\s*<p id="none"/);

test('home calculator grid is present', () => {
  assert.ok(grid, '#grid block exists in index.astro');
});

test('no anchor carries role="listitem" on the home page', () => {
  assert.doesNotMatch(source, /<a\b[^>]*role="listitem"/);
  assert.doesNotMatch(source, /role="listitem"/);
});

test('#grid does not declare an ARIA list role over link cards', () => {
  assert.ok(grid);
  assert.doesNotMatch(grid[0], /role="list"/);
});

test('calculator links remain inside #grid with data-c and data-s for search and filtering', () => {
  assert.ok(grid);
  const cardTags = grid[1].match(/<a\b[^>]*class="card"[^>]*>/g) ?? [];
  assert.equal(cardTags.length, 1, 'grid renders the calculator card template');
  assert.match(cardTags[0], /href=\{`\/\$\{c\.id\}\/`\}/);
  assert.match(cardTags[0], /data-c=\{c\.c\}/);
  assert.match(cardTags[0], /data-s=\{/);
});
