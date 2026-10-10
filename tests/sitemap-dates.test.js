import test from 'node:test';
import assert from 'node:assert/strict';
import { CALCS } from '../src/lib/calcs.js';
import { hubs } from '../src/lib/hubs.js';
import { legal } from '../src/lib/legal.js';
import {
  LEGAL_PATHS,
  collectCommittedDates,
  lastmodForPath,
  parseGitNameOnlyLog,
  sourcesForPath,
} from '../src/lib/sitemap-dates.js';

const allPaths = () => [
  '/',
  ...Object.keys(hubs).map(cat => `/category/${cat}/`),
  ...LEGAL_PATHS,
  ...CALCS.map(calc => `/${calc.id}/`),
];

test('shallow clones yield no commit dates without consulting the log', () => {
  let logCalls = 0;
  const runGit = args => {
    if (args[0] === 'rev-parse') return 'true\n';
    logCalls += 1;
    // Even if the single checkout commit lists every file with one date, it
    // must never be used: that date describes the checkout, not the files.
    return '2026-10-07T16:51:48+03:00\nsrc/lib/calcs.js\nsrc/pages/index.astro\n';
  };
  const dates = collectCommittedDates(runGit);
  assert.equal(dates.size, 0);
  assert.equal(logCalls, 0);
});

test('missing or failing git yields no commit dates', () => {
  assert.equal(collectCommittedDates(() => { throw new Error('git not found'); }).size, 0);
  assert.equal(collectCommittedDates(() => '').size, 0);
});

test('full history parses newest-first so the first date per file wins', () => {
  const runGit = args => {
    if (args[0] === 'rev-parse') return 'false\n';
    return [
      '2026-10-06T10:00:00+03:00',
      'src/lib/calcs.js',
      'src/content/mortgage.js',
      '',
      '2026-10-01T09:00:00+03:00',
      'src/lib/calcs.js',
      'src/pages/index.astro',
      '',
    ].join('\n');
  };
  const dates = collectCommittedDates(runGit);
  assert.equal(dates.get('src/lib/calcs.js'), '2026-10-06T10:00:00+03:00');
  assert.equal(dates.get('src/content/mortgage.js'), '2026-10-06T10:00:00+03:00');
  assert.equal(dates.get('src/pages/index.astro'), '2026-10-01T09:00:00+03:00');
  assert.equal(parseGitNameOnlyLog('').size, 0);
});

test('no page gets a lastmod when no real git date is available', () => {
  const paths = allPaths();
  assert.ok(paths.length > 70, `expected the full site path list, got ${paths.length}`);
  const withLastmod = paths.filter(path => lastmodForPath(path, new Map()) !== undefined);
  assert.deepEqual(withLastmod, []);
});

test('unknown dates stay unknown: no uniform fallback across pages', () => {
  // A map holding one date for an unrelated file must not leak onto pages.
  const unrelated = new Map([['README.md', '2026-10-07T16:51:48+03:00']]);
  const leaked = allPaths().filter(path => lastmodForPath(path, unrelated) !== undefined);
  assert.deepEqual(leaked, []);
  // The source chain still resolves when a genuinely known file backs a page.
  const partial = new Map([['src/lib/calcs.js', '2026-10-06T10:00:00+03:00']]);
  assert.equal(lastmodForPath('/mortgage/', partial), '2026-10-06T10:00:00+03:00');
  assert.equal(lastmodForPath('/', partial), undefined);
});

test('page paths resolve to their own source files first', () => {
  assert.deepEqual(sourcesForPath('/'), ['src/pages/index.astro']);
  assert.equal(sourcesForPath('/category/math/')[0], 'src/lib/hubs.js');
  assert.equal(sourcesForPath('/privacy/')[0], 'src/lib/legal.js');
  assert.equal(sourcesForPath('/mortgage/')[0], 'src/content/mortgage.js');
  assert.deepEqual([...LEGAL_PATHS].sort(), Object.keys(legal).map(k => `/${k}/`).sort());
});
