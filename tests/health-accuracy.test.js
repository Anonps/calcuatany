import test from 'node:test';
import assert from 'node:assert/strict';
import { CALCS } from '../src/lib/calcs.js';
import calorieContent from '../src/content/calorie.js';
import bmiContent from '../src/content/bmi.js';
import bodyFatContent from '../src/content/body-fat.js';
import idealWeightContent from '../src/content/ideal-weight.js';
import dueDateContent from '../src/content/due-date.js';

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
  assert.equal(details['Adult BMI category'], 'Healthy weight');
  assert.equal(details['BMI 18.5–24.9 weight reference'], '54.7 – 73.7');
  assert.match(JSON.stringify(bmiContent), /mathematical reference point, not a personalized target/);
});

test('body-fat female worked example matches the implemented Navy estimate', () => {
  const result = calc('body-fat').run({ s: 'f', h: 165, n: 34, w: 78, hip: 100 });
  assert.equal(result.main[1], '30.4%');
  assert.equal(rows(result)['Circumference term'], '144 cm');
  const copy = JSON.stringify(bodyFatContent);
  assert.match(copy, /cannot verify how or where you measured/);
  assert.match(copy, /different protocols should not be treated as directly comparable/);
});

test('BMR female worked example matches both equations and activity references', () => {
  const result = calc('bmr').run({ s: 'f', a: 34, h: 165, w: 62 });
  const details = rows(result);
  assert.equal(result.main[1], '1,320 kcal/day');
  assert.equal(result.main[0][0], 'Estimated basal metabolic rate');
  assert.equal(details['Mifflin–St Jeor estimate'], '1,320 kcal');
  assert.equal(details['Revised Harris–Benedict estimate'], '1,385 kcal');
  assert.equal(details['Activity-factor reference (×1.2)'], '1,584 kcal');
  assert.equal(details['Activity-factor reference (×1.55)'], '2,046 kcal');
});

test('height-based weight formulas are labeled as references rather than personal ideals', () => {
  const calculator = calc('ideal-weight');
  const result = calculator.run({ s: 'm', h: 175 });
  assert.equal(calculator.n[0], 'Height-Based Weight Reference Calculator');
  assert.equal(result.main[0][0], 'Devine reference');
  assert.equal(result.main[1], '70.5 kg');
  assert.equal(rows(result)['Robinson reference'], '68.9 kg');
  assert.equal(idealWeightContent.title, 'Height-Based Weight Reference Calculator');
  assert.doesNotMatch(idealWeightContent.desc, /ideal weight/i);
});

test('pregnancy due-date arithmetic uses explicit LMP-based reference labels', () => {
  const result = calc('due-date').run({ lmp: '2026-01-01' });
  const details = rows(result);
  assert.equal(result.main[0][0], 'LMP-based estimated due date');
  assert.equal(result.main[1], '2026-10-08');
  assert.equal(details['13 weeks after entered LMP'], '2026-04-02');
  const copy = JSON.stringify(dueDateContent);
  assert.match(copy, /does not confirm that a pregnancy is ongoing/);
  assert.match(copy, /not a clinical determination of trimester stage/);
});
