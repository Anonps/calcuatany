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
import refinanceContent from '../src/content/refinance.js';
import consolidationContent from '../src/content/debt-consolidation.js';
import retirementContent from '../src/content/retirement.js';
import investmentContent from '../src/content/investment.js';
import amortizationContent from '../src/content/amortization.js';
import compoundInterestContent from '../src/content/compound-interest.js';
import inflationContent from '../src/content/inflation.js';
import rentVsBuyContent from '../src/content/rent-vs-buy.js';
import autoLoanContent from '../src/content/auto-loan.js';
import biweeklyContent from '../src/content/biweekly-mortgage.js';
import snowballContent from '../src/content/debt-snowball.js';
import rothContent from '../src/content/roth-vs-traditional.js';
import savingsGoalContent from '../src/content/savings-goal.js';
import emergencyFundContent from '../src/content/emergency-fund.js';
import savingsAccountContent from '../src/content/high-yield-savings.js';
import cdContent from '../src/content/cd.js';
import moneyMarketContent from '../src/content/money-market-vs-cd.js';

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

test('refinance worked example matches every published horizon figure', () => {
  const result = calc('refinance').run({ bal: 250_000, r1: 7, y1: 27, r2: 5.75, y2: 30, cc: 5_000, hold: 7 });
  const details = rows(result);
  assert.equal(result.main[1], 'saves $260.61');
  assert.equal(details['Interest through holding period, current'], '$116,231.37');
  assert.equal(details['Interest through holding period, refinance'], '$95,634.09');
  assert.equal(details['Balance at horizon, current'], '$221,790.23');
  assert.equal(details['Balance at horizon, refinance'], '$223,083.79');
  assert.equal(details['Horizon comparison including closing costs'], 'refinance saves $15,597.28');
  assert.equal(details['Economic break-even'], '20 months');
  assert.match(JSON.stringify(refinanceContent), /\$15,597\.28/);
});

test('debt-consolidation worked example matches the no-fee default comparison', () => {
  const result = calc('debt-consolidation').run({ b1: 8_000, r1: 22.99, m1: 200, b2: 7_000, r2: 9, m2: 180, b3: 5_000, r3: 14, m3: 150, nr: 9.5, ny: 5, fees: 0 });
  const details = rows(result);
  assert.equal(result.main[1], '$420.04');
  assert.equal(details['Monthly difference'], 'saves $109.96');
  assert.equal(details['Current total interest'], '$9,998.86');
  assert.equal(details['New interest plus fees'], '$5,202.23');
  assert.equal(details['Estimated total-cost difference'], 'consolidation saves $4,796.63');
  assert.match(JSON.stringify(consolidationContent), /\$4,796\.63/);
});

test('retirement supports zero return and discloses end-of-month nominal modeling', () => {
  const result = calc('retirement').run({ age: 35, ret: 67, sav: 40_000, pmt: 650, rate: 0 });
  assert.equal(result.main[1], '$289,600.00');
  const copy = JSON.stringify(retirementContent);
  assert.match(copy, /end-of-month contributions/);
  assert.match(copy, /0% return/);
  assert.match(copy, /future nominal dollar figure/);
});

test('investment example matches CAGR and copy excludes intermediate-cash-flow claims', () => {
  const result = calc('investment').run({ a: 12_000, b: 16_800, y: 4 });
  const details = rows(result);
  assert.equal(result.main[1], '40%');
  assert.equal(details.Profit, '$4,800.00');
  assert.equal(details.Annualized, '8.78%');
  assert.equal(investmentContent.title, 'Investment Return Calculator');
  assert.match(JSON.stringify(investmentContent), /not an investor return calculation such as IRR or money-weighted return/);
});

test('amortization worked example matches the monthly simulation and first year', () => {
  const result = calc('amortization').run({ amt: 300_000, rate: 6.25, years: 30, extra: 200 });
  const details = rows(result);
  assert.equal(result.main[1], '$1,847.15');
  assert.equal(details['Total interest'], '$267,775.51');
  assert.equal(details['Total paid'], '$567,775.51');
  assert.equal(details['Payoff time'], '23 yrs 2 mo');
  assert.equal(details['Interest saved'], '$97,199.07');
  assert.equal(details['Months saved'], 82);
  assert.deepEqual(result.table.rows[0], [1, '5,985.34', '18,580.47', '294,014.66']);
  assert.match(JSON.stringify(amortizationContent), /verify allocation and any prepayment terms/);
});

test('compound-interest example and zero-rate case match the monthly deposit model', () => {
  const calculator = calc('compound-interest');
  const result = calculator.run({ p: 15_000, pmt: 300, rate: 6, years: 18, k: 12 });
  const details = rows(result);
  assert.equal(result.main[1], '$160,257.45');
  assert.equal(details.Contributions, '$79,800.00');
  assert.equal(details.Interest, '$80,457.45');
  const zero = calculator.run({ p: 1_000, pmt: 100, rate: 0, years: 2, k: 365 });
  assert.equal(zero.main[1], '$3,400.00');
  assert.equal(rows(zero).Interest, '$0.00');
  assert.equal(calculator.fields.find(field => field.id === 'rate').l[0], 'Nominal annual rate');
  const copy = JSON.stringify(compoundInterestContent);
  assert.match(copy, /At a 0% rate/);
  assert.match(copy, /does not reproduce an institution's actual posting dates or day-count convention/);
});

test('inflation example distinguishes future cost from unchanged-cash purchasing power', () => {
  const result = calc('inflation').run({ amt: 250, rate: 2.8, years: 12 });
  const details = rows(result);
  assert.equal(result.main[1], '$348.22');
  assert.equal(details['Purchasing power of amount'], '$179.48');
  assert.equal(details['Cumulative change'], '39.29%');
  assert.equal(inflationContent.title, 'Inflation and Purchasing Power Calculator');
  assert.match(JSON.stringify(inflationContent), /not the future price of the same item/);
});

test('rent-vs-buy example separates principal reduction from saleable equity', () => {
  const result = calc('rent-vs-buy').run({ price: 320_000, down: 64_000, rate: 6.5, years: 30, tax: 5_000, ins: 1_500, hoa: 0, rent: 2_500 });
  const details = rows(result);
  assert.equal(result.main[1], '$2,159.76');
  assert.equal(details['First-month interest'], '$1,386.67');
  assert.equal(details['First-month principal reduction'], '$231.43');
  assert.equal(details['First-month unrecoverable owner cost'], '$1,928.33');
  assert.match(JSON.stringify(rentVsBuyContent), /does not assert that saleable equity increased by the same amount/);
});

test('auto-loan worked example matches financed amount, payment and interest', () => {
  const result = calc('auto-loan').run({ price: 30_000, down: 3_000, trade: 0, payoff: 0, fees: 0, tax: 7, credit: 'no', rate: 6, months: 60 });
  const details = rows(result);
  assert.equal(result.main[1], '$562.58');
  assert.equal(details['Estimated sales tax'], '$2,100.00');
  assert.equal(details['Amount financed'], '$29,100.00');
  assert.equal(details['Total loan payments'], '$33,755.07');
  assert.equal(details['Total interest'], '$4,655.07');
  assert.match(JSON.stringify(autoLoanContent), /\$33,755\.07/);
});

test('biweekly worked example matches its disclosed monthly-equivalent approximation', () => {
  const result = calc('biweekly-mortgage').run({ bal: 300_000, rate: 6.5, years: 30 });
  const details = rows(result);
  assert.equal(result.main[1], '70');
  assert.equal(details['Regular monthly payment'], '$1,896.20');
  assert.equal(details['Payment every two weeks'], '$948.10');
  assert.equal(details['Months to clear, monthly'], '360');
  assert.equal(details['Estimated months to clear, accelerated'], '290');
  assert.equal(details['Estimated interest saved'], '$87,256.29');
  assert.match(JSON.stringify(biweeklyContent), /monthly-equivalent schedule/);
});

test('snowball and avalanche example identifies first payoff and cost difference', () => {
  const result = calc('debt-snowball').run({ b1: 3_000, r1: 9, m1: 100, b2: 7_000, r2: 24, m2: 150, extra: 250 });
  const details = rows(result);
  assert.equal(result.main[1], 'Avalanche costs less');
  assert.equal(details['Snowball: first debt cleared'], 'Debt 1');
  assert.equal(details['Avalanche: first debt cleared'], 'Debt 2');
  assert.equal(details['Snowball: interest'], '$2,606.57');
  assert.equal(details['Avalanche: interest'], '$2,068.70');
  assert.equal(details['Interest difference'], '$537.87');
  assert.match(JSON.stringify(snowballContent), /clears Debt 2 first/);
});

test('Roth and traditional equal-tax example matches the same-budget model', () => {
  const result = calc('roth-vs-traditional').run({ c: 6_000, tr: 22, tw: 22, r: 7, y: 30 });
  const details = rows(result);
  assert.equal(result.main[1], 'Equal');
  assert.equal(details['Annual Roth contribution after current tax'], '$4,680.00');
  assert.equal(details['Roth value after 30 years'], '$442,076.48');
  assert.equal(details['Traditional value before withdrawal tax'], '$566,764.72');
  assert.equal(details['Traditional value after withdrawal tax'], '$442,076.48');
  assert.equal(details['After-tax difference'], '$0.00');
  assert.match(JSON.stringify(rothContent), /same economic budget/);
});

test('savings-goal example matches required deposits and the zero-return case', () => {
  const calculator = calc('savings-goal');
  const result = calculator.run({ goal: 100_000, cur: 10_000, rate: 6, years: 5, mo: 0 });
  const details = rows(result);
  assert.equal(result.main[1], '$1,239.95');
  assert.equal(details['From savings alone'], '$13,488.50');
  const zero = calculator.run({ goal: 100_000, cur: 10_000, rate: 0, years: 5, mo: 0 });
  assert.equal(zero.main[1], '$1,500.00');
  assert.match(JSON.stringify(savingsGoalContent), /end-of-month deposits/);
});

test('emergency-fund example rounds up to the first complete monthly contribution', () => {
  const result = calc('emergency-fund').run({ burn: 4_500, mo: 6, save: 800, have: 0 });
  const details = rows(result);
  assert.equal(result.main[1], '$27,000');
  assert.equal(details['Months to reach it'], '34');
  assert.equal(details['Years to reach it'], '2.8');
  assert.match(JSON.stringify(emergencyFundContent), /rounds up to the first whole monthly contribution/);
});

test('savings-account APY example does not compound the quoted APY twice', () => {
  const result = calc('high-yield-savings').run({ p: 10_000, r: 4.2, y: 1 });
  const details = rows(result);
  assert.equal(result.main[1], '$10,420.00');
  assert.equal(details['Interest earned'], '$420.00');
  assert.equal(details['Equivalent monthly rate'], '0.3434%');
  assert.match(JSON.stringify(savingsAccountContent), /does not divide 4\.2% by twelve/);
});

test('CD worked example matches maturity and modeled early withdrawal values', () => {
  const result = calc('cd').run({ p: 10_000, r: 4.5, y: 2, n: 12, wm: 12, pm: 3 });
  const details = rows(result);
  assert.equal(result.main[1], '$10,939.90');
  assert.equal(details['Interest accrued by withdrawal'], '$459.40');
  assert.equal(details['Entered penalty'], '$112.50 (3 months of simple interest)');
  assert.equal(details['Estimated early withdrawal value'], '$10,346.90');
  assert.equal(details['Value forgone vs maturity'], '$593.00');
  assert.match(JSON.stringify(cdContent), /does not reproduce an institution's daily-balance/);
});

test('money-market versus CD example applies APY and monthly fees consistently', () => {
  const calculator = calc('money-market-vs-cd');
  const result = calculator.run({ p: 10_000, mr: 4.3, fee: 0, cr: 4.5, y: 1 });
  const details = rows(result);
  assert.equal(result.main[1], 'Certificate of deposit');
  assert.equal(details['Money market projected value'], '$10,430.00');
  assert.equal(details['CD projected value at maturity'], '$10,450.00');
  assert.equal(details['Projected difference'], 'CD ahead by $20.00');
  const withFee = calculator.run({ p: 10_000, mr: 4.3, fee: 5, cr: 4.5, y: 1 });
  assert.equal(rows(withFee)['Money market fees deducted'], '$60.00');
  assert.match(JSON.stringify(moneyMarketContent), /compares deposit accounts, not money market mutual funds/);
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
