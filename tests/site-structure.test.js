import test from 'node:test';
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
  assert.equal(result.main[0][0], 'Initial monthly payment');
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
