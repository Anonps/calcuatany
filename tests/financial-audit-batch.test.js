import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CALCS } from '../src/lib/calcs.js';
import pmiContent from '../src/content/pmi.js';
import capitalGainsContent from '../src/content/capital-gains-tax.js';
import creditCardContent from '../src/content/credit-card-payoff.js';
import aprContent from '../src/content/apr.js';
import payoffContent from '../src/content/payoff.js';
import affordabilityContent from '../src/content/house-affordability.js';

const calc = id => CALCS.find(item => item.id === id);
const rows = result => Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
const redirects = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8');

test('PMI and capital-gains calculator pages link to their live guide routes', () => {
  assert.equal(pmiContent.guide.url, '/guides/pmi-guide/');
  assert.equal(capitalGainsContent.guide.url, '/guides/capital-gains-tax-guide/');
});

test('legacy PMI and capital-gains guide routes permanently redirect', () => {
  for (const slug of ['pmi-guide', 'capital-gains-tax-guide']) {
    const destination = `/guides/${slug}/`;
    assert.match(redirects, new RegExp(`^/${slug}\\s+${destination}\\s+301$`, 'm'));
    assert.match(redirects, new RegExp(`^/${slug}/\\s+${destination}\\s+301$`, 'm'));
  }
});

test('PMI status respects a zero monthly PMI rate', () => {
  const result = calc('pmi').run({ price: 350_000, down: 17_500, rate: 6.5, years: 30, pmi: 0 });
  assert.equal(rows(result)['PMI required'], 'No monthly PMI rate entered');
  assert.equal(result.main[1], '$0.00');
});

test('PMI worked example matches calculator output', () => {
  const result = calc('pmi').run({ price: 350_000, down: 17_500, rate: 6.5, years: 30, pmi: 0.6 });
  const details = rows(result);
  assert.equal(result.main[1], '$166.25');
  assert.equal(details['Estimated request point'], '124 months');
  assert.equal(details['Estimated automatic termination'], '135 months');
  assert.equal(details['Estimated PMI through 78% point'], '$22,443.75');
});

test('high-priority financial worked examples match calculator outputs', () => {
  const affordability = calc('house-affordability').run({ inc: 120_000, debt: 650, down: 60_000, years: 30, rate: 6.25, tax: 1.15, ins: 1_800 });
  assert.equal(affordability.main[1], '$424,345');

  const retirement = calc('retirement').run({ age: 35, ret: 67, sav: 40_000, pmt: 650, rate: 6 });
  assert.equal(retirement.main[1], '$986,366.49');

  const apr = calc('apr').run({ amt: 250_000, years: 30, rate: 6, fees: 5_000 });
  assert.equal(apr.main[1], '6.189%');
});

test('credit-card worked example matches its fixed-payment model', () => {
  const result = calc('credit-card-payoff').run({ bal: 8_000, rate: 22.99, min: 200, pay: 350 });
  const details = rows(result);
  assert.equal(result.main[1], '31');
  assert.equal(details['Months at current payment'], '77');
  assert.equal(details['Interest at current payment'], '$7,322.69');
  assert.equal(details['Interest at planned payment'], '$2,625.63');
  assert.equal(details['Months saved'], '46');
  assert.equal(details['Interest saved'], '$4,697.06');
});

test('credit-card copy discloses its monthly approximation and changing minimums', () => {
  const copy = JSON.stringify(creditCardContent);
  assert.match(copy, /daily periodic rate/);
  assert.match(copy, /required minimum may change/);
  assert.doesNotMatch(copy, /\$4,650 more in payments/);
  assert.doesNotMatch(copy, /Card APRs compound monthly/);
});

test('PMI copy does not promise equal-cost or refundable single-premium coverage', () => {
  const copy = JSON.stringify(pmiContent);
  assert.doesNotMatch(copy, /It costs the same overall/);
  assert.doesNotMatch(copy, /one-time refundable premium/);
  assert.match(copy, /refund terms can differ/);
});

test('loan-payoff example compares total paid rather than summing extras across the old term', () => {
  const result = calc('payoff').run({ bal: 20_000, rate: 12, min: 500, extra: 200 });
  const details = rows(result);
  assert.equal(details['Total paid at minimum'], '$25,669.33');
  assert.equal(details['Total paid with extra'], '$23,671.15');
  assert.equal(details['Interest saved'], '$1,998.18');

  const copy = JSON.stringify(payoffContent);
  assert.doesNotMatch(copy, /\$6,800 more in instalments/);
  assert.doesNotMatch(copy, /\$7,800 of extra payments/);
  assert.match(copy, /total payments fall/i);
});

test('APR page labels its result as an estimate and does not classify every closing cost', () => {
  const calculator = calc('apr');
  const result = calculator.run({ amt: 250_000, years: 30, rate: 6, fees: 5_000 });
  const details = rows(result);
  assert.equal(result.main[0][0], 'Estimated APR');
  assert.equal(result.main[1], '6.189%');
  assert.equal(details['Upfront charges included'], '$5,000.00');
  assert.equal(details['Modeled net proceeds'], '$245,000.00');

  const copy = JSON.stringify(aprContent);
  assert.match(copy, /not a substitute for a lender's legally required disclosure/i);
  assert.doesNotMatch(copy, /Choose the lower APR/);
  assert.doesNotMatch(copy, /Add "Fees and closing costs"/);
});

test('house-affordability copy treats 28 and 36 percent as planning references', () => {
  const copy = JSON.stringify(affordabilityContent);
  assert.match(copy, /not universal approval limits/i);
  assert.match(copy, /does not include private mortgage insurance/i);
  assert.doesNotMatch(copy, /highest purchase price your income supports/i);
});
