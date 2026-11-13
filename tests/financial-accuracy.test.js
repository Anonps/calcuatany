import test from 'node:test';
import assert from 'node:assert/strict';
import { CALCS } from '../src/lib/calcs.js';
import dtiContent from '../src/content/dti.js';
import mortgageContent from '../src/content/mortgage.js';
import loanContent from '../src/content/loan.js';

function rowsByLabel(result) {
  return Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));
}

test('DTI comparison rows report the amount above each planning reference', () => {
  const calculator = CALCS.find(item => item.id === 'dti');
  const result = calculator.run({ inc: 6_000, housing: 2_400, other: 800 });
  const rows = rowsByLabel(result);

  assert.equal(result.main[1], '53.3%');
  assert.equal(rows['28% planning reference'], '$1,520 over');
  assert.equal(rows['36% planning reference'], '$1,040 over');
  assert.equal(rows['43% planning reference'], '$620 over');
});

test('DTI comparison rows say Within when debt does not exceed a reference', () => {
  const calculator = CALCS.find(item => item.id === 'dti');
  const rows = rowsByLabel(calculator.run({ inc: 6_000, housing: 1_000, other: 500 }));

  assert.equal(rows['28% planning reference'], 'Within');
  assert.equal(rows['36% planning reference'], 'Within');
  assert.equal(rows['43% planning reference'], 'Within');
});

test('DTI copy treats percentages as planning references and uses the correct example difference', () => {
  const copy = JSON.stringify(dtiContent);
  assert.match(copy, /\$620 over that reference/);
  assert.match(copy, /\$3,200 ÷ 0\.43 = \$7,441\.86/);
  assert.match(copy, /approximately \$1,441\.86 in additional gross monthly income/);
  assert.match(copy, /required reduction in monthly debt payments, not an income figure/);
  assert.doesNotMatch(copy, /\$1,220/);
  assert.doesNotMatch(copy, /absolute ceiling/i);
  assert.doesNotMatch(copy, /ceiling most US qualified mortgage rules assume/i);
});

test('mortgage copy does not say entered HOA dues are excluded', () => {
  const copy = mortgageContent.interpret.join(' ');
  assert.match(copy, /includes the HOA dues you enter/);
  assert.doesNotMatch(copy, /association dues[^.]*not included/i);
});

test('loan example explains that totals use the unrounded payment', () => {
  const copy = loanContent.example.text.join(' ');
  assert.match(copy, /unrounded payment internally/);
  assert.doesNotMatch(copy, /Multiplying \$442\.82 by 48 gives/);
});
