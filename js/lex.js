/*
 * lex.js — অভিধান-সহায়ক (স্ক্যান, ভয়েস, কোচ সবাই এটা ব্যবহার করে)
 *  LEX.segment(text)  → চীনা লেখাকে HSK শব্দে ভাগ করে (সবচেয়ে লম্বা মিল আগে)
 *  LEX.reverse(q)     → বাংলা/ইংরেজি অর্থ থেকে চীনা শব্দ খোঁজে
 *  LEX.addMy(list)    → "আমার শব্দ"-এ যোগ; HSK শব্দ হলে রিভিউ (SRS)-এ আজকের জন্য তোলে
 *  LEX.examples(h)    → বাক্যভান্ডার থেকে উদাহরণ
 * সব কাজ ডিভাইসের ভেতরে; কিছুই বাইরে যায় না।
 */
(function () {
  const A = () => window.APP;
  const CJK = /[㐀-鿿豈-﫿]/;
  const MAXW = 6, MAXMY = 2000;
  let M = null, CH = null, mlen = 0;
  function build() {
    if (M && mlen === (A() ? A().words().length : 0)) return;
    M = new Map(); CH = new Map();
    const add = (h, py, en, bn, l, src) => { if (!h || M.has(h)) return; const e = { h, py, en, bn, l, src }; M.set(h, e); if (h.length === 1) CH.set(h, e); };
    (A() ? A().words() : []).forEach(w => add(w[1], w[2], w[4], w[5], w[0], 'hsk'));
    (window.HSK2_WORDS || []).forEach(w => add(w[1], w[2], w[4], w[5], w[0], 'hsk2'));
    (window.HSK3_WORDS || []).forEach(r => add(r[1], r[2], r[3], r[4] || r[3], r[0], 'hsk3'));
    my().forEach(m => add(m.h, m.py, m.en, m.bn, 0, 'my'));
    mlen = A() ? A().words().length : 0;
  }
  // সব শব্দে পাওয়া একক অক্ষরের পিনইন (অজানা অক্ষরের জন্য)
  function charPy(c) { build(); if (CH.has(c)) return CH.get(c).py; for (const [h, e] of M) { const i = h.indexOf(c); if (i >= 0) { const s = String(e.py).split(/\s+/); if (s.length === h.length) return s[i]; } } return ''; }
  function segment(text) {
    build(); const out = []; const s = [...String(text || '').slice(0, 4000)];
    let i = 0, run = '';
    const flush = () => { if (run) { out.push({ t: run }); run = ''; } };
    while (i < s.length) {
      if (!CJK.test(s[i])) { run += s[i]; i++; continue; }
      flush(); let hit = null;
      for (let n = Math.min(MAXW, s.length - i); n >= 1; n--) { const h = s.slice(i, i + n).join(''); if (M.has(h)) { hit = M.get(h); break; } }
      if (hit) { out.push({ h: hit.h, w: hit }); i += [...hit.h].length; }
      else { out.push({ h: s[i], w: null, py: charPy(s[i]) }); i++; }
    }
    flush(); return out;
  }
  const norm = s => String(s || '').toLowerCase().normalize('NFC').replace(/[()（）\[\]"'“”‘’.,;:!?।]/g, ' ').replace(/\s+/g, ' ').trim();
  function reverse(q, max) {
    build(); q = norm(q); if (!q) return []; const res = [];
    for (const e of M.values()) {
      let best = 0;
      for (const g of [e.bn, e.en]) { if (!g) continue;
        for (let part of String(g).split(/[;；,،]/)) { part = norm(part).replace(/^to /, '');
          const qq = q.replace(/^to /, '');
          if (part === qq) best = Math.max(best, 100);
          else if ((' ' + part + ' ').includes(' ' + qq + ' ')) best = Math.max(best, 60 - Math.min(30, part.length - qq.length));
          else if (qq.length >= 3 && part.startsWith(qq)) best = Math.max(best, 30); } }
      if (best) res.push([best - (e.l || 7) - e.h.length, e]);
    }
    return res.sort((a, b) => b[0] - a[0]).slice(0, max || 8).map(r => r[1]);
  }
  // ---------- আমার শব্দ ----------
  function my() { try { const v = JSON.parse(localStorage.getItem('hsk_myWords') || '[]'); return Array.isArray(v) ? v.filter(x => x && typeof x.h === 'string' && x.h.length <= 12) : []; } catch (e) { return []; } }
  function saveMy(list) { try { localStorage.setItem('hsk_myWords', JSON.stringify(list.slice(-MAXMY))); } catch (e) {} M = null; }
  function addMy(items, src) {
    const list = my(), have = new Set(list.map(x => x.h)); let n = 0, srs = 0;
    const S = A() && A().srs();
    items.forEach(it => {
      const h = String(it.h || '').slice(0, 12); if (!h || !CJK.test(h)) return;
      if (!have.has(h)) { list.push({ h, py: String(it.py || '').slice(0, 60), bn: String(it.bn || '').slice(0, 120), en: String(it.en || '').slice(0, 120), src: src || '', t: Date.now() }); have.add(h); n++; }
      if (S && A().byH()[h] && !S[h]) { const d = A().dayNum(); S[h] = { n: 0, i: 0, e: 2.5, d, w: 0, s: 0 }; srs++; }
    });
    saveMy(list); if (srs) A().save(); return { n, srs };
  }
  function removeMy(h) { saveMy(my().filter(x => x.h !== h)); }
  function examples(h, max) { const S = window.HSK_SENTENCES || []; const out = []; for (const s of S) { const zh = s[1].join(''); if (zh.includes(h)) { out.push({ zh, py: s[2].join(' '), en: s[3].join(' '), bn: s[4], l: s[0] }); if (out.length >= (max || 2)) break; } } return out; }
  window.LEX = { segment, reverse, charPy, my, addMy, removeMy, examples, CJK, lookup: h => (build(), M.get(h) || null) };
})();
