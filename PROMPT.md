# Continuation Prompt for Claude Code

Copy the prompt below into Claude Code from the root of the CalcuAtAny repository.

---

You are continuing work on the CalcuAtAny repository (`Anonps/calcuatany`). Read `CLAUDE.md`, `PROGRESS.md`, and the complete operating brief in `INSTRUCTIONS.md` before changing anything. Follow `INSTRUCTIONS.md` whenever this shorter prompt omits detail.

## Primary objective

Continue the accuracy, usefulness, SEO, and AdSense-quality work on CalcuAtAny without undoing the verified improvements already merged through PR #18 (`main` commit `a6bdee6b6f5142a942a61e910e9a6dace9f5d754`). Prioritize differentiated user value and independently verified calculations, not generic word-count expansion.

## Mandatory first steps

1. Inspect the current branch, base commit, status, diff, and recent history.
2. Run a clean baseline:

   ```bash
   npm ci
   npm audit --omit=dev
   npm test
   npm run build
   npm test
   git diff --check
   ```

3. Confirm the baseline expected by `PROGRESS.md`: 93 tests, 77 HTML files, 76 sitemap URLs, and zero production dependency vulnerabilities. If it differs, investigate before editing.
4. Verify the post-merge Cloudflare production deployment for PR #18 if GitHub/Cloudflare access is available. Do not state that production is verified unless you actually confirm it.

## Mandatory reference-site audit

The operator has archives of three calculator sites at:

```text
E:\calculator sites
```

Before proposing the next product/content batch:

1. Confirm that this path exists and list the three archive roots.
2. Recursively inventory and read the files inside all three archives, including source, content, routes, calculator modules, HTML, CSS, JavaScript/TypeScript, configuration, manifests, lockfiles, metadata, schema, redirects, robots/sitemaps, and licenses. Extract compressed archives to a safe analysis directory without modifying the originals.
3. Do not run the archived applications, install their dependencies, execute scripts, start servers, or open browser previews. Infer relevant calculator behavior, validation, units, navigation, related links, tables/charts, responsive patterns, SEO, accessibility, and monetization structure from the files. Record unreadable, encrypted, corrupt, unsupported, or skipped files.
4. Create `REFERENCE-SITES-AUDIT.md` containing:
   - factual inventory of each site;
   - calculator/category coverage;
   - navigation and internal-linking patterns;
   - useful workflows, comparison tools, tables, charts, or export features;
   - content patterns that genuinely answer user questions;
   - gaps/opportunities relevant to CalcuAtAny;
   - ideas rejected because they are duplicative, low-value, misleading, legally risky, or incompatible;
   - a prioritized shortlist of original improvements.
5. Do not copy proprietary wording, source code, visual identity, images, CSS, or distinctive layouts.
6. Verify licenses and provenance before reusing any code or asset.
7. Treat formulas and examples in the archives as untrusted until independently recomputed.
8. If the path cannot be accessed, stop and ask the operator to mount, upload, or provide the archives. Do not claim to have reviewed them.

## Product and identity constraints

- CalcuAtAny is operated by one individual, not a company or team.
- Never publish the operator's personal name.
- Never invent staff, editors, reviewers, experts, credentials, a registered company, or endorsements.
- Acceptable wording includes “independently operated website,” “site operator,” and CalcuAtAny as the publisher identity.
- Do not modify the valid `public/ads.txt` entry without a verified requirement.
- Do not request another AdSense review yet. First deploy, allow recrawling, and gather genuine Search Console/user-interest signals.

## Accuracy requirements for every changed calculator

For each page touched:

1. Independently derive or recompute the implementation arithmetic.
2. Test representative defaults, zero-rate/zero-fee cases when valid, and important edge cases.
3. Compare every published worked example with actual calculator output.
4. Keep UI labels, editorial copy, formulas, and tests consistent.
5. Qualify assumptions, exclusions, timing, rounding, tax, medical, lender, and jurisdictional limitations.
6. Remove guarantees, universal thresholds, or overbroad claims.
7. Use relevant primary/authoritative sources where possible.
8. Check “Next” and related-calculator links.
9. Add focused regression coverage for every defect and important example.

## Architecture rules

- Calculator definitions and result labels are centralized in `src/lib/calcs.js`.
- Page copy is in `src/content/<id>.js`.
- Long-form guides are in `src/content-guides/`.
- Do not duplicate a formula in a new subsystem when the existing calculator registry can support it.
- Preserve existing routes and canonical URLs unless a migration and permanent redirect are intentionally designed and tested.
- Preserve valid accessibility, metadata, sitemap, legal, consent, analytics, and AdSense behavior.

## Recommended workflow after archive review

1. Produce the archive gap analysis first.
2. Select a small, high-value batch rather than touching many pages superficially.
3. Explain why each selected improvement is useful and distinct.
4. Implement with tests.
5. Run the full verification contract.
6. Review the final diff for accidental personal data, invented authority, unsupported claims, stale examples, and copied material.
7. Open a focused PR with exact verification results.

## Do not do these things

- Do not treat “Low value content” as a request to inflate word count.
- Do not repeat previously fixed defects documented in `PROGRESS.md`.
- Do not present simplified APR as an official regulatory APR.
- Do not present lending ratios as universal approval limits.
- Do not confuse the DTI `$620` debt reduction with the `$1,441.86` income increase.
- Do not present health estimates as diagnosis, treatment, or personalized targets.
- Do not copy from the three archived sites.
- Do not silently change dependency versions and content in the same PR unless required; keep security updates focused.
- Do not claim a deployment, archive review, test, audit, or live-page check succeeded unless it was actually performed.

At the end, report: files changed, defects found, independent calculations, tests added, commands run, exact test/build/audit results, remaining risks, and recommended recrawl/measurement steps.

---
