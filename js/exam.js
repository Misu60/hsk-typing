/*
 * exam.js — HSK ১–৬ পূর্ণাঙ্গ পরীক্ষা (HSK 2.0-এর গঠন অনুযায়ী)
 *  - আসল পরীক্ষার মতো অংশ: শোনা (听力), পড়া (阅读), লেখা (书写, HSK ৩–৬)
 *  - প্রতিটা অংশ ১০০ নম্বর; HSK ১–২ মোট ২০০ (পাস ১২০), HSK ৩–৬ মোট ৩০০ (পাস ১৮০)
 *  - তিন ধাপ: সাধারণ · মোটামুটি কঠিন · একেবারে হার্ড
 *  - প্রশ্ন প্রতিবার নতুন করে তৈরি হয় এই অ্যাপের শব্দ আর বাক্য-ভান্ডার থেকে
 * আসল HSK-এর প্রশ্ন কপিরাইটযুক্ত, তাই এখানে নেই। এখানের সব প্রশ্ন অ্যাপের নিজের তথ্য থেকে বানানো অনুশীলন।
 */
(function () {
  const L = (bn, en) => (window.HSK_LANG === 'en' ? en : bn);
  const N = n => (window.HSK_LANG === 'en' ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fx = n => { try { window.FX && FX.play(n); } catch (e) {} };
  const EN = () => window.HSK_LANG === 'en';

  // ---------- আসল পরীক্ষার গঠন (HSK 2.0) ----------
  const FORMAT = {
    1: { L: 20, R: 20, W: 0, min: [15, 17, 0], total: 200, pass: 120, words: 150 },
    2: { L: 35, R: 25, W: 0, min: [25, 22, 0], total: 200, pass: 120, words: 300 },
    3: { L: 40, R: 30, W: 10, min: [35, 30, 15], total: 300, pass: 180, words: 600 },
    4: { L: 45, R: 40, W: 15, min: [30, 40, 25], total: 300, pass: 180, words: 1200 },
    5: { L: 45, R: 45, W: 10, min: [30, 45, 40], total: 300, pass: 180, words: 2500 },
    6: { L: 50, R: 50, W: 1, min: [35, 50, 45], total: 300, pass: 180, words: 5000 }
  };
  // HSK 3.0: শব্দসংখ্যা নতুন তালিকা থেকে গোনা হয়; প্রশ্নের অংশ-গঠন অনুশীলনের জন্য ২.০-এর মতোই রাখা (৭ = ৭–৯)
  const V3 = window.HSK_VER === 3, LVLS = window.HSK_LEVELS || [1, 2, 3, 4, 5, 6], LN = l => (l === 7 ? L('৭–৯', '7–9') : N(l));
  if (V3) { FORMAT[7] = { L: 50, R: 50, W: 1, min: [40, 60, 50], total: 300, pass: 180, words: 0 }; let c = 0; LVLS.forEach(l => { c += (window.HSK_WORDS || []).filter(w => w[0] === l).length; FORMAT[l] = Object.assign({}, FORMAT[l], { words: c }); }); }
  // কোন অংশে কোন ধরনের প্রশ্ন কত ভাগ
  const MIX = {
    1: { L: { lword: .5, ltf: .5 }, R: { rmean: .4, rtrans: .3, rfill: .3 } },
    2: { L: { lword: .3, ltf: .3, lwhich: .2, lsent: .2 }, R: { rmean: .2, rfill: .4, rtrans: .4 } },
    3: { L: { ltf: .3, lsent: .4, lwhich: .3 }, R: { rfill: .4, rtrans: .4, rword: .2 }, W: { worder: .5, wchar: .5 } },
    4: { L: { ltf: .25, lsent: .4, ldlg: .35 }, R: { rfill: .4, rpick: .3, rtrans: .3 }, W: { worder: 1 } },
    5: { L: { lsent: .4, ldlg: .6 }, R: { rfill: .4, rtrans: .3, rpick: .3 }, W: { worder: .8, wpara: .2 } },
    6: { L: { lsent: .4, ldlg: .6 }, R: { rpick: .4, rfill: .3, rtrans: .3 }, W: { wpara: 1 } }
  };
  MIX[7] = { L: { lsent: .3, ldlg: .7 }, R: { rpick: .4, rfill: .4, rtrans: .2 }, W: { wpara: 1 } };
  const TIERS = [
    { id: 0, ic: '🌱', bn: 'সাধারণ', en: 'Easy', part: .4, time: 1.4, plays: 99, py: true, next: 0,
      dbn: 'আসল পরীক্ষার ৪০% প্রশ্ন, বেশি সময়। অডিও যতবার খুশি শোনা যায়, পিনইন দেখা যায়।', den: '40% of the real number of questions with extra time. Replay audio freely; pinyin shown.' },
    { id: 1, ic: '🔥', bn: 'মোটামুটি কঠিন', en: 'Intermediate', part: .7, time: 1, plays: 2, py: null, next: 0,
      dbn: '৭০% প্রশ্ন, আসল হিসাবে সময়। অডিও দুবার, পিনইন শুধু HSK ১–২-তে (আসল পরীক্ষার মতো)। বিকল্পগুলো একই লেভেলের।', den: '70% of the questions, real-rate timing. Audio twice; pinyin only at HSK 1–2, as in the real test. Options from the same level.' },
    { id: 2, ic: '💀', bn: 'একেবারে হার্ড', en: 'Hard', part: 1, time: .85, plays: 1, py: false, next: .2,
      dbn: 'আসল পরীক্ষার পুরো প্রশ্নসংখ্যা, আসলের চেয়েও কম সময়। অডিও একবারই বাজে, কোনো পিনইন নেই, ২০% শব্দ পরের লেভেলের, বিকল্পগুলো দেখতে খুব কাছাকাছি।', den: 'Full real question count in less than the real time. Audio plays once, no pinyin, 20% next-level words, look-alike options.' }
  ];
  const SEC = { L: ['听力', 'শোনা', 'Listening', '🎧'], R: ['阅读', 'পড়া', 'Reading', '📖'], W: ['书写', 'লেখা', 'Writing', '✍️'] };

  // ---------- তথ্যভান্ডার ----------
  let DB = null;
  function build() {
    if (DB) return DB;
    const W = window.HSK_WORDS || [], WL = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] }, WSET = new Set(), SYLCH = {};
    W.forEach(w => { const o = { l: w[0], h: w[1], py: w[2], num: w[3], en: (w[4] || '').split(';')[0], bn: (w[5] || '').split(';')[0] || (w[4] || '').split(';')[0] }; if (WL[o.l]) WL[o.l].push(o); WSET.add(o.h);
      if ([...o.h].length === 1) { const s = o.num.replace(/[1-5]$/, ''); (SYLCH[s] = SYLCH[s] || []).push(o.h); } });
    const seg = zh => { const t = zh.replace(/[，。！？、；：,.!?“”"…（）()\s]/g, '|').split('|').filter(Boolean), out = []; t.forEach(p => { let i = 0; const c = [...p]; while (i < c.length) { let k = Math.min(4, c.length - i); while (k > 1 && !WSET.has(c.slice(i, i + k).join(''))) k--; out.push(c.slice(i, i + k).join('')); i += k; } }); return out; };
    const SL = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] }, DLG = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] }, PARA = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };
    const add = (l, o) => { if (!SL[l] || !o.zh || [...o.zh].length < 3) return; if (SL[l].some(x => x.zh === o.zh)) return; SL[l].push(o); };
    (window.HSK_SENTENCES || []).forEach(s => add(s[0], { zh: s[1].join(''), seg: s[1], py: s[2].join(' '), bn: s[4], en: s[3].join(' ') }));
    (window.HSK_GRAMMAR || []).forEach(g => g.eg.forEach(e => { const sg = e[0].split('/'); add(g.l, { zh: sg.join(''), seg: sg, py: e[1].split('/').join(' '), bn: e[2], en: null }); }));
    (window.HSK_STORIES || []).forEach(st => { const lines = st.lines.filter(x => x[1]);
      lines.forEach(x => add(st.l, { zh: x[1], seg: seg(x[1]), py: x[2], bn: x[3], en: null }));
      if (st.k === 'dialogue') for (let i = 0; i + 1 < lines.length; i++) if (lines[i][0] && lines[i + 1][0] && lines[i][0] !== lines[i + 1][0]) DLG[st.l].push({ a: { zh: lines[i][1], bn: lines[i][3], who: lines[i][0] }, b: { zh: lines[i + 1][1], bn: lines[i + 1][3], en: null, who: lines[i + 1][0] } });
      for (let i = 0; i + 4 <= lines.length; i += 2) PARA[st.l].push(lines.slice(i, i + (st.l >= 6 ? 5 : 4)).filter(Boolean).map(x => ({ zh: x[1], bn: x[3], who: x[0] }))); });
    (window.HSK_CHINA || []).forEach(c => { const lines = c.lines; lines.forEach(x => add(4, { zh: x[1], seg: seg(x[1]), py: x[2], bn: x[3], en: x[4] }));
      for (let i = 0; i + 1 < lines.length; i++) DLG[4].push({ a: { zh: lines[i][1], bn: lines[i][3], en: lines[i][4], who: lines[i][0] }, b: { zh: lines[i + 1][1], bn: lines[i + 1][3], en: lines[i + 1][4], who: lines[i + 1][0] } }); });
    return DB = { WL, WSET, SYLCH, SL, DLG, PARA };
  }
  const mean = o => (EN() ? o.en || o.bn : o.bn || o.en);
  const hasTr = o => EN() ? !!o.en : !!o.bn;
  // লেভেল l-এর বাক্য (দরকারে আশপাশের লেভেল থেকে)
  function sentPool(l, need, filt) {
    const { SL } = build(); let out = SL[l].filter(filt || (() => true));
    for (let d = 1; out.length < need && d < 7; d++) { [l - d, l + d].forEach(k => { if (SL[k]) out = out.concat(SL[k].filter(filt || (() => true))); }); }
    return shuf(out);
  }
  function wordPool(l, tier) { const { WL } = build(); let ws = WL[l].slice(); if (tier.next && WL[l + 1] && WL[l + 1].length) ws = ws.concat(shuf(WL[l + 1]).slice(0, Math.round(ws.length * tier.next))); return shuf(ws); }
  // ভুল বিকল্প বাছাই — ধাপ যত কঠিন, তত কাছাকাছি
  function distract(target, pool, k, tier, key) {
    let c = pool.filter(x => x !== target && key(x) !== key(target));
    if (tier.id === 2) { const len = [...target.h || ''].length, ch = new Set([...(target.h || '')]); const near = c.filter(x => x.h && ([...x.h].length === len) && ([...x.h].some(z => ch.has(z)) || (x.num || '')[0] === (target.num || '')[0])); if (near.length >= k) c = near.concat(c); }
    else if (tier.id === 1 && target.h) { const len = [...target.h].length; const same = c.filter(x => [...x.h].length === len); if (same.length >= k) c = same; }
    const out = []; const seen = new Set([key(target)]); for (const x of (tier.id === 2 ? c : shuf(c))) { if (seen.has(key(x))) continue; seen.add(key(x)); out.push(x); if (out.length >= k) break; } return out;
  }

  // ---------- প্রশ্ন তৈরি ----------
  function makeQ(type, l, tier, used) {
    const { WL, SYLCH, DLG, PARA } = build(), showPy = tier.py === true || (tier.py === null && l <= 2);
    const allW = () => { let p = WL[l]; if (tier.id === 0) p = p.concat(WL[Math.max(1, l - 1)]); return p; };
    const pickW = (f) => { const p = wordPool(l, tier).filter(w => !used.has('w' + w.h) && (!f || f(w))); const w = p[0]; if (w) used.add('w' + w.h); return w; };
    const pickS = (f) => { const p = sentPool(l, 4, s => !used.has('s' + s.zh) && (!f || f(s))); const s = p[0]; if (s) used.add('s' + s.zh); return s; };
    const uniq = (arr, k) => { const seen = new Set(), o = []; for (const x of arr) { const m = mean(x); if (!m || seen.has(m)) continue; seen.add(m); o.push(x); } return o; };
    const sentOpts = (s, f) => uniq(sentPool(l, 6, x => x.zh !== s.zh && hasTr(x) && mean(x) !== mean(s) && (!f || f(x)))).slice(0, 3);
    const fin = (q, opts, correct) => { const o = shuf(opts.map((t, i) => ({ t, ok: i === 0 }))); q.opts = o.map(x => x.t); q.ans = o.findIndex(x => x.ok); void correct; return q; };
    if (type === 'lword') { const w = pickW(); if (!w) return null; const d = distract(w, allW(), 3, tier, x => mean(x)); return fin({ type, audio: w.h, ask: L('যা শুনলে তার অর্থ কী?', 'What does the word you heard mean?'), exp: `${w.h} · ${w.py} · ${mean(w)}` }, [mean(w), ...d.map(mean)]); }
    if (type === 'rmean') { const w = pickW(); if (!w) return null; const d = distract(w, allW(), 3, tier, x => mean(x)); return fin({ type, show: w.h, showPy: showPy ? w.py : '', ask: L('এই শব্দের অর্থ কী?', 'What does this word mean?'), exp: `${w.h} · ${w.py} · ${mean(w)}` }, [mean(w), ...d.map(mean)]); }
    if (type === 'rword') { const w = pickW(); if (!w) return null; const d = distract(w, allW(), 3, tier, x => x.h); return fin({ type, showTr: mean(w), ask: L('এই অর্থের চীনা শব্দ কোনটা?', 'Which Chinese word has this meaning?'), zhOpts: 1, pyMap: showPy ? Object.fromEntries([w, ...d].map(x => [x.h, x.py])) : null, exp: `${w.h} · ${w.py} · ${mean(w)}` }, [w.h, ...d.map(x => x.h)]); }
    if (type === 'ltf') { const s = pickS(hasTr); if (!s) return null; const other = sentOpts(s)[0]; const yes = !other || Math.random() < .5, shown = yes ? mean(s) : mean(other);
      return { type, audio: s.zh, ask: L('শোনা বাক্যের অর্থ কি নিচের লেখার সাথে মেলে?', 'Does the sentence you heard match this meaning?'), showTr: shown, opts: [L('✓ মেলে', '✓ Matches'), L('✗ মেলে না', '✗ Doesn’t match')], ans: yes ? 0 : 1, exp: `${s.zh} · ${s.py} · ${mean(s)}` }; }
    if (type === 'lsent') { const s = pickS(hasTr); if (!s) return null; const o = sentOpts(s); if (o.length < 3) return null; return fin({ type, audio: s.zh, ask: L('কী শুনলে? সঠিক অর্থ বাছো।', 'What did you hear? Choose the meaning.'), exp: `${s.zh} · ${s.py} · ${mean(s)}` }, [mean(s), ...o.map(mean)]); }
    if (type === 'lwhich') { const s = pickS(x => x.seg && x.seg.some(t => [...t].length >= 2 && build().WSET.has(t))); if (!s) return null; const tw = shuf(s.seg.filter(t => [...t].length >= 2 && build().WSET.has(t)))[0];
      const tgt = WL[l].concat(WL[Math.max(1, l - 1)]).find(w => w.h === tw) || { h: tw, num: '' }; const d = distract(tgt, allW().filter(w => !s.zh.includes(w.h) && [...w.h].length >= 2), 3, tier, x => x.h);
      return fin({ type, audio: s.zh, ask: L('শোনা বাক্যে কোন শব্দটা ছিল?', 'Which word was in the sentence?'), zhOpts: 1, pyMap: showPy ? Object.fromEntries([tgt, ...d].map(x => [x.h, x.py || ''])) : null, exp: `${s.zh} · ${s.py} · ${mean(s)}` }, [tw, ...d.map(x => x.h)]); }
    if (type === 'ldlg') { let pool = []; for (let k = l; pool.length < 4 && k >= 1; k--) pool = pool.concat(DLG[k] || []); if (l >= 4) pool = pool.concat(DLG[4]); pool = shuf(pool.filter(d => !used.has('d' + d.b.zh) && (EN() ? d.b.en : d.b.bn))); const d = pool[0]; if (!d) return null; used.add('d' + d.b.zh);
      const others = uniq(shuf(pool.slice(1).map(x => x.b).filter(x => mean(x) !== mean(d.b)))).slice(0, 3); if (others.length < 3) return null;
      return fin({ type, audio: d.a.zh + '……' + d.b.zh, ask: L('কথোপকথনটা শোনো। দ্বিতীয় জন কী বলল?', 'Listen to the dialogue. What did the second person say?'), exp: `A: ${d.a.zh}<br>B: ${d.b.zh} · ${mean(d.b)}` }, [mean(d.b), ...others.map(mean)]); }
    if (type === 'rtrans') { const s = pickS(hasTr); if (!s) return null; const o = sentOpts(s); if (o.length < 3) return null; return fin({ type, show: s.zh, showPy: showPy ? s.py : '', ask: L('বাক্যটার সঠিক অর্থ কোনটা?', 'What does this sentence mean?'), exp: `${s.zh} · ${s.py} · ${mean(s)}` }, [mean(s), ...o.map(mean)]); }
    if (type === 'rfill') { const s = pickS(x => x.seg && x.seg.length >= 3 && x.seg.some(t => build().WSET.has(t))); if (!s) return null; const cand = s.seg.map((t, i) => [t, i]).filter(([t]) => build().WSET.has(t)); const [tw, ti] = shuf(cand)[0];
      const tgt = Object.values(WL).flat().find(w => w.h === tw) || { h: tw, num: '' }; const d = distract(tgt, allW().filter(w => !s.zh.includes(w.h)), 3, tier, x => x.h);
      const shown = s.seg.map((t, i) => i === ti ? '<u class="exBlank">（　　）</u>' : esc(t)).join('');
      return fin({ type, showHtml: shown, showPy: '', ask: L('ফাঁকা জায়গায় কোন শব্দটা বসবে?', 'Which word fills the blank?'), zhOpts: 1, pyMap: showPy ? Object.fromEntries([tgt, ...d].map(x => [x.h, x.py || ''])) : null, exp: `${s.zh} · ${s.py} · ${mean(s)}` }, [tw, ...d.map(x => x.h)]); }
    if (type === 'rpick') { const s = pickS(x => x.seg && x.seg.length >= 4 && x.seg.length <= 9); if (!s) return null; const right = s.seg.join(''), wrong = new Set();
      for (let t = 0; wrong.size < 3 && t < 40; t++) { const g = s.seg.slice(); const i = R(0, g.length - 1), j = R(0, g.length - 1); if (i === j) continue; const [x] = g.splice(i, 1); g.splice(j, 0, x); if (t % 3 === 0) { const a = R(0, g.length - 1), b = R(0, g.length - 1); [g[a], g[b]] = [g[b], g[a]]; } const str = g.join(''); if (str !== right) wrong.add(str); }
      if (wrong.size < 3) return null; return fin({ type, ask: L('কোন বাক্যটা ব্যাকরণ অনুযায়ী সঠিক?', 'Which sentence is grammatically correct?'), zhOpts: 1, exp: `${right} · ${s.py} · ${mean(s)}` }, [right, ...wrong]); }
    if (type === 'worder') { const s = pickS(x => x.seg && x.seg.length >= 3 && x.seg.length <= (l >= 5 ? 9 : 7)); if (!s) return null; let sh; do { sh = shuf(s.seg); } while (sh.join('') === s.seg.join('') && s.seg.length > 1);
      return { type, ask: L('শব্দগুলো ঠিক ক্রমে সাজিয়ে বাক্য বানাও।', 'Arrange the words into a correct sentence.'), tiles: sh, right: s.seg.join(''), showTr: tier.id === 0 ? mean(s) : '', exp: `${s.seg.join('')} · ${s.py} · ${mean(s)}` }; }
    if (type === 'wchar') { const w = pickW(x => [...x.h].length >= 2); if (!w) return null; const cs = [...w.h], k = R(0, cs.length - 1), nums = w.num.split(/\s+/), syl = (nums[k] || '').replace(/[1-5]$/, '');
      let d = shuf((SYLCH[syl] || []).filter(c => c !== cs[k])).slice(0, 3); if (d.length < 3) d = d.concat(shuf(Object.values(SYLCH).flat().filter(c => c !== cs[k] && !d.includes(c))).slice(0, 3 - d.length));
      return fin({ type, showHtml: cs.map((c, i) => i === k ? '<u class="exBlank">（　）</u>' : esc(c)).join(''), showPy: w.py, ask: L('পিনইন দেখে ঠিক অক্ষরটা বাছো।', 'Choose the right character for the pinyin.'), zhOpts: 1, exp: `${w.h} · ${w.py} · ${mean(w)}` }, [cs[k], ...d]); }
    if (type === 'wpara') { let pool = []; for (let k = l; k >= 1 && pool.length < 2; k--) pool = pool.concat(PARA[k]); pool = shuf(pool.filter(p => p.length >= 4 && !used.has('p' + p[0].zh))); const p = pool[0]; if (!p) return null; used.add('p' + p[0].zh);
      return { type, ask: L('বাক্যগুলো ঠিক ক্রমে সাজিয়ে অনুচ্ছেদ বানাও।', 'Put the sentences in order to form a passage.'), tiles: shuf(p.map(x => (x.who ? x.who + '：' : '') + x.zh)), right: p.map(x => (x.who ? x.who + '：' : '') + x.zh).join('|'), para: 1, exp: p.map(x => `${x.who ? x.who + '：' : ''}${x.zh} — ${x.bn}`).join('<br>') }; }
    return null;
  }
  function makeExam(l, tid) {
    const tier = TIERS[tid], F = FORMAT[l], used = new Set(), secs = [];
    ['L', 'R', 'W'].forEach(sec => {
      if (!F[sec]) return; let n = sec === 'W' && l >= 6 ? 1 : Math.max(3, Math.round(F[sec] * tier.part)); const mix = MIX[l][sec], types = [];
      Object.entries(mix).forEach(([t, f]) => { for (let i = 0; i < Math.round(n * f); i++) types.push(t); }); while (types.length < n) types.push(Object.keys(mix)[0]); types.length = n;
      const qs = []; const order = sec === 'L' || sec === 'R' ? types : types; // HSK-এর মতো ধরন অনুযায়ী অংশে অংশে
      for (const t of order) { let q = null; for (let k = 0; !q && k < 6; k++) q = makeQ(t, l, tier, used); if (!q) { const alts = Object.keys(mix).filter(x => x !== t); for (const a of alts) { q = makeQ(a, l, tier, used); if (q) break; } } if (!q && sec !== 'W') { q = makeQ(sec === 'L' ? 'lword' : 'rmean', l, tier, used); } if (q) { q.sec = sec; qs.push(q); } }
      const realMin = F.min[{ L: 0, R: 1, W: 2 }[sec]];
      // লেখার অংশে আসল পরীক্ষায় রচনা থাকে; এখানে সাজানোর কাজ, তাই প্রশ্নপ্রতি সময় ধরা হয়
      const mins = sec === 'W' ? qs.reduce((a, q) => a + (q.type === 'wpara' ? 6 : q.type === 'worder' ? 2 : 1.2), 0) * tier.time : realMin * (qs.length / (F[sec] || 1)) * tier.time;
      secs.push({ sec, qs, sec_time: Math.max(2, Math.round(mins)) });
    });
    return { l, tier, secs, ans: secs.map(s => s.qs.map(() => null)), plays: secs.map(s => s.qs.map(() => 0)), si: 0, qi: 0, t0: Date.now() };
  }

  // ---------- ভিউ ----------
  const V = () => document.getElementById('v-exam');
  let E = null, timer = 0, left = 0, sel = { l: +(localStorage.getItem('hsk_exL') || 1), t: +(localStorage.getItem('hsk_exT') || 0) };
  const hist = () => { try { return JSON.parse(localStorage.getItem('hsk_examHist') || '[]'); } catch (e) { return []; } };
  function show() { if (E && !E.done) return render(); home(); }
  function home() {
    clearInterval(timer); const v = V(); if (!v) return; const F = FORMAT[sel.l], T = TIERS[sel.t], H = hist();
    if (!LVLS.includes(sel.l)) sel.l = 1; const cnt = s => s === 'W' && sel.l >= 6 ? 1 : Math.max(3, Math.round(F[s] * T.part)), tot = cnt('L') + cnt('R') + (F.W ? cnt('W') : 0);
    v.innerHTML = `<h1>${L('HSK পরীক্ষা', 'HSK Exam')} <span class="zh" style="color:var(--red)">汉语水平考试</span></h1>
      <p class="sub">${V3 ? L('নতুন HSK ৩.০ শব্দতালিকা থেকে প্রশ্ন (লেভেল ১–৬ আর ৭–৯)। অংশগুলো শোনা, পড়া আর লেখা — গঠন ২.০-এর মতো রাখা হয়েছে, যাতে তুলনা সহজ হয়; প্রতিবার নতুন প্রশ্ন।', 'Questions from the new HSK 3.0 word list (levels 1–6 and 7–9), in listening, reading and writing sections laid out like 2.0 for easy comparison; new questions every time.') + ' ' : ''}${L('HSK ২.০-এর আসল গঠনে সাজানো পূর্ণাঙ্গ পরীক্ষা — শোনা, পড়া আর লেখা। প্রতিবার নতুন প্রশ্ন। প্রতিটা অংশ ১০০ নম্বর।', 'Full mock exams in the real HSK 2.0 format — listening, reading and writing. New questions every time. Each section is out of 100.')}</p>
      <div class="exLv">${LVLS.map(l => `<button data-l="${l}" class="${sel.l === l ? 'on' : ''}"><b>HSK ${LN(l)}</b><small>${N(FORMAT[l].words)} ${L('শব্দ', 'words')}</small></button>`).join('')}</div>
      <div class="exTier">${TIERS.map(t => `<button data-t="${t.id}" class="${sel.t === t.id ? 'on' : ''} t${t.id}"><span>${t.ic}</span><b>${L(t.bn, t.en)}</b><small>${L(t.dbn, t.den)}</small></button>`).join('')}</div>
      <div class="card exPlan"><b>HSK ${V3 ? '3.0 · ' : ''}${LN(sel.l)} · ${T.ic} ${L(T.bn, T.en)}</b>
        <div class="exSecs">${['L', 'R', 'W'].filter(s => F[s]).map(s => `<div><span>${SEC[s][3]}</span><b>${L(SEC[s][1], SEC[s][2])}</b><small class="zh">${SEC[s][0]}</small><em>${N(cnt(s))} ${L('প্রশ্ন', 'Q')}</em><small>${L('আসলে', 'real')}: ${N(F[s])}</small></div>`).join('')}</div>
        <p class="keys">${L(`মোট ${N(tot)}টা প্রশ্ন · পূর্ণমান ${N(F.total)} · পাস ${N(F.pass)} (৬০%)${sel.l >= 3 ? '' : ' · HSK ১–২-তে লেখার অংশ নেই'}${sel.l >= 6 ? ' · HSK ৬-এর আসল লেখা অংশ রচনা; এখানে তার বদলে অনুচ্ছেদ সাজানো (রচনা স্বয়ংক্রিয়ভাবে মূল্যায়ন করা যায় না)' : ''}`, `${tot} questions · out of ${F.total} · pass ${F.pass} (60%)${sel.l >= 3 ? '' : ' · no writing section at HSK 1–2'}${sel.l >= 6 ? ' · the real HSK 6 writing is an essay; here it is passage ordering, since essays can’t be auto-marked' : ''}`)}</p>
        ${window.HSK_MUTED ? `<p style="color:var(--red);font-weight:700">🔇 ${L('সাউন্ড বন্ধ আছে! শোনার অংশের জন্য ওপরের 🔇 বোতামে চেপে চালু করো।', 'Sound is muted! Turn it on (top 🔇 button) for the listening section.')}</p>` : ''}
        <button class="btn exGo" id="exGo">▶ ${L('পরীক্ষা শুরু করো', 'Start the exam')}</button></div>
      ${H.length ? `<div class="card"><b>📊 ${L('আগের ফলাফল', 'Past results')}</b><div class="exHist">${H.slice(0, 8).map(h => `<div><span>HSK ${h.v === 3 ? '3.0·' : ''}${LN(h.l)} ${TIERS[h.t].ic}</span><b style="color:${h.pass ? 'var(--ok)' : 'var(--red)'}">${N(h.s)}/${N(h.tot)}</b><small>${new Date(h.d).toLocaleDateString(EN() ? 'en-GB' : 'bn-BD')}</small></div>`).join('')}</div></div>` : ''}
      <p class="keys">${L('ℹ️ আসল HSK-এর প্রশ্ন কপিরাইটযুক্ত, তাই এখানে নেই। এগুলো অ্যাপের শব্দ আর বাক্য-ভান্ডার থেকে বানানো অনুশীলন-প্রশ্ন; গঠন, সময় আর নম্বর আসল পরীক্ষার মতো। আসল নমুনা প্রশ্নপত্র পাওয়া যায় chinesetest.cn-এ। নতুন HSK ৩.০ পরীক্ষার গঠন আলাদা।', 'ℹ️ Real HSK papers are copyrighted, so these are practice questions generated from the app’s word and sentence bank, in the real structure, timing and scoring. Official sample papers are at chinesetest.cn. The new HSK 3.0 test has a different format.')}</p>`;
    v.querySelector('.exLv').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; sel.l = +b.dataset.l; localStorage.setItem('hsk_exL', sel.l); fx('tick'); home(); };
    v.querySelector('.exTier').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; sel.t = +b.dataset.t; localStorage.setItem('hsk_exT', sel.t); fx('tick'); home(); };
    v.querySelector('#exGo').onclick = () => { E = makeExam(sel.l, sel.t); fx('on'); intro(); };
  }
  function intro() {
    const v = V(), S = E.secs[E.si], s = SEC[S.sec]; clearInterval(timer); scrollTo(0, 0);
    v.innerHTML = `<div class="card exIntro"><div class="exBigIc">${s[3]}</div><div class="zh" style="font-size:30px">${s[0]}</div><h2>${L(`অংশ ${N(E.si + 1)}: ${s[1]}`, `Part ${E.si + 1}: ${s[2]}`)}</h2><p>${L(`${N(S.qs.length)}টা প্রশ্ন · সময় ${N(S.sec_time)} মিনিট`, `${S.qs.length} questions · ${S.sec_time} minutes`)}</p>
      <p class="keys">${S.sec === 'L' ? (E.tier.plays === 1 ? L('⚠️ প্রতিটা অডিও একবারই বাজবে — মন দিয়ে শোনো। এই অংশে আগের প্রশ্নে ফেরা যায় না।', '⚠️ Each recording plays once only. You can’t go back in this part.') : E.tier.plays === 2 ? L('প্রতিটা অডিও দুবার শোনা যাবে। আগের প্রশ্নে ফেরা যায় না।', 'Each recording can be played twice. No going back.') : L('অডিও যতবার খুশি শোনো।', 'Replay as often as you like.')) : L('এই অংশে নিচের নম্বরে চেপে যেকোনো প্রশ্নে যাওয়া যায়।', 'Use the numbers below to jump between questions in this part.')}</p>
      <button class="btn exGo" id="exBeg">${L('শুরু করো', 'Begin')} ▶</button></div>`;
    v.querySelector('#exBeg').onclick = () => { left = S.sec_time * 60; E.qi = 0; startTimer(); render(); };
  }
  function startTimer() { clearInterval(timer); timer = setInterval(() => { if (!V() || !V().isConnected || location.hash !== '#exam') { return; } left--; const t = V().querySelector('#exClock'); if (t) { t.textContent = fmt(left); t.classList.toggle('low', left <= 60); } if (left <= 0) { clearInterval(timer); fx('off'); nextSec(true); } }, 1000); }
  const fmt = s => N(String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0') + ':' + String(Math.max(0, s) % 60).padStart(2, '0'));
  function render() {
    if (E._last !== E.si + '-' + E.qi) { E._last = E.si + '-' + E.qi; scrollTo(0, 0); }
    const v = V(), S = E.secs[E.si], q = S.qs[E.qi], a = E.ans[E.si][E.qi], showPy = E.tier.py === true || (E.tier.py === null && E.l <= 2);
    const done = E.ans[E.si].filter(x => x !== null).length;
    let body = '';
    if (q.audio) { const pl = E.plays[E.si][E.qi], canPlay = pl < E.tier.plays; body += `<div class="exAudio"><button class="exPlay ${canPlay ? '' : 'off'}" id="exPlay" ${canPlay ? '' : 'disabled'}>${canPlay ? '🔊' : '🔇'}</button><span class="keys">${E.tier.plays >= 99 ? L('যতবার খুশি শোনো', 'Replay freely') : L(`শোনা বাকি: ${N(Math.max(0, E.tier.plays - pl))} বার`, `Plays left: ${Math.max(0, E.tier.plays - pl)}`)}${showPy && E.tier.id === 0 && pl > 0 ? `<br><span class="exPyHint">${esc(VOICE.pinyinOf ? (VOICE.pinyinOf(q.audio.replace(/……/g, '')) || []).join(' ') : '')}</span>` : ''}</span></div>`; }
    if (q.show) body += `<div class="zh exShow">${esc(q.show)}</div>`;
    if (q.showHtml) body += `<div class="zh exShow">${q.showHtml}</div>`;
    if (q.showPy) body += `<div class="exPy">${esc(q.showPy)}</div>`;
    if (q.showTr) body += `<div class="exTr">${esc(q.showTr)}</div>`;
    body += `<p class="exAsk">${q.ask}</p>`;
    if (q.tiles) { const cur = a || []; body += `<div class="exSlot ${q.para ? 'para' : ''}">${cur.map((t, i) => `<button class="zh" data-r="${i}">${esc(q.tiles[t])}</button>`).join('') || `<span class="keys">${L('নিচের টুকরোগুলোয় ক্রমানুসারে চাপো ↓', 'Tap the pieces below in order ↓')}</span>`}</div><div class="exTiles ${q.para ? 'para' : ''}">${q.tiles.map((t, i) => `<button class="zh" data-k="${i}" ${cur.includes(i) ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>`; }
    else body += `<div class="exOpts ${q.zhOpts ? 'zhO' : ''}">${q.opts.map((o, i) => `<button data-o="${i}" class="${a === i ? 'on' : ''}"><span class="exLet">${'ABCD'[i]}</span><span class="${q.zhOpts ? 'zh' : ''}">${esc(o)}${q.pyMap && q.pyMap[o] ? `<small>${esc(q.pyMap[o])}</small>` : ''}</span></button>`).join('')}</div>`;
    const canBack = S.sec !== 'L';
    v.innerHTML = `<div class="exTop"><span><b>${SEC[S.sec][3]} ${L(SEC[S.sec][1], SEC[S.sec][2])}</b> · HSK ${LN(E.l)} ${E.tier.ic}</span><span id="exClock" class="exClock">${fmt(left)}</span></div>
      <div class="exProg"><i style="width:${done / S.qs.length * 100}%"></i></div>
      <div class="card exQ" data-nosay><div class="keys">${L('প্রশ্ন', 'Question')} ${N(E.qi + 1)} / ${N(S.qs.length)}</div>${body}</div>
      <div class="exNav">${canBack ? `<button class="btn" id="exPrev" ${E.qi ? '' : 'disabled'}>← ${L('আগের', 'Back')}</button>` : '<span></span>'}<button class="btn" id="exNext" style="background:var(--ink);color:var(--bg)">${E.qi < S.qs.length - 1 ? L('পরের', 'Next') + ' →' : (E.si < E.secs.length - 1 ? L('পরের অংশ', 'Next part') + ' ⏭' : L('জমা দাও', 'Submit') + ' ✓')}</button></div>
      ${canBack ? `<div class="exGrid">${S.qs.map((_, i) => `<button data-j="${i}" class="${i === E.qi ? 'cur' : ''} ${E.ans[E.si][i] !== null ? 'done' : ''}">${N(i + 1)}</button>`).join('')}</div>` : ''}
      <button class="exQuit" id="exQuit">✕ ${L('পরীক্ষা বাতিল', 'Quit exam')}</button>`;
    const play = () => { const pl = E.plays[E.si][E.qi]; if (pl >= E.tier.plays) return; E.plays[E.si][E.qi]++; const b = v.querySelector('#exPlay'); if (b) b.classList.add('playing'); const parts = q.audio.split('……'); const go = (i) => { if (i >= parts.length) { render(); return; } VOICE.speak(parts[i], 'zh-CN', E.tier.id === 2 ? 1 : .85, () => setTimeout(() => go(i + 1), 650)); }; go(0); };
    if (q.audio) { v.querySelector('#exPlay').onclick = play; if (E.plays[E.si][E.qi] === 0) setTimeout(() => { if (V().querySelector('#exPlay') && E.plays[E.si][E.qi] === 0) play(); }, 450); }
    const optBox = v.querySelector('.exOpts'); if (optBox) optBox.onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; E.ans[E.si][E.qi] = +b.dataset.o; fx('tick'); optBox.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); v.querySelector('.exProg i').style.width = (E.ans[E.si].filter(x => x !== null).length / S.qs.length * 100) + '%'; const g = v.querySelector(`.exGrid [data-j="${E.qi}"]`); if (g) g.classList.add('done'); };
    const tl = v.querySelector('.exTiles'); if (tl) { tl.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const cur = E.ans[E.si][E.qi] || []; cur.push(+b.dataset.k); E.ans[E.si][E.qi] = cur; fx('pop'); render(); }; v.querySelector('.exSlot').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; const cur = E.ans[E.si][E.qi] || []; cur.splice(+b.dataset.r, 1); E.ans[E.si][E.qi] = cur.length ? cur : null; fx('tick'); render(); }; }
    v.querySelector('#exNext').onclick = () => { try { VOICE.cancel && VOICE.cancel(); } catch (e) {} if (E.qi < S.qs.length - 1) { E.qi++; render(); } else { const miss = E.ans[E.si].filter(x => x === null).length; if (miss && !confirm(L(`${N(miss)}টা প্রশ্নের উত্তর দাওনি। পরের অংশে যাবে?`, `${miss} unanswered. Continue?`))) return; nextSec(); } };
    const pv = v.querySelector('#exPrev'); if (pv) pv.onclick = () => { if (E.qi) { E.qi--; render(); } };
    const gr = v.querySelector('.exGrid'); if (gr) gr.onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return; E.qi = +b.dataset.j; render(); };
    v.querySelector('#exQuit').onclick = () => { if (confirm(L('পরীক্ষা বাতিল করবে? এই পরীক্ষার উত্তর মুছে যাবে।', 'Quit? This attempt will be lost.'))) { clearInterval(timer); E = null; try { VOICE.cancel(); } catch (e) {} home(); } };
  }
  function nextSec(timeout) { try { VOICE.cancel && VOICE.cancel(); } catch (e) {} if (timeout) alert(L('⏰ এই অংশের সময় শেষ!', '⏰ Time is up for this part!')); if (E.si < E.secs.length - 1) { E.si++; intro(); } else finish(); }
  function correct(q, a) { if (a === null || a === undefined) return false; if (q.tiles) return (q.para ? a.map(i => q.tiles[i]).join('|') : a.map(i => q.tiles[i]).join('')) === q.right && a.length === q.tiles.length; return a === q.ans; }
  function finish() {
    clearInterval(timer); E.done = true; const F = FORMAT[E.l];
    const sc = E.secs.map((S, si) => { const c = S.qs.filter((q, i) => correct(q, E.ans[si][i])).length; return { sec: S.sec, c, n: S.qs.length, s: Math.round(c / S.qs.length * 100) }; });
    const tot = sc.reduce((a, x) => a + x.s, 0), pass = tot >= F.pass;
    const H = hist(); H.unshift({ v: V3 ? 3 : 2, l: E.l, t: E.tier.id, s: tot, tot: F.total, pass, d: Date.now() }); try { localStorage.setItem('hsk_examHist', JSON.stringify(H.slice(0, 30))); } catch (e) {}
    const v = V(); fx(pass ? 'win' : 'off'); scrollTo(0, 0);
    const weak = sc.slice().sort((a, b) => a.s - b.s)[0];
    v.innerHTML = `<div class="card exCert ${pass ? 'pass' : 'fail'}"><div class="exSeal zh">${pass ? '合格' : '加油'}</div><h2>HSK ${LN(E.l)} · ${E.tier.ic} ${L(E.tier.bn, E.tier.en)}</h2>
      <div class="exScore"><b>${N(tot)}</b><span>/ ${N(F.total)}</span></div><p style="font-size:20px;font-weight:700;color:${pass ? 'var(--ok)' : 'var(--red)'}">${pass ? L('🎉 পাস! অভিনন্দন!', '🎉 Passed! Congratulations!') : L(`পাসের জন্য দরকার ${N(F.pass)} — আর ${N(F.pass - tot)} নম্বর!`, `Pass mark is ${F.pass} — ${F.pass - tot} more to go!`)}</p>
      <div class="exBars">${sc.map(x => `<div><span>${SEC[x.sec][3]} ${L(SEC[x.sec][1], SEC[x.sec][2])}</span><i><b style="width:${x.s}%;background:${x.s >= 60 ? 'var(--ok)' : 'var(--red)'}"></b></i><em>${N(x.s)}/১০০</em><small>${N(x.c)}/${N(x.n)} ${L('ঠিক', 'correct')}</small></div>`.replace('/১০০', EN() ? '/100' : '/১০০')).join('')}</div>
      <p class="keys">💡 ${L(`সবচেয়ে দুর্বল অংশ: ${SEC[weak.sec][1]}। ${weak.sec === 'L' ? '“শেখো → পিনইন ও টোন” আর “গল্প ও কথোপকথন”-এ শ্যাডোয়িং করো।' : weak.sec === 'R' ? '“শেখো → গ্রামার” আর “অনুশীলন → বাক্য অনুশীলন” করো।' : '“অনুশীলন → বাক্য অনুশীলন”-এর খণ্ড সাজাও অংশ আর “টাইপিং → লিখে শেখো” করো।'}`, `Weakest part: ${SEC[weak.sec][2]}. ${weak.sec === 'L' ? 'Practise “Learn → Pinyin & tones” and shadow the stories.' : weak.sec === 'R' ? 'Work through “Learn → Grammar” and sentence practice.' : 'Use sentence ordering practice and “Typing → Write”.'}`)}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn exGo" id="exAgain">🔁 ${L('আবার নতুন প্রশ্নে', 'Try a new paper')}</button><button class="btn" id="exHome">${L('লেভেল বদলাও', 'Change level')}</button></div></div>
      <h3>${L('📝 উত্তর মিলিয়ে দেখো', '📝 Review your answers')}</h3><div class="exRev">${E.secs.map((S, si) => `<h4>${SEC[S.sec][3]} ${L(SEC[S.sec][1], SEC[S.sec][2])}</h4>` + S.qs.map((q, i) => { const a = E.ans[si][i], ok = correct(q, a);
        const mine = a === null ? L('উত্তর দেওয়া হয়নি', 'not answered') : q.tiles ? a.map(k => q.tiles[k]).join(q.para ? ' / ' : ' ') : q.opts[a]; const right = q.tiles ? q.right.split('|').join(q.para ? ' / ' : '') : q.opts[q.ans];
        return `<details class="exR ${ok ? 'ok' : 'no'}"><summary><span>${ok ? '✅' : '❌'} ${N(i + 1)}.</span> ${q.ask}</summary>${q.audio ? `<button class="btn" data-say="${esc(q.audio.replace(/……/g, '。'))}">🔊</button>` : ''}${!ok ? `<p>${L('তোমার উত্তর', 'Yours')}: <span class="zh">${esc(mine)}</span></p>` : ''}<p>${L('সঠিক', 'Correct')}: <b class="zh">${esc(right)}</b></p><p class="keys zh">${q.exp}</p></details>`; }).join('')).join('')}</div>`;
    v.querySelector('#exAgain').onclick = () => { E = makeExam(E.l, E.tier.id); intro(); };
    v.querySelector('#exHome').onclick = () => { E = null; home(); };
    v.querySelector('.exRev').onclick = e => { const b = e.target.closest('[data-say]'); if (b) { e.preventDefault(); VOICE.speak(b.dataset.say, 'zh-CN', .85); } };
    if (pass) try { FX.react && FX.react('win'); } catch (e) {}
  }
  window.MORE_VIEWS = Object.assign(window.MORE_VIEWS || {}, { exam: show });
  window.HSK_EXAM = { makeExam, FORMAT };
})();
