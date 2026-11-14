# CLAUDE.md — Repository Instructions

## Project

CalcuAtAny is an Astro static calculator website at `https://calcuatany.com`. It is an independently operated website focused on accurate calculators for finance, health, math, and everyday tasks.

Read `PROGRESS.md` and `INSTRUCTIONS.md` before starting substantive work. `INSTRUCTIONS.md` is the complete operating brief; `PROMPT.md` contains a ready-to-use continuation prompt.

## Commands

```bash
npm ci
npm audit --omit=dev
npm test
npm run build
npm test
```

Before finishing:

```bash
git diff --check
find dist -name '*.html' | wc -l
grep -o '<url>' dist/sitemap-0.xml | wc -l
```

Handoff baseline at `main` commit `a6bdee6b6f5142a942a61e910e9a6dace9f5d754`:

- 93 tests passing
- 77 HTML files
- 76 sitemap URLs
- 0 vulnerabilities from `npm audit --omit=dev`

Do not blindly update these numbers in documentation. Re-run the commands and record actual results.

## Important files

- `src/lib/calcs.js` — calculator registry, inputs, formulas, outputs, tables, and charts.
- `src/content/*.js` — page titles, descriptions, explanations, examples, assumptions, FAQs, sources, and reviewed dates.
- `src/content-guides/*.js` — long-form guides.
- `src/pages/[id].astro` — calculator-page template.
- `src/lib/related.js` — related calculators.
- `src/lib/sitemap-dates.js` — trustworthy Git-derived sitemap dates.
- `tests/financial-audit-batch.test.js` — verified worked examples/copy regressions.
- `tests/financial-accuracy.test.js` — focused financial correctness tests.
- `tests/health-accuracy.test.js` — health examples and safety limitations.
- `tests/site-structure.test.js` — broad calculator and site behavior.
- `public/_redirects` — route migrations.
- `public/ads.txt` — valid AdSense publisher entry.

## Implementation discipline

1. Read the relevant calculator implementation and content file together.
2. Independently compute expected values; do not use existing copy as the source of truth.
3. Reproduce examples through the real `CALCS` implementation.
4. Add regression tests before declaring a defect fixed.
5. Keep labels synchronized across implementation, content, and existing tests.
6. Preserve route IDs and canonical URLs unless a deliberate migration includes tested 301 redirects.
7. Use end-user wording that distinguishes estimates, arithmetic references, and official disclosures.
8. Do not add dependencies unless necessary; explain and audit any addition.
9. Keep security-only dependency changes in focused PRs when practical.
10. Do not edit generated `dist/` output or `node_modules/`.

## Finance safety and accuracy

- State compounding, contribution/payment timing, rounding, fees, and exclusions.
- Distinguish nominal rates, APY, note rate, and estimated APR.
- Never call a simplified APR result an official regulatory disclosure.
- Do not present DTI, affordability, or lending ratios as universal approval limits.
- Distinguish payment reduction, interest saving, total paid, cash flow, balance/equity, and opportunity cost.
- Tax outputs are estimates based on user-supplied assumptions, not tax advice.
- Lender, servicer, jurisdiction, and account-agreement rules may differ from mathematical models.
- For the known DTI example, `$620` is the monthly debt reduction at unchanged income; approximately `$1,441.86` is the additional gross monthly income at unchanged debt.

## Health safety and accuracy

- Health calculators are estimates and screening references, not diagnoses or prescriptions.
- Avoid personalized “healthy,” “ideal,” calorie, weight-change, pregnancy, or body-composition claims beyond what the model supports.
- Explicitly describe measurement limitations and populations for which formulas may not apply.
- Use appropriate clinical/official sources, while making clear that source citations do not turn a general calculator into medical advice.

## Content quality

- Solve a real user task; do not pad pages for word count.
- Every worked example must match current calculator output.
- Prefer specific assumptions and limitations over generic disclaimers.
- Cite direct, relevant, authoritative HTTPS sources where available.
- Keep related links useful and avoid circular or irrelevant recommendations.
- Do not claim a page was “reviewed” by a person or professional who does not exist.
- Do not set future or fabricated review dates. Use a date only when an actual review occurred and follow the repository's established date policy.

## Identity and privacy — hard constraints

- Never publish the operator's personal name.
- Never invent an editorial team, company, expert reviewer, qualification, award, registration, or endorsement.
- CalcuAtAny may be described as an “independently operated website.”
- Public authorship/publisher references should use CalcuAtAny or “site operator,” not a fabricated person.

## AdSense and SEO

- The prior AdSense outcome was “Low value content.” Address this with accuracy, differentiation, maintenance, and real usefulness.
- Do not request another review immediately after edits. Deploy, allow recrawling, and inspect Search Console/user signals first.
- Do not alter valid `ads.txt`, consent, analytics, canonical, robots, sitemap, schema, or redirect behavior without a verified need.
- Avoid mass-producing near-duplicate pages.

## Mandatory local reference archive

The operator's three archived calculator sites are at:

```text
E:\calculator sites
```

When running on the operator's Windows machine, inspect this archive before the next ideation batch and write findings to `REFERENCE-SITES-AUDIT.md`.

Rules:

- Confirm the path and archive contents; do not assume access.
- The operator authorizes running the archived sites for hands-on inspection. First inventory scripts and dependencies, then use disposable working copies and an isolated environment where practical; bind previews to localhost, use no personal/production credentials, and stop all processes afterward.
- Use archives for ideas, comparison, and gap analysis only.
- Do not copy wording, source code, graphics, CSS, branding, or distinctive layouts.
- Verify licenses before reuse.
- Independently validate all formulas and claims.
- Record both useful ideas and ideas rejected for low value, duplication, risk, or poor fit.
- If the path is unavailable, ask the operator to mount or provide it and clearly state that it was not reviewed.

## Git and PR hygiene

- Work only on the branch provided for the session.
- Inspect `git status` before and after edits.
- Do not discard unrelated user changes.
- Keep commits and PRs focused.
- PR descriptions must list exact tests, audit results, build counts, limitations, and any unverified deployment status.
- Never claim Cloudflare production success based only on a local build or failed preview check; verify the post-merge production check separately.

## Definition of done

A task is complete only when:

- arithmetic was independently verified;
- examples match actual output;
- important edge cases have regression tests;
- labels and copy agree with implementation;
- assumptions and limitations are explicit;
- authoritative sources are relevant;
- full tests and build pass;
- production dependency audit is clean or remaining advisories are documented;
- diff check passes;
- no personal identity, invented authority, copied archive material, or unsupported claim was introduced;
- deployment status is reported accurately.
