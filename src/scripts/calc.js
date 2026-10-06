import { byId, T, fN } from '../lib/calcs.js';
import { convRun } from '../lib/conv.js';
import { CONV, convOpts } from '../lib/calcs.js';

const root = document.querySelector('[data-calc]');
const id = root.dataset.calc, c = byId[id];
const $ = (s, r = document) => r.querySelector(s);
const el = (t, a = {}, ...k) => {
  const e = document.createElement(t);
  for (const [x, y] of Object.entries(a)) { if (x === 'class') e.className = y; else if (x.startsWith('on')) e.addEventListener(x.slice(2), y); else if (y != null && y !== false) e.setAttribute(x, y === true ? '' : y); }
  k.flat().forEach(n => e.append(n && n.nodeType ? n : document.createTextNode(n ?? '')));
  return e;
};
const NS = 'http://www.w3.org/2000/svg';
const sv = (t, a = {}, ...k) => { const e = document.createElementNS(NS, t); for (const x in a) e.setAttribute(x, a[x]); e.append(...k); return e; };
const money = n => n >= 1e6 ? '$' + (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? '$' + Math.round(n / 1e3) + 'K' : '$' + Math.round(n);
const legend = items => el('div', { class: 'legend' }, items.map(([l, c, v]) => el('span', {}, el('i', { style: 'background:' + c }), v === undefined ? l : l + ' ' + v)));
function donut(parts) {
  const tot = parts.reduce((s, p) => s + p[1], 0); if (tot <= 0) return null;
  const svg = sv('svg', { viewBox: '0 0 120 120', class: 'donut', role: 'img', 'aria-label': parts.map(p => p[0] + ' ' + (p[1] / tot * 100).toFixed(0) + '%').join(', ') });
  const R = 46, C = 2 * Math.PI * R; let off = 0;
  parts.forEach(p => { const len = p[1] / tot * C; svg.append(sv('circle', { cx: 60, cy: 60, r: R, fill: 'none', stroke: p[2], 'stroke-width': 22, 'stroke-dasharray': len + ' ' + (C - len), 'stroke-dashoffset': -off, transform: 'rotate(-90 60 60)' })); off += len; });
  return el('figure', { class: 'chart' }, el('figcaption', {}, 'Breakdown'), svg, legend(parts.map(p => [p[0], p[2], (p[1] / tot * 100).toFixed(0) + '%'])));
}
function lineChart(d) {
  const W = 360, H = 200, L = 46, B = 26, T0 = 8, Rr = 8, n = d.series[0][2].length - 1; if (n < 1) return null;
  const max = Math.max(...d.series.flatMap(s => s[2])) || 1, X = i => L + i / n * (W - L - Rr), Y = v => H - B - v / max * (H - B - T0);
  const svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'line', role: 'img', 'aria-label': d.series.map(s => s[0]).join(', ') + ' over time' });
  for (let k = 0; k <= 4; k++) { const v = max * k / 4, y = Y(v); svg.append(sv('line', { x1: L, x2: W - Rr, y1: y, y2: y, class: 'grid' }), sv('text', { x: L - 4, y: y + 3, 'text-anchor': 'end', class: 'tick' }, money(v))); }
  for (let k = 0; k <= 4; k++) { const i = Math.round(n * k / 4); svg.append(sv('text', { x: X(i), y: H - 8, 'text-anchor': k === 0 ? 'start' : k === 4 ? 'end' : 'middle', class: 'tick' }, String(i))); }
  const step = Math.max(1, Math.floor(n / 120));
  d.series.forEach(s => { const pts = []; for (let i = 0; i <= n; i += step) pts.push(X(i).toFixed(1) + ',' + Y(s[2][i]).toFixed(1)); if ((n % step) !== 0) pts.push(X(n).toFixed(1) + ',' + Y(s[2][n]).toFixed(1)); svg.append(sv('polyline', { points: pts.join(' '), fill: 'none', stroke: s[1], 'stroke-width': 2.2, 'stroke-linejoin': 'round' })); });
  return el('figure', { class: 'chart wide' }, el('figcaption', {}, d.xl ? 'Over time (' + d.xl.toLowerCase() + 's)' : ''), svg, legend(d.series.map(s => [s[0], s[1]])));
}
const L = x => (Array.isArray(x) ? x[0] : x);
const commaNum = v => /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v) ? v.replace(/,/g, '') : v.replace(',', '.');
const isoLocal = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1800); };
// Privacy-safe analytics: event names and calculator IDs only. Never send inputs,
// results, query strings or other values a visitor enters.
const track = (name, extra = {}) => {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', name, { calculator_id: id, calculator_category: c.c, ...extra });
};

if (c.sci) sci($('#sci')); else tool();

function tool() {
  const form = $('#form'), out = $('#out'), hist = $('#hist');
  const fields = [...form.querySelectorAll('.f')].map(w => ({ w, i: $('[data-k]', w), id: w.dataset.f }));
  const meta = {};
  (c.conv ? [] : c.fields).forEach(f => meta[f.id] = f);
  if (c.conv) { meta.val = { t: 'number', min: -1e15, max: 1e15 }; }
  const params = new URLSearchParams(location.search);
  let last = null, curCat = null, interacted = false, completionTimer;
  const priv = id === 'password';
  if (priv) LS.set('hist', LS.get('hist', []).filter(x => x.id !== id));

  const read = () => {
    const v = {}; let ok = true;
    fields.forEach(({ w, i, id: k }) => {
      const f = meta[k] || { t: i.tagName === 'SELECT' ? 'select' : i.type };
      let val = i.value, msg = '';
      if (f.t === 'number') {
        const n = Number(commaNum(val.trim()));
        if (val.trim() === '' || !Number.isFinite(n)) msg = T('invalid');
        else if ((f.min != null && n < f.min) || (f.max != null && n > f.max)) msg = T('range');
        val = n;
      } else if (f.t !== 'select' && !val) msg = T('invalid');
      w.classList.toggle('err', !!msg); $('.msg', w).textContent = msg; i.setAttribute('aria-invalid', String(!!msg));
      if (msg) ok = false; v[k] = val;
    });
    return ok ? v : null;
  };
  const sync = () => {
    if (!c.conv) return;
    const cat = $('[data-k=cat]', form).value;
    if (curCat === cat) return;
    const first = curCat === null || curCat === undefined;
    curCat = cat;
    const o = convOpts(cat);
    if (!Array.isArray(o) || !o.length) return;
    ['from', 'to'].forEach((k, j) => { const s = $(`[data-k=${k}]`, form), keep = first && s.value; s.replaceChildren(...o.map(x => el('option', { value: x[0] }, x[1]))); s.value = keep && o.some(x => x[0] === keep) ? keep : o[Math.min(j, o.length - 1)][0]; });
  };
  const upd = () => {
    sync();
    const v = read(); out.replaceChildren(); last = null;
    if (!v) return;
    const r = c.conv ? convRun(v) : c.run(v);
    if (r.error) { out.append(el('p', { class: 'msg', role: 'alert' }, L(r.error))); if (interacted) track('calculator_error', { error_type: 'calculation_rule' }); return; }
    last = r;
    if (interacted) { clearTimeout(completionTimer); completionTimer = setTimeout(() => track('calculator_complete'), 700); }
    const res = el('div', { class: 'result' }, el('small', {}, L(r.main[0])), el('div', { class: 'big' }, r.main[1]));
    if (r.rows) res.append(el('div', { class: 'rows' }, r.rows.map(x => el('div', {}, el('small', {}, L(x[0])), el('b', {}, String(x[1]))))));
    out.append(res);
    if (r.chart) { const w = el('div', { class: 'charts' }); const a = r.chart.donut && donut(r.chart.donut), b = r.chart.line && lineChart(r.chart.line); if (a) w.append(a); if (b) w.append(b); if (w.children.length) out.append(w); }
    if (r.table) out.append(el('details', {}, el('summary', {}, 'Detailed schedule'), el('div', { class: 'tablewrap' }, el('table', {}, el('thead', {}, el('tr', {}, r.table.head.map(h => el('th', { scope: 'col' }, h)))), el('tbody', {}, r.table.rows.map(row => el('tr', {}, row.map(x => el('td', {}, String(x)))))))))); 
  };
  const drawHist = () => {
    const h = LS.get('hist', []).filter(x => x.id === id); hist.replaceChildren();
    if (!h.length) return;
    hist.append(el('b', {}, 'Recent results'), el('ul', {}, h.map(x => el('li', {}, el('span', {}, new Date(x.ts).toLocaleString('en')), el('b', {}, x.r)))),
      el('button', { class: 'btn sm', type: 'button', style: 'margin-top:.6rem', onclick: () => { LS.set('hist', LS.get('hist', []).filter(x => x.id !== id)); drawHist(); } }, 'Clear'));
  };
  fields.forEach(({ i }) => { if (i.dataset.off) { const t = new Date(); i.value = isoLocal(new Date(t.getFullYear(), t.getMonth(), t.getDate() + Number(i.dataset.off))); } });
  const defaults = {}; fields.forEach(({ i, id: k }) => defaults[k] = i.value);
  fields.forEach(({ i, id: k }) => { if (params.has(k)) i.value = params.get(k); i.addEventListener('input', () => { if (!interacted) { interacted = true; track('calculator_start'); } upd(); }); });
  sync(); fields.forEach(({ i, id: k }) => { if (params.has(k)) i.value = params.get(k); });

  const copyText = async s => {
    try { await navigator.clipboard.writeText(s); toast('Password copied'); }
    catch { const t = el('textarea', { style: 'position:fixed;opacity:0' }); t.value = s; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); toast(ok ? 'Password copied' : 'Copy failed'); }
  };
  $('#save').onclick = () => { if (!last) return; if (priv) { copyText(last.main[1]); track('result_copy'); return; } const h = LS.get('hist', []); h.unshift({ id, r: last.main[1], ts: Date.now() }); LS.set('hist', h.slice(0, 20)); toast('Saved'); drawHist(); track('result_save'); };
  $('#share').onclick = async () => {
    const p = new URLSearchParams(); if (!priv) fields.forEach(({ i, id: k }) => p.set(k, i.value));
    const u = location.origin + location.pathname + (p.toString() ? '?' + p : '');
    try { if (navigator.share) await navigator.share({ title: document.title, url: u }); else { await navigator.clipboard.writeText(u); toast('Link copied'); } track('result_share'); } catch {}
  };
  $('#reset').onclick = () => { fields.forEach(({ i, id: k }) => i.value = defaults[k]); curCat = null; upd(); track('calculator_reset'); };
  const rg = $('#regen'); if (rg) rg.onclick = upd;
  drawHist(); upd();
}

function sci(panel) {
  const disp = el('input', { class: 'sciin', type: 'text', inputmode: 'none', 'aria-label': 'Expression', autocomplete: 'off', spellcheck: 'false' });
  const big = el('div', { class: 'big' }, '0');
  const res = el('div', { class: 'result' }, el('small', {}, 'Result'), big);
  let deg = true;
  const err = () => { big.textContent = 'Error'; };
  const ev = () => {
    let s = disp.value.replace(/\s/g, ''); if (!s) { big.textContent = '0'; return; }
    if (!/^[0-9+\-*/^().,%a-z\u03c0\u221a]*$/i.test(s)) return err();
    s = s.replace(/-?\d+(?:,\d+)+(?:\.\d+)?/g, commaNum);
    if (s.includes(',')) return err();
    s = s.replace(/π/g, 'PI').replace(/√/g, 'sqrt').replace(/\^/g, '**').replace(/(\d+(?:\.\d+)?)%/g, '($1/100)').replace(/\bln\(/g, 'LN(').replace(/\blog\(/g, 'LOG(');
    const ids = s.match(/[a-z]+/gi) || [];
    if (ids.some(x => !['PI', 'e', 'sqrt', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'LN', 'LOG', 'abs'].includes(x))) return err();
    try {
      const tr = f => x => f(deg ? x * Math.PI / 180 : x), ia = f => x => deg ? f(x) * 180 / Math.PI : f(x);
      const v = Function('PI', 'e', 'sqrt', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'LN', 'LOG', 'abs', '"use strict";return (' + s + ')')(Math.PI, Math.E, Math.sqrt, tr(Math.sin), tr(Math.cos), tr(Math.tan), ia(Math.asin), ia(Math.acos), ia(Math.atan), Math.log, Math.log10, Math.abs);
      if (!Number.isFinite(v)) return err(); big.textContent = fN(v, 10);
    } catch { err(); }
  };
  disp.addEventListener('keydown', e => { if (e.key === 'Enter') ev(); });
  disp.addEventListener('input', ev);
  const K = ['sin(', 'cos(', 'tan(', 'π', 'e', '(', ')', '√(', '^', '%', '7', '8', '9', '/', 'C', '4', '5', '6', '*', '⌫', '1', '2', '3', '-', '=', '0', '.', 'ln(', '+', 'log('];
  const keys = el('div', { class: 'keys' }, K.map(k => el('button', { type: 'button', 'aria-label': k, class: /^[0-9.]$/.test(k) ? 'num' : /^[+\-*/=]$/.test(k) ? 'op' : '', onclick: () => {
    if (k === 'C') { disp.value = ''; big.textContent = '0'; } else if (k === '⌫') { disp.value = disp.value.slice(0, -1); ev(); } else if (k === '=') ev(); else { disp.value += k; ev(); }
  } }, k)));
  const mode = el('button', { class: 'btn sm', type: 'button', onclick: e => { deg = !deg; e.target.textContent = deg ? 'DEG' : 'RAD'; ev(); } }, 'DEG');
  panel.append(disp, el('div', { class: 'actions' }, mode), keys, res);
}
