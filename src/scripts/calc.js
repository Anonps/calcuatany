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
const L = x => (Array.isArray(x) ? x[0] : x);
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1800); };

if (c.sci) sci($('#sci')); else tool();

function tool() {
  const form = $('#form'), out = $('#out'), hist = $('#hist');
  const fields = [...form.querySelectorAll('.f')].map(w => ({ w, i: $('[data-k]', w), id: w.dataset.f }));
  const meta = {};
  (c.conv ? [] : c.fields).forEach(f => meta[f.id] = f);
  if (c.conv) { meta.val = { t: 'number', min: -1e15, max: 1e15 }; }
  const params = new URLSearchParams(location.search);
  let last = null, curCat = null;

  const read = () => {
    const v = {}; let ok = true;
    fields.forEach(({ w, i, id: k }) => {
      const f = meta[k] || { t: i.tagName === 'SELECT' ? 'select' : i.type };
      let val = i.value, msg = '';
      if (f.t === 'number') {
        const n = Number(val.replace(/,/g, ''));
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
    curCat = cat;
    const o = convOpts(cat);
    ['from', 'to'].forEach((k, j) => { const s = $(`[data-k=${k}]`, form); s.replaceChildren(...o.map(x => el('option', { value: x[0] }, x[1]))); s.value = o[Math.min(j, o.length - 1)][0]; });
  };
  const upd = () => {
    sync();
    const v = read(); out.replaceChildren(); last = null;
    if (!v) return;
    const r = c.conv ? convRun(v) : c.run(v);
    if (r.error) { out.append(el('p', { class: 'msg', role: 'alert' }, L(r.error))); return; }
    last = r;
    const res = el('div', { class: 'result' }, el('small', {}, L(r.main[0])), el('div', { class: 'big' }, r.main[1]));
    if (r.rows) res.append(el('div', { class: 'rows' }, r.rows.map(x => el('div', {}, el('small', {}, L(x[0])), el('b', {}, String(x[1]))))));
    out.append(res);
    if (r.table) out.append(el('details', {}, el('summary', {}, 'Detailed schedule'), el('div', { class: 'tablewrap' }, el('table', {}, el('thead', {}, el('tr', {}, r.table.head.map(h => el('th', { scope: 'col' }, h)))), el('tbody', {}, r.table.rows.map(row => el('tr', {}, row.map(x => el('td', {}, String(x)))))))))); 
  };
  const drawHist = () => {
    const h = LS.get('hist', []).filter(x => x.id === id); hist.replaceChildren();
    if (!h.length) return;
    hist.append(el('b', {}, 'Recent results'), el('ul', {}, h.map(x => el('li', {}, el('span', {}, new Date(x.ts).toLocaleString('en')), el('b', {}, x.r)))),
      el('button', { class: 'btn sm', type: 'button', style: 'margin-top:.6rem', onclick: () => { LS.set('hist', LS.get('hist', []).filter(x => x.id !== id)); drawHist(); } }, 'Clear'));
  };
  const defaults = {}; fields.forEach(({ i, id: k }) => defaults[k] = i.value);
  fields.forEach(({ i, id: k }) => { if (params.has(k)) i.value = params.get(k); i.addEventListener('input', upd); });
  sync(); fields.forEach(({ i, id: k }) => { if (params.has(k)) i.value = params.get(k); });

  $('#save').onclick = () => { if (!last) return; const h = LS.get('hist', []); h.unshift({ id, r: last.main[1], ts: Date.now() }); LS.set('hist', h.slice(0, 20)); toast('Saved'); drawHist(); };
  $('#share').onclick = async () => {
    const p = new URLSearchParams(); fields.forEach(({ i, id: k }) => p.set(k, i.value));
    const u = location.origin + location.pathname + '?' + p;
    try { if (navigator.share) await navigator.share({ title: document.title, url: u }); else { await navigator.clipboard.writeText(u); toast('Link copied'); } } catch {}
  };
  $('#reset').onclick = () => { fields.forEach(({ i, id: k }) => i.value = defaults[k]); curCat = null; upd(); };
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
