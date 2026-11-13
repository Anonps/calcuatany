import test from 'node:test';
import { readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { CALCS, CATS } from '../src/lib/calcs.js';
import { HUB_GROUPS } from '../src/lib/hub-groups.js';
import { RELATED, relatedCalculators } from '../src/lib/related.js';

const ids = new Set(CALCS.map(calc => calc.id));

test('calculator IDs and routes are unique', () => {
  assert.equal(ids.size, CALCS.length);
  for (const calc of CALCS) {
    assert.match(calc.id, /^[a-z0-9-]+$/);
    assert.ok(CATS.some(category => category.id === calc.c), `${calc.id} has a valid category`);
  }
});

test('every calculator appears exactly once in its category hub', () => {
  for (const category of CATS) {
    const expected = CALCS.filter(calc => calc.c === category.id).map(calc => calc.id).sort();
    const actual = HUB_GROUPS[category.id].flatMap(group => group.ids).sort();
    assert.deepEqual(actual, expected, `${category.id} hub covers its complete category`);
  }
});

test('curated related links refer to real, distinct calculators', () => {
  for (const [source, related] of Object.entries(RELATED)) {
    assert.ok(ids.has(source), `${source} exists`);
    assert.equal(new Set(related).size, related.length, `${source} has no duplicate links`);
    for (const target of related) {
      assert.ok(ids.has(target), `${source} links to existing ${target}`);
      assert.notEqual(source, target, `${source} does not link to itself`);
    }
  }
});

test('every page resolves six useful related calculators', () => {
  for (const calc of CALCS) {
    const related = relatedCalculators(calc, CALCS);
    assert.equal(related.length, 6, `${calc.id} has six related calculators`);
    assert.ok(related.every(item => item.id !== calc.id));
  }
});

test('core financial calculators return finite results for defaults', () => {
  for (const id of ['mortgage', 'loan', 'compound-interest', 'retirement']) {
    const calc = CALCS.find(item => item.id === id);
    const values = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
    const result = calc.run(values);
    assert.ok(!result.error, `${id} default scenario succeeds`);
    assert.ok(result.main?.[1], `${id} returns a primary result`);
  }
});

test('mortgage stops PMI rather than charging it for the full term', () => {
  const calc = CALCS.find(item => item.id === 'mortgage');
  const values = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  values.down = 15_000; // 5% down on the default $300,000 home
  const result = calc.run(values);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  const months = Number.parseInt(rows['Estimated PMI duration'], 10);
  assert.ok(months > 0 && months < values.years * 12);
  assert.match(rows['Estimated total PMI'], /^\$/);
  assert.equal(result.main[0][0], 'Initial monthly outlay');
  const withExtra = calc.run({ ...values, extra: 250 });
  const withoutExtraAmount = Number(result.main[1].replace(/[$,]/g, ''));
  const withExtraAmount = Number(withExtra.main[1].replace(/[$,]/g, ''));
  assert.equal(withExtraAmount - withoutExtraAmount, 250);
});

test('PMI calculator distinguishes request and automatic termination thresholds', () => {
  const calc = CALCS.find(item => item.id === 'pmi');
  const values = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(values);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  const requestMonth = Number.parseInt(rows['Estimated request point'], 10);
  const automaticMonth = Number.parseInt(rows['Estimated automatic termination'], 10);
  assert.ok(requestMonth > 0);
  assert.ok(automaticMonth > requestMonth);
  assert.match(rows['Estimated PMI through 78% point'], /^\$/);
});

test('t-test uses the Student t distribution for its two-sided p-value', () => {
  const calc = CALCS.find(item => item.id === 't-calculator');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(defaults);
  const p = Number(result.main[1]);
  assert.ok(Math.abs(p - 0.3375) < 0.001, `default p-value was ${p}`);
  const nullResult = calc.run({ ...defaults, m: defaults.mu });
  assert.equal(Number(nullResult.main[1]), 1);
});

test('capital gains estimator applies the selected treatment and supplied rate', () => {
  const calc = CALCS.find(item => item.id === 'capital-gains-tax');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const longTerm = calc.run(defaults);
  assert.equal(longTerm.main[1], '$2,250.00');
  const shortTerm = calc.run({ ...defaults, term: 'short' });
  assert.equal(shortTerm.main[1], '$5,550.00');
  const loss = calc.run({ ...defaults, price: 30_000 });
  assert.equal(loss.main[0][0], 'Result');
  assert.equal(loss.main[0][1], 'Capital loss');
});

test('z-score accepts negative data and describes zero without contradiction', () => {
  const calc = CALCS.find(item => item.id === 'z-score');
  const negative = calc.run({ x: -10, mu: -4, sd: 3 });
  assert.equal(negative.main[1], '-2');
  const atMean = calc.run({ x: -4, mu: -4, sd: 3 });
  const rows = Object.fromEntries(atMean.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(atMean.main[1], '0');
  assert.equal(rows.Position, 'at the mean — exactly on the mean');
});

test('body-fat estimator rejects impossible circumference combinations', () => {
  const calc = CALCS.find(item => item.id === 'body-fat');
  const valid = calc.run({ s: 'm', h: 175, n: 38, w: 85, hip: 95 });
  assert.equal(valid.main[0][0], 'Estimated body fat');
  assert.match(valid.main[1], /%$/);
  const invalid = calc.run({ s: 'm', h: 175, n: 90, w: 85, hip: 95 });
  assert.ok(invalid.error);
});

test('standard-error margins follow the selected confidence level', () => {
  const calc = CALCS.find(item => item.id === 'standard-error');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const at95 = calc.run(defaults);
  const rows95 = Object.fromEntries(at95.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(rows95['95% margin of error for mean'], '1.5029');
  assert.equal(rows95['Normal approximation'], 'Reasonable (both expected counts are at least 10)');
  const at99 = calc.run({ ...defaults, conf: 2.5758293035489004 });
  const rows99 = Object.fromEntries(at99.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.ok(Number(rows99['99% margin of error for mean']) > Number(rows95['95% margin of error for mean']));
  const sparse = calc.run({ ...defaults, p: 0.01, np: 20 });
  const sparseRows = Object.fromEntries(sparse.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.match(sparseRows['Normal approximation'], /^Use caution/);
});

test('debt payoff calculators detect payments that cannot amortize', () => {
  const loan = CALCS.find(item => item.id === 'payoff');
  const loanResult = loan.run({ bal: 20_000, rate: 12, min: 100, extra: 0 });
  assert.equal(loanResult.main[1], 'No payoff');
  const loanRows = Object.fromEntries(loanResult.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.match(loanRows['Minimum-payment warning'], /does not cover/);

  const card = CALCS.find(item => item.id === 'credit-card-payoff');
  const cardResult = card.run({ bal: 8_000, rate: 22.99, min: 100, pay: 150 });
  assert.equal(cardResult.main[1], 'No payoff');
  const cardRows = Object.fromEntries(cardResult.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.match(cardRows['Planned-payment warning'], /does not cover/);
});

test('Roth versus traditional comparison uses return as growth, not tax rate', () => {
  const calc = CALCS.find(item => item.id === 'roth-vs-traditional');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  assert.equal(calc.run(defaults).main[1], 'Equal');
  assert.equal(calc.run({ ...defaults, tw: 30 }).main[1], 'Roth');
  assert.equal(calc.run({ ...defaults, tw: 10 }).main[1], 'Traditional');
  const zeroReturn = calc.run({ ...defaults, r: 0 });
  const rows = Object.fromEntries(zeroReturn.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(rows['Roth value after 30 years'], '$140,400.00');
  assert.equal(rows['Traditional value after withdrawal tax'], '$140,400.00');
});

test('rent versus buy separates first-month interest from principal correctly', () => {
  const calc = CALCS.find(item => item.id === 'rent-vs-buy');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(rows['First-month interest'], '$1,386.67');
  assert.equal(rows['First-month principal reduction'], '$231.43');
  assert.equal(rows['Owner cash outlay / month'], '$2,159.76');
  assert.ok(!('Break-even' in rows));
});

test('debt consolidation compares simulated interest and includes fees', () => {
  const calc = CALCS.find(item => item.id === 'debt-consolidation');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(result.main[1], '$420.04');
  assert.equal(rows['Current total interest'], '$9,998.86');
  assert.equal(rows['Estimated total-cost difference'], 'consolidation saves $4,796.63');
  const withFee = calc.run({ ...defaults, fees: 1_000 });
  const feeRows = Object.fromEntries(withFee.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(feeRows['New amount financed'], '$21,000.00');
  assert.ok(Number(withFee.main[1].replace(/[$,]/g, '')) > 420.04);
  const nonAmortizing = calc.run({ ...defaults, m1: 100 });
  const badRows = Object.fromEntries(nonAmortizing.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.match(badRows['Current-plan comparison'], /^Unavailable/);
});

test('simple versus compound interest compares the same starting principal', () => {
  const calc = CALCS.find(item => item.id === 'compound-vs-simple');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  assert.ok(!('m' in defaults), 'recurring additions are not mixed into only one side');
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(rows['Simple interest total'], '$16,000.00');
  assert.equal(rows['Compound interest total'], '$18,193.97');
  assert.equal(result.main[1], '$2,193.97');
  const zero = calc.run({ ...defaults, p: 0 });
  assert.equal(zero.main[1], '$0.00');
});

test('savings APY is not compounded a second time', () => {
  const calc = CALCS.find(item => item.id === 'high-yield-savings');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  assert.ok(!('n' in defaults), 'APY does not ask for a second compounding frequency');
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(result.main[1], '$10,420.00');
  assert.equal(rows['Interest earned'], '$420.00');
  assert.equal(rows['Equivalent monthly rate'], '0.3434%');
});

test('CD early withdrawal uses the entered date and penalty', () => {
  const calc = CALCS.find(item => item.id === 'cd');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(result.main[1], '$10,939.90');
  assert.equal(rows['Interest accrued by withdrawal'], '$459.40');
  assert.equal(rows['Entered penalty'], '$112.50 (3 months of simple interest)');
  assert.equal(rows['Estimated early withdrawal value'], '$10,346.90');
  const invalid = calc.run({ ...defaults, wm: 24 });
  assert.ok(invalid.error);
  const principalLoss = calc.run({ ...defaults, wm: 1, pm: 12 });
  const lossRows = Object.fromEntries(principalLoss.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.match(lossRows['Gain / loss vs original deposit'], /^loss of/);
});

test('emergency fund distinguishes a met target from a zero-saving timeline', () => {
  const calc = CALCS.find(item => item.id === 'emergency-fund');
  const noSaving = calc.run({ burn: 4_500, mo: 6, save: 0, have: 0 });
  const noSavingRows = Object.fromEntries(noSaving.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(noSavingRows['Months to reach it'], 'No timeline at $0 per month');
  assert.equal(noSavingRows['Years to reach it'], 'No timeline');
  const met = calc.run({ burn: 4_500, mo: 6, save: 0, have: 27_000 });
  const metRows = Object.fromEntries(met.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(metRows['Months to reach it'], 'Target already met');
  assert.equal(metRows.Funded, '100%');
  const building = calc.run({ burn: 4_500, mo: 6, save: 800, have: 0 });
  const buildingRows = Object.fromEntries(building.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(buildingRows['Months to reach it'], '34');
});

test('savings goal handles zero return and simulates the entered contribution', () => {
  const calc = CALCS.find(item => item.id === 'savings-goal');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const zeroRate = calc.run({ ...defaults, rate: 0 });
  assert.equal(zeroRate.main[1], '$1,500.00');
  const withSaving = calc.run({ ...defaults, mo: 1_000 });
  const rows = Object.fromEntries(withSaving.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(rows['Projected balance at chosen date'], '$83,258.53');
  assert.equal(rows['Projected difference'], 'shortfall of $16,741.47');
  assert.equal(rows['Months to goal'], '72');
  const met = calc.run({ ...defaults, cur: 100_000, rate: 0 });
  assert.equal(met.main[1], 'Goal already met by current savings');
});

test('closing-cost calculator separates credits and cash to close', () => {
  const calc = CALCS.find(item => item.id === 'closing-costs');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(result.main[1], '$86,670');
  assert.equal(rows['Gross closing costs'], '$6,670');
  assert.equal(rows['Net closing costs'], '$6,670');
  const credited = calc.run({ ...defaults, credits: 2_000 });
  const creditRows = Object.fromEntries(credited.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(credited.main[1], '$84,670');
  assert.equal(creditRows['Net closing costs'], '$4,670');
  assert.ok(calc.run({ ...defaults, down: 500_000 }).error);
  assert.ok(calc.run({ ...defaults, credits: 10_000 }).error);
});

test('auto loan accounts for trade payoff and jurisdictional tax credit', () => {
  const calc = CALCS.find(item => item.id === 'auto-loan');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const base = calc.run(defaults);
  const rows = Object.fromEntries(base.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(base.main[1], '$562.58');
  assert.equal(rows['Estimated sales tax'], '$2,100.00');
  assert.equal(rows['Amount financed'], '$29,100.00');

  const withTradeCredit = calc.run({ ...defaults, trade: 8_000, payoff: 5_000 });
  const creditRows = Object.fromEntries(withTradeCredit.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(creditRows['Net trade equity'], '$3,000.00');
  assert.equal(creditRows['Estimated sales tax'], '$1,540.00');
  assert.equal(creditRows['Amount financed'], '$25,540.00');

  const withoutTradeCredit = calc.run({ ...defaults, trade: 8_000, payoff: 5_000, credit: 'no' });
  const noCreditRows = Object.fromEntries(withoutTradeCredit.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(noCreditRows['Estimated sales tax'], '$2,100.00');
  assert.equal(noCreditRows['Amount financed'], '$26,100.00');
});

test('biweekly mortgage uses 26 half-payments rather than 26 monthly-equivalent payments', () => {
  const calc = CALCS.find(item => item.id === 'biweekly-mortgage');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(rows['Regular monthly payment'], '$1,896.20');
  assert.equal(rows['Payment every two weeks'], '$948.10');
  assert.equal(rows['Regular annual total'], '$22,754.45');
  assert.equal(rows['Biweekly annual total (26 payments)'], '$24,650.65');
  assert.equal(rows['Monthly-equivalent accelerated amount'], '$2,054.22');
  assert.equal(result.main[1], '70');
});

test('debt snowball and avalanche use minimums plus the entered extra budget', () => {
  const calc = CALCS.find(item => item.id === 'debt-snowball');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const sameTarget = calc.run(defaults);
  const sameRows = Object.fromEntries(sameTarget.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(sameRows['Total monthly budget'], '$500.00');
  assert.equal(sameRows['Snowball: interest'], '$1,108.60');
  assert.equal(sameRows['Avalanche: interest'], '$1,108.60');

  const divergent = calc.run({ ...defaults, r1: 9, r2: 24 });
  const rows = Object.fromEntries(divergent.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(divergent.main[1], 'Avalanche costs less');
  assert.equal(rows['Snowball: months'], '26');
  assert.equal(rows['Avalanche: months'], '25');
  assert.equal(rows['Interest difference'], '$537.87');
  assert.equal(rows['Snowball: first debt cleared'], 'Debt 1');
  assert.equal(rows['Avalanche: first debt cleared'], 'Debt 2');

  assert.ok(calc.run({ ...defaults, m1: 0, m2: 0, extra: 1 }).error);
});

test('money market versus CD treats quoted rates as APY and deducts entered fees', () => {
  const calc = CALCS.find(item => item.id === 'money-market-vs-cd');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(rows['Money market projected value'], '$10,430.00');
  assert.equal(rows['CD projected value at maturity'], '$10,450.00');
  assert.equal(rows['Projected difference'], 'CD ahead by $20.00');

  const feeResult = calc.run({ ...defaults, fee: 10 });
  const feeRows = Object.fromEntries(feeResult.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(feeRows['Money market fees deducted'], '$120.00');
  assert.equal(feeRows['Money market projected value'], '$10,307.65');
});

test('percent change reports a zero baseline as undefined and supports apply/reverse calculations', () => {
  const calc = CALCS.find(item => item.id === 'percent-change');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(result.main[1], '+25%');
  assert.equal(rows['Value after entered change'], '100');
  assert.equal(rows['Starting value needed to reach the new value'], '80');

  const zero = calc.run({ ...defaults, a: 0 });
  assert.equal(zero.main[1], 'Undefined when the original value is zero');
  const negative = calc.run({ ...defaults, a: -80, b: -60 });
  assert.equal(negative.main[1], '+25%');
  const irreversible = calc.run({ ...defaults, p: -100 });
  const reverseRows = Object.fromEntries(irreversible.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(reverseRows['Starting value needed to reach the new value'], 'Undefined for a −100% change');
});

test('CAGR only reports a doubling time for positive growth', () => {
  const calc = CALCS.find(item => item.id === 'cagr');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const growth = calc.run(defaults);
  const growthRows = Object.fromEntries(growth.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(growth.main[1], '20.11%');
  assert.equal(growthRows['Overall return'], '+150%');
  assert.equal(growthRows['Doubling time at this CAGR'], '3.78 years');

  const decline = calc.run({ ...defaults, b: 5_000 });
  const declineRows = Object.fromEntries(decline.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(decline.main[1], '-12.94%');
  assert.equal(declineRows['Doubling time at this CAGR'], 'Not applicable when CAGR is zero or negative');
  assert.ok(calc.fields.find(field => field.id === 'b').min > 0);
});

test('refinance comparison includes horizon balances and distinguishes break-even methods', () => {
  const calc = CALCS.find(item => item.id === 'refinance');
  const defaults = Object.fromEntries(calc.fields.map(field => [field.id, field.d]));
  const result = calc.run(defaults);
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(result.main[1], 'saves $260.61');
  assert.equal(rows['Cash-flow closing-cost recovery'], '20 months');
  assert.equal(rows['Balance at horizon, current'], '$221,790.23');
  assert.equal(rows['Balance at horizon, refinance'], '$223,083.79');
  assert.equal(rows['Horizon comparison including closing costs'], 'refinance saves $15,597.28');
  assert.equal(rows['Economic break-even'], '20 months');

  const higherPayment = calc.run({ ...defaults, r2: 8 });
  const higherRows = Object.fromEntries(higherPayment.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.match(higherPayment.main[1], /^costs \$/);
  assert.equal(higherRows['Cash-flow closing-cost recovery'], 'Not reached from monthly payment savings');
});

test('secure generators use valid ranges and expose theoretical password entropy accurately', () => {
  const random = CALCS.find(item => item.id === 'random');
  const randomResult = random.run({ min: 7, max: 7, n: 4 });
  assert.equal(randomResult.main[1], '7, 7, 7, 7');
  assert.ok(random.run({ min: 1.2, max: 1.8, n: 1 }).error);
  const sample = random.run({ min: -3, max: 3, n: 100 }).main[1].split(', ').map(Number);
  assert.equal(sample.length, 100);
  assert.ok(sample.every(value => Number.isInteger(value) && value >= -3 && value <= 3));

  const password = CALCS.find(item => item.id === 'password');
  const generated = password.run({ len: 32, sym: '0' });
  assert.equal(generated.main[1].length, 32);
  assert.match(generated.main[1], /^[A-Za-z0-9]+$/);
  const rows = Object.fromEntries(generated.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(rows['Character pool size'], '62');
  assert.equal(rows['Theoretical entropy'], '190.5 bits');
});

// [id].astro loads each page's prose from src/content/<id>.js and only renders
// the "Sources and further reading" heading when the sources array is non-empty,
// so an empty array silently drops the section that the editorial policy promises.
test('every calculator page cites at least one https source', async () => {
  const dir = new URL('../src/content/', import.meta.url);
  const entries = readdirSync(dir).filter(name => name.endsWith('.js'));
  const articles = new Map();
  for (const entry of entries) {
    articles.set(entry.slice(0, -'.js'.length), (await import(new URL(entry, dir).href)).default);
  }

  for (const calc of CALCS) {
    const article = articles.get(calc.id);
    assert.ok(article, `${calc.id} has a content file`);
    const sources = article.sources ?? [];
    assert.ok(sources.length >= 1, `${calc.id} cites at least one source`);
    for (const source of sources) {
      assert.ok(typeof source.name === 'string' && source.name.trim(), `${calc.id} source has a name`);
      assert.match(source.url, /^https:\/\/.+/, `${calc.id} source "${source.name}" uses an https URL`);
    }
  }

  const orphaned = [...articles.keys()].filter(id => !ids.has(id));
  assert.deepEqual(orphaned, [], 'no content file is missing its calculator');
});

test('mortgage PMI copy no longer claims PMI is always required below 20%', async () => {
  const { default: mortgage } = await import('../src/content/mortgage.js');
  const pmiParagraph = mortgage.intro.find(paragraph => paragraph.includes('PMI is the part most calculators leave out'));
  assert.ok(pmiParagraph, 'the PMI explanation exists');
  assert.doesNotMatch(pmiParagraph, /It is required by the lender whenever/);
  assert.match(pmiParagraph, /Many conventional lenders require/);
  assert.match(pmiParagraph, /80% of the original value/);
  assert.match(pmiParagraph, /78% point/);
  assert.match(pmiParagraph, /FHA mortgage insurance follows different rules/);
  assert.match(pmiParagraph, /VA loans use a funding fee/);
});

test('APY calculator is renamed for nominal deposit rates while keeping its route', async () => {
  const calc = CALCS.find(item => item.id === 'apy-vs-apr');
  assert.ok(calc, 'the existing /apy-vs-apr/ route is kept');
  assert.equal(calc.n[0], 'Interest Rate to APY Calculator');
  const { default: article } = await import('../src/content/apy-vs-apr.js');
  assert.equal(article.title, 'Interest Rate to APY Calculator');
  const copy = [article.desc, ...article.intro, ...article.steps, ...article.faqs.map(item => item.a)].join(' ');
  assert.match(copy, /nominal deposit rate/i);
  assert.match(copy, /not a loan APR/i);
  const result = calc.run({ r: 5, n: 12, r2: 4.75, n2: 12, p: 10000 });
  assert.equal(result.main[1], '5.1162%');
  const rows = Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
  assert.equal(rows['Nominal deposit rate'], '5%');
  assert.equal(rows['Extra earned over a year'], '$11.62');
});
