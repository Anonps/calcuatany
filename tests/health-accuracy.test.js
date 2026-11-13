import test from 'node:test';
import assert from 'node:assert/strict';
import { CALCS } from '../src/lib/calcs.js';
import calorieContent from '../src/content/calorie.js';

const calc = id => CALCS.find(item => item.id === id);
const rows = result => Object.fromEntries(result.rows.map(([label, value]) => [Array.isArray(label) ? label[0] : label, value]));

test('calorie worked example matches the Mifflin-St Jeor model', () => {
  const result = calc('calorie').run({ s: 'm', a: 35, h: 180, w: 82, act: 1.55 });
  const details = rows(result);
  assert.equal(result.main[0][0], 'Estimated maintenance calories');
  assert.equal(result.main[1], '2,751 kcal');
  assert.equal(details['Estimated BMR'], '1,775 kcal');
  assert.equal(details['Maintenance − 500 reference'], '2,251 kcal');
  assert.equal(details['Maintenance + 500 reference'], '3,251 kcal');
});

test('calorie calculator never displays a zero or negative intake reference', () => {
  const result = calc('calorie').run({ s: 'f', a: 100, h: 100, w: 30, act: 1.2 });
  const details = rows(result);
  assert.equal(result.main[1], '317 kcal');
  assert.equal(details['Maintenance − 500 reference'], 'Not shown — result would be zero or negative');
  assert.doesNotMatch(JSON.stringify(result), /-\d[\d,]* kcal/);
});

test('calorie copy presents plus and minus 500 as arithmetic references, not prescriptions', () => {
  const copy = JSON.stringify(calorieContent);
  assert.match(copy, /arithmetic comparisons/);
  assert.match(copy, /not prescribed intake targets/);
  assert.doesNotMatch(copy, /Lose ~0\.5 kg\/week/);
  assert.doesNotMatch(copy, /losing about 0\.5 kg per week/);
});

test('BMI metric worked example matches its displayed category and range', () => {
  const result = calc('bmi').run({ u: 'm', h: 172, w: 68 });
  const details = rows(result);
  assert.equal(result.main[1], '23');
  assert.equal(details.Category, 'Normal');
  assert.equal(details['Healthy weight range'], '54.7 – 73.7');
});

test('body-fat female worked example matches the implemented Navy estimate', () => {
  const result = calc('body-fat').run({ s: 'f', h: 165, n: 34, w: 78, hip: 100 });
  assert.equal(result.main[1], '30.4%');
  assert.equal(rows(result)['Circumference term'], '144 cm');
});

test('BMR female worked example matches both equations and activity references', () => {
  const result = calc('bmr').run({ s: 'f', a: 34, h: 165, w: 62 });
  const details = rows(result);
  assert.equal(result.main[1], '1,320 kcal/day');
  assert.equal(details['Mifflin–St Jeor'], '1,320 kcal');
  assert.equal(details['Revised Harris–Benedict'], '1,385 kcal');
  assert.equal(details['Sedentary (×1.2)'], '1,584 kcal');
  assert.equal(details['Moderate (×1.55)'], '2,046 kcal');
});

test('pregnancy due-date arithmetic adds 280 days and 91 days', () => {
  const result = calc('due-date').run({ lmp: '2026-01-01' });
  const details = rows(result);
  assert.equal(result.main[1], '2026-10-08');
  assert.equal(details['Trimester 2 starts'], '2026-04-02');
});
