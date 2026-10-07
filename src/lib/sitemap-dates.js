// Per-file last-commit dates for sitemap <lastmod> values.
//
// Trust rules, in order:
//  1. If the git history is shallow (Cloudflare Pages builds from a shallow
//     clone holding a single commit), per-file dates are unknowable: every
//     file would map to the one checkout commit, stamping the whole site with
//     a single invented date. Return no dates at all.
//  2. If git is missing or any git call fails, return no dates.
//  3. Otherwise parse `git log --name-only` newest-first; the first date seen
//     for a file wins.
//
// There is deliberately no build-time or filesystem-mtime fallback: when the
// real modification date of a page is unknowable the honest answer is to omit
// <lastmod> rather than invent one.

import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

export const LEGAL_PATHS = ['/about/', '/privacy/', '/terms/', '/contact/',
  '/cookie-policy/', '/disclaimer/', '/editorial-policy/'];

// Parse `git log --pretty=format:%aI --name-only` output (newest-first) into a
// Map of file path -> latest author date. First occurrence of a file wins.
export function parseGitNameOnlyLog(out) {
  const m = new Map();
  let date = '';
  for (const line of String(out).split('\n')) {
    if (/^\d{4}-\d{2}-\d{2}T/.test(line)) { date = line.trim(); continue; }
    const f = line.trim().replace(/\\/g, '/');
    if (f && date && !m.has(f)) m.set(f, date);
  }
  return m;
}

function defaultRunGit(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
}

// Collect trustworthy last-commit dates. `runGit` is injectable for tests.
// Returns an empty Map whenever real per-file history is unavailable.
export function collectCommittedDates(runGit = defaultRunGit) {
  try {
    if (String(runGit(['rev-parse', '--is-shallow-repository'])).trim() === 'true') return new Map();
    const out = runGit(['log', '-n', '500', '--pretty=format:%aI', '--name-only']);
    return parseGitNameOnlyLog(out);
  } catch {
    return new Map();
  }
}

// Which source files back a given page path. Listed newest-relevance-first:
// the page's own article/template first, shared engine and layout last.
export function sourcesForPath(path) {
  if (path === '/') return ['src/pages/index.astro'];
  if (path.startsWith('/category/')) return ['src/lib/hubs.js', 'src/pages/category/[cat].astro'];
  if (LEGAL_PATHS.includes(path)) return ['src/lib/legal.js', 'src/pages/[id].astro'];
  return [`src/content${path.slice(0, -1)}.js`, 'src/lib/calcs.js', 'src/pages/[id].astro'];
}

// lastmod for a page, or undefined when none of its source files has a known
// date. Unknown dates stay unknown: there is no fallback.
export function lastmodForPath(path, committed) {
  for (const f of sourcesForPath(path)) {
    const d = committed.get(f);
    if (d) return d;
  }
  return undefined;
}
