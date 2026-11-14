# CalcuAtAny — Progress and Handoff

## Handoff documents

- `INSTRUCTIONS.md`: complete Claude Code operating instructions and quality gates.
- `CLAUDE.md`: repository rules loaded by Claude Code.
- `PROMPT.md`: ready-to-paste continuation prompt.
- `PROGRESS.md`: factual project state and verified scenarios.

## Snapshot

- Production repository: `Anonps/calcuatany`
- Site: `https://calcuatany.com`
- Current production base: `main` at merge commit `a6bdee6b6f5142a942a61e910e9a6dace9f5d754` (PR #18)
- Stack: Astro 7, static output, vanilla JavaScript, Node `>=22.12.0`
- Latest verified local result: **93/93 tests passed**, **77 HTML files**, **76 sitemap URLs**, and `npm audit --omit=dev` reported **0 vulnerabilities**.
- Important: PR #18 was merged, but its post-merge Cloudflare production build was not checked in the prior session. Verify it before assuming deployment is complete.

## Product objective

CalcuAtAny is an independently operated calculator site. The goals are:

1. Publish accurate and genuinely useful calculators.
2. Grow qualified Google organic traffic.
3. Resolve the AdSense “Low value content” outcome through substantive usefulness, accuracy, differentiation, and maintenance — not indiscriminate word-count expansion.
4. Gather real Search Console and user-interest signals before requesting another AdSense review.

## Standing public-identity constraints

- Do **not** publish the operator's personal name.
- Do **not** invent an editorial team, reviewers, experts, credentials, a company, or a registered business.
- Accurate public wording may use “independently operated website,” “site operator,” and CalcuAtAny as the publisher/site identity.

## Completed work

### Foundation and site quality

- PR #1: SEO structure, analytics, and calculator accuracy.
- PR #2: sources for tip, discount, and sales-tax pages.
- PR #3: broad formula/content corrections, tests, and refreshed content.
- PR #4: sitemap dates now omit `lastmod` when trustworthy Git history is unavailable.
- PR #5: PMI clarification and APY page naming.
- PR #6: corrected three guides and removed prohibited personal identity.
- PR #7: fixed invalid homepage ARIA list roles.
- PR #8: permanent redirects for legacy debt-snowball guide paths.

### High-risk financial audit

- PR #9: DTI calculations/copy, loan rounding explanation, and mortgage HOA consistency.
- PR #10: financial guide links, PMI, capital gains, and credit-card accuracy.
- PR #11: APR labeling/limitations, loan-payoff totals, and house-affordability planning references.
- PR #12: separate DTI debt-reduction and income-increase scenarios; calorie safety labels.
- PR #13: refinance, debt-consolidation, retirement, and investment examples/limitations.
- PR #16: amortization, compound-interest, and inflation assumptions/examples.
- PR #17: rent-vs-buy, auto-loan, biweekly mortgage, debt-snowball, and Roth-vs-traditional examples.
- PR #18: savings-goal, emergency-fund, savings-account APY, CD, and money-market-vs-CD examples.

### Health audit

- PR #12: calorie outputs changed from prescriptive weight-change targets to arithmetic references; zero/negative subtraction results are suppressed.
- PR #14: BMI screening labels, body-fat measurement limitations, height-based weight references, due-date limitations, and BMR estimate labels.

### Security

- PR #15 refreshed patched transitive dependencies:
  - `undici` 8.12.4
  - `vite` 8.3.8
  - `zod` 4.6.7
- Final audit in the prior session: `npm audit --omit=dev` returned 0 vulnerabilities.

## Important verified scenarios

### DTI

For gross monthly income `$6,000`, housing `$2,400`, and other debt `$800`:

- Total monthly debt: `$3,200`
- DTI: `53.3%`
- Debt reduction required to equal 43% at unchanged income: `$620`
- Gross income required at unchanged debt: `$3,200 ÷ 0.43 = $7,441.86`
- Additional gross monthly income over `$6,000`: approximately `$1,441.86`

Do not confuse the `$620` debt-payment reduction with the `$1,441.86` income increase.

### APR default

- Note rate: `6.000%`
- Estimated APR: `6.189%`
- Payment: `$1,498.88`
- Modeled net proceeds: `$245,000.00`
- Included upfront charges: `$5,000.00`
- This is a simplified estimate, not an official regulatory APR disclosure.

### Loan payoff default

- Minimum plan: 52 months, `$5,669.33` interest, `$25,669.33` total paid.
- `$700` monthly total: 34 months, `$3,671.15` interest, `$23,671.15` total paid.
- Difference: 18 months and `$1,998.18`.

### Refinance default

- Current payment: `$1,719.54`
- New payment: `$1,458.93`
- Monthly difference: `$260.61`
- Seven-year modeled saving including cash closing costs: `$15,597.28`
- Economic break-even: 20 months

### Debt consolidation default

- New payment: `$420.04`
- Monthly difference: `$109.96`
- Current total interest: `$9,998.86`
- New interest plus fees (zero-fee example): `$5,202.23`
- Estimated saving: `$4,796.63`

## Current test and build contract

Run from the repository root:

```bash
npm ci
npm audit --omit=dev
npm test
npm run build
npm test
```

Also verify:

```bash
git diff --check
find dist -name '*.html' | wc -l
grep -o '<url>' dist/sitemap-0.xml | wc -l
```

Expected at this handoff:

- 93 tests passing
- 77 generated HTML files
- 76 sitemap `<url>` entries
- 0 production dependency vulnerabilities

## Repository map

- `src/lib/calcs.js`: central calculator definitions, fields, formulas, result labels, charts/tables.
- `src/content/*.js`: calculator-page editorial content, examples, assumptions, FAQs, sources, review dates.
- `src/content-guides/*.js`: three long-form guides.
- `src/pages/[id].astro`: dynamic calculator page rendering.
- `src/lib/related.js`: related-calculator resolution.
- `tests/financial-audit-batch.test.js`: worked financial examples and copy regressions.
- `tests/financial-accuracy.test.js`: DTI/mortgage/loan regressions.
- `tests/health-accuracy.test.js`: health examples and safety-label regressions.
- `tests/site-structure.test.js`: broad calculation and structure regressions.
- `public/_redirects`: canonical legacy redirects.
- `public/ads.txt`: valid publisher entry; do not change without a verified reason.

## External reference archive — mandatory review

The operator has an archive of three calculator websites at:

```text
E:\calculator sites
```

This path is on the operator's Windows machine and was **not accessible in the Arena Linux workspace**, so its contents have not yet been inspected.

When continuing locally in Claude Code:

1. Confirm the path exists before doing further ideation.
2. Inventory the three sites: structure, calculator categories, navigation, useful workflows, comparison features, explanatory patterns, and internal linking.
3. Record findings in a new repository document such as `REFERENCE-SITES-AUDIT.md`.
4. Use the archive for **ideas and gap analysis only**.
5. Do not copy proprietary text, branding, images, CSS, source code, or distinctive page layouts.
6. Check licenses and provenance before reusing any code or asset.
7. Prefer improvements that fit CalcuAtAny's current architecture and provide independent user value.
8. Treat every formula and example from the archive as untrusted until independently verified.

If Claude Code is running somewhere that cannot access `E:\calculator sites`, stop and ask the operator to provide or mount the archive. Do not pretend it was reviewed.

## Recommended next phase

Do not immediately generate another large batch of generic content. First:

1. Verify PR #18's Cloudflare production build and spot-check the live changed pages.
2. Review the three-site archive and produce a factual gap analysis.
3. Identify a small number of differentiated improvements supported by archive findings and/or Search Console demand.
4. Preserve calculator accuracy with focused regression tests.
5. Allow Google to recrawl the deployed changes and collect genuine impressions/clicks before requesting another AdSense review.

## AdSense/Search Console status

- AdSense previously returned “Low value content.”
- `ads.txt` was authorized and should not be altered casually.
- The response should be improved usefulness and trust, not artificial length.
- Do not request another AdSense review until the substantive changes are deployed, crawled, and supported by real Search Console or user-interest signals.
