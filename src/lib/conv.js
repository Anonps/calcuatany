import { CONV, convOpts, fN, sel, num } from './calcs.js';
export const convFields = () => [
  sel('cat', 'Category', Object.keys(CONV).map(k => [k, CONV[k].n[0]])),
  num('val', 'Value', 1, '', -1e15, 1e15),
  sel('from', 'From', convOpts('length')),
  sel('to', 'To', convOpts('length'), 'ft')];
export function convRun(v) {
  const U = CONV[v.cat]?.u ?? {};
  if (!U[v.from] || !U[v.to]) return { error: 'Pick units' };
  let r;
  if (v.cat === 'temp') {
    const k = v.from === 'C' ? v.val + 273.15 : v.from === 'F' ? (v.val - 32) * 5 / 9 + 273.15 : v.val;
    r = v.to === 'C' ? k - 273.15 : v.to === 'F' ? (k - 273.15) * 9 / 5 + 32 : k;
  } else r = v.val * U[v.from][1] / U[v.to][1];
  return { main: [`${fN(v.val)} ${U[v.from][0]}`, `${fN(r, 8)} ${U[v.to][0]}`] };
}
