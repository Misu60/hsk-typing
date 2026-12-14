/*
 * plan.js — দৈনিক শব্দ-লক্ষ্য (#plan)
 *  - লেভেল আর দিনে কটা শব্দ বাছো; পুরো লেভেল দিন-দিন ভাগ হয়ে যায়।
 *  - প্রতিদিন তিন ধাপ: ① দেখো ও শোনো → ② টাইপ করো → ③ ছোট পরীক্ষা (আজকের শব্দ + আগের দিনের কয়েকটা রিভিশন)।
 *  - পরীক্ষায় ৭০% পেলে দিনটা শেষ হয়; ফল SRS-এ যায়, তাই পরে রিভিউতেও শব্দগুলো ফিরে আসে।
 *  - কোনো দিন বাদ গেলে পরিকল্পনা পিছিয়ে যায় না — যেখানে থেমেছ সেখান থেকেই শুরু।
 * সব তথ্য শুধু এই ডিভাইসের localStorage-এ।
 */
(function () {
  const $ = s => document.querySelector(s);
  const A = () => window.APP;
  const EN = () => window.HSK_LANG === 'en';
  const L = (bn, en) => (EN() ? en : bn);
  const N = n => (EN() ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const get = (k, d) => { try { const v = localStorage.getItem('hsk_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem('hsk_' + k, JSON.stringify(v)); } catch (e) {} };
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const fx = n => { try { window.FX && FX.play(n); } catch (e) {} };
  const LVN = l => (window.HSK_LVN ? window.HSK_LVN(l) : N(l));
  const VER = () => window.HSK_VER || 2;
  const mean = w => (EN() ? w[4] : w[5] || w[4]).split(/[;；]/)[0].trim();
  const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ü|u:/g, 'v').replace(/[^a-z]/g, '');

  let cfg = get('planCfg', { l: 1, n: 10 });
  const key = () => `plan_${VER()}_${cfg.l}_${cfg.n}`;
  let P = null, step = 0, S = null;
  function load() { if (!(window.HSK_LEVELS || [1, 2, 3, 4, 5, 6]).includes(cfg.l)) cfg.l = 1; P = get(key(), { done: {} }); }
  const words = () => (A() ? A().words() : []).filter(w => w[0] === cfg.l);
  const days = () => { const ws = words(), out = []; for (let i = 0; i < ws.length; i += cfg.n) out.push(ws.slice(i, i + cfg.n)); return out; };
  const curIdx = () => { const D = days(); for (let i = 0; i < D.length; i++) if (!P.done[i]) return i; return D.length; };
  const doneToday = () => Object.values(P.done).filter(d => d === today()).length;
  function streak() { const set = new Set(Object.values(P.done)); let n = 0; const d = new Date(); if (!set.has(today())) d.setDate(d.getDate() - 1);
    for (;;) { const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (set.has(k)) { n++; d.setDate(d.getDate() - 1); } else break; } return n; }

  function show() { load(); render(); }
  function render() {
    const v = $('#v-plan'); if (!v) return; const D = days(), ci = curIdx(), dn = Object.keys(P.done).length, left = D.length - dn;
    const fin = new Date(); fin.setDate(fin.getDate() + Math.max(0, left - (doneToday() ? 0 : 1)));
    const lvls = window.HSK_LEVELS || [1, 2, 3, 4, 5, 6];
    v.innerHTML = `<h1>${L('দৈনিক লক্ষ্য', 'Daily target')} <span class="zh" style="color:var(--red)">每日计划</span></h1>
      <p class="sub">${L('প্রতিদিন অল্প অল্প নতুন শব্দ: দেখো-শোনো, টাইপ করো, তারপর ছোট পরীক্ষা। কোনো দিন বাদ গেলেও সমস্যা নেই — যেখানে থেমেছিলে সেখান থেকেই চলবে।', 'A few new words every day: look and listen, type, then a short test. Miss a day? No problem — you continue where you stopped.')}</p>
      <div class="plSet card">
        <label>${L('তালিকা', 'List')}<button class="btn sm" id="plVer">HSK ${VER() === 3 ? '3.0' : '2.0'} ⇄</button></label>
        <label>${L('লেভেল', 'Level')}<select id="plLv">${lvls.map(l => `<option value="${l}" ${l === cfg.l ? 'selected' : ''}>HSK ${LVN(l)}</option>`).join('')}</select></label>
        <label>${L('দিনে শব্দ', 'Words/day')}<select id="plN">${[5, 8, 10, 15, 20, 30].map(n => `<option value="${n}" ${n === cfg.n ? 'selected' : ''}>${N(n)}</option>`).join('')}</select></label>
      </div>
      <div class="plStats">
        <div><b>${N(dn)}/${N(D.length)}</b><span>${L('দিন শেষ', 'days done')}</span></div>
        <div><b>${N(Math.min(dn * cfg.n, words().length))}</b><span>${L('শব্দ শেখা', 'words learned')}</span></div>
        <div><b>🔥 ${N(streak())}</b><span>${L('টানা দিন', 'day streak')}</span></div>
        <div><b>${left ? fin.toLocaleDateString(EN() ? 'en-GB' : 'bn-BD', { day: 'numeric', month: 'short' }) : '🏁'}</b><span>${L('শেষ হবে (রোজ করলে)', 'finish date (daily)')}</span></div>
      </div>
      <div id="plToday"></div>
      <h2>${L('দিনের ছক', 'Day map')}</h2>
      <div class="plCal">${D.map((d, i) => `<button data-d="${i}" class="${P.done[i] ? 'ok' : i === ci ? 'cur' : ''}" title="${esc(d.map(w => w[1]).join(' '))}">${N(i + 1)}</button>`).join('')}</div>
      <p class="keys">${L('সবুজ = শেষ, লাল ফ্রেম = আজকের দিন। শেষ হওয়া যেকোনো দিনে চাপলে সেই শব্দগুলো আবার দেখা যায়।', 'Green = done, red frame = today. Tap any finished day to revisit its words.')}</p>`;
    $('#plVer').onclick = () => { const b = document.getElementById('verBtn'); if (b) b.click(); };
    $('#plLv').onchange = e => { cfg.l = +e.target.value; put('planCfg', cfg); step = 0; S = null; show(); };
    $('#plN').onchange = e => { cfg.n = +e.target.value; put('planCfg', cfg); step = 0; S = null; show(); };
    v.querySelector('.plCal').onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; const i = +b.dataset.d; if (i > ci) return A().react && A().react(false, true); open(i); };
    if (!S || S.i !== ci) open(ci, true); else today_();
  }
  // অসম্পূর্ণ দিনের অগ্রগতি জমা রাখা — কাল খুললে ঠিক সেখান থেকে শুরু
  function savePart() { if (!S || S.view) return; P.part = { i: S.i, step, done: S.t ? S.t.q.slice(0, S.t.i).map(w => w[1]) : [], date: today() }; P.last = today(); put(key(), P); }
  function open(i, quiet) { const D = days(); S = { i, ws: D[i] || [], view: i !== curIdx() }; step = 0;
    if (!S.view && P.part && P.part.i === i) { step = Math.min(2, P.part.step || 0); if (step >= 1) { const done = new Set(P.part.done || []); const a = S.ws.filter(w => done.has(w[1])); S.t = { q: a.concat(shuf(S.ws.filter(w => !done.has(w[1])))), i: a.length, ok: a.length, miss: 0, wrong: 0 }; } S.resumed = P.part.date !== today(); }
    today_(); if (!quiet) $('#plToday').scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  // ---------- আজকের কাজ ----------
  function today_() {
    const box = $('#plToday'); if (!box) return; const D = days();
    if (!S.ws.length) { box.innerHTML = `<div class="card plDone"><div class="zh plBig">🏆</div><h2>${L('পুরো লেভেল শেষ!', 'Whole level finished!')}</h2><p>${L('এবার পরের লেভেল বাছো, অথবা রিভিউ (SRS) চালিয়ে যাও।', 'Pick the next level, or keep up your SRS reviews.')}</p><a class="btn pri" href="#review" style="text-decoration:none;display:inline-grid;place-items:center">${L('রিভিউতে যাও', 'Go to review')}</a></div>`; return; }
    if (!S.view && doneToday() && step === 0 && !S.go) {
      box.innerHTML = `<div class="card plDone"><div class="zh plBig">好!</div><h2>${L('আজকের লক্ষ্য পূরণ হয়েছে 🎉', 'Today’s target is done 🎉')}</h2><p>${L(`কাল আবার দিন ${N(S.i + 1)} থেকে। চাইলে এখনই পরের দিনটাও করে ফেলতে পারো।`, `Tomorrow continues with day ${S.i + 1}. You can also do the next day now.`)}</p><button class="btn pri" id="plMore">${L('আরেকটা দিন এগিয়ে যাও →', 'Do one more day →')}</button></div>`;
      $('#plMore').onclick = () => { S.go = 1; today_(); }; return;
    }
    const steps = [L('① দেখো ও শোনো', '① Look & listen'), L('② টাইপ করো', '② Type'), L('③ ছোট পরীক্ষা', '③ Mini test')];
    box.innerHTML = `<div class="card plCard"><div class="meta"><b>${L('দিন', 'Day')} ${N(S.i + 1)} / ${N(D.length)} · HSK ${LVN(cfg.l)} · ${N(S.ws.length)} ${L('শব্দ', 'words')}${S.view ? ' · ' + L('আবার দেখা', 'revisit') : ''}</b></div>
      ${S.resumed ? `<p class="plResume">↩️ ${L(`আগের দিনের অসম্পূর্ণ লক্ষ্য — যেখানে থেমেছিলে সেখান থেকে (${N((P.part && P.part.done || []).length)}/${N(S.ws.length)} শব্দ টাইপ হয়েছিল)।`, `Unfinished target from before — continuing where you stopped (${(P.part && P.part.done || []).length}/${S.ws.length} words typed).`)}</p>` : ''}
      <div class="plSteps">${steps.map((t, k) => `<button data-s="${k}" class="${k === step ? 'on' : ''} ${k < step ? 'ok' : ''}">${t}</button>`).join('')}</div><div id="plBody"></div></div>`;
    box.querySelector('.plSteps').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; const k = +b.dataset.s; if (k <= step || S.view) { step = k; today_(); } };
    [look, type, test][step]();
  }
  function look() {
    const b = $('#plBody');
    b.innerHTML = `<div class="bar"><button class="btn" id="plAll">🔊 ${L('সব শোনো', 'Play all')}</button><span class="keys">${L('প্রতিটা কার্ডে চাপলে শোনা যায় আর বিস্তারিত খোলে।', 'Tap a card to hear it and open details.')}</span></div>
      <div class="plWords">${S.ws.map(w => `<button class="plW" data-h="${esc(w[1])}"><b class="zh">${esc(w[1])}</b><span class="py">${A().colorPy(w[2])}</span><small>${esc(mean(w))}</small></button>`).join('')}</div>
      <button class="btn pri" id="plNext">${L('মনে হচ্ছে শিখেছি → টাইপ করি', 'Got them → let’s type')}</button>`;
    b.querySelector('.plWords').onclick = e => { const c = e.target.closest('.plW'); if (!c) return; A().speak(c.dataset.h); c.classList.add('seen'); if (e.detail === 2 || e.shiftKey) A().openWord(c.dataset.h); };
    b.querySelector('.plWords').ondblclick = e => { const c = e.target.closest('.plW'); if (c) A().openWord(c.dataset.h); };
    let playing = 0; $('#plAll').onclick = () => { const me = ++playing; let i = 0; const cards = [...b.querySelectorAll('.plW')];
      const go = () => { if (me !== playing || !document.contains(b) || i >= cards.length) { cards.forEach(c => c.classList.remove('on')); return; } cards.forEach(c => c.classList.remove('on')); const c = cards[i++]; c.classList.add('on', 'seen'); const ok = A().speak(c.dataset.h, 'zh-CN', () => setTimeout(go, 700)); if (ok === false) setTimeout(go, 1400); }; go(); };
    $('#plNext').onclick = () => { step = 1; S.t = null; fx('on'); savePart(); today_(); };
  }
  function type() {
    const b = $('#plBody'); if (!S.t) S.t = { q: shuf(S.ws), i: 0, ok: 0, miss: 0, wrong: 0 };
    const T = S.t; if (T.i >= T.q.length) { b.innerHTML = `<div class="plRes"><b>${L('টাইপিং শেষ!', 'Typing done!')}</b> ${L('প্রথমবারেই ঠিক', 'Right first time')}: ${N(T.ok)}/${N(T.q.length)}</div><button class="btn pri" id="plNext">${L('পরীক্ষা দাও →', 'Take the test →')}</button>`; $('#plNext').onclick = () => { step = 2; S.q = null; savePart(); today_(); }; return; }
    const w = T.q[T.i];
    b.innerHTML = `<div class="plType"><div class="meta"><span>${N(T.i + 1)}/${N(T.q.length)}</span><button class="btn sm" id="plSay">🔊</button></div>
      <div class="zh plBig">${esc(w[1])}</div><div class="plMean">${esc(mean(w))}</div>
      <div id="plHint" class="py plHint">${T.wrong ? A().colorPy(w[2]) : ''}</div>
      <input id="plIn" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${L('পিনইন লেখো (টোন ছাড়া চলবে)', 'Type pinyin (tones optional)')}" style="width:100%;font-size:20px;text-align:center">
      <div class="bar" style="justify-content:center;margin-top:10px"><button class="btn" id="plSkip">${L('দেখাও', 'Show')}</button><button class="btn pri" id="plOk">${L('যাচাই', 'Check')}</button></div></div>`;
    const inp = $('#plIn'); setTimeout(() => inp.focus(), 30);
    const check = () => { const a = strip(inp.value), t = strip(w[2]); if (!a) return;
      if (a === t || a.replace(/v/g, 'u') === t.replace(/v/g, 'u')) { if (!T.wrong) T.ok++; A().react(true, true); A().speak(w[1]); T.i++; T.wrong = 0; savePart(); setTimeout(type, 450); }
      else { T.wrong++; A().react(false, true); $('#plHint').innerHTML = A().colorPy(w[2]); inp.select(); } };
    inp.onkeydown = e => { if (e.key === 'Enter') check(); };
    $('#plOk').onclick = check; $('#plSay').onclick = () => A().speak(w[1]);
    $('#plSkip').onclick = () => { T.wrong++; $('#plHint').innerHTML = A().colorPy(w[2]); A().speak(w[1]); inp.focus(); };
  }
  function test() {
    const b = $('#plBody');
    if (!S.q) { const prev = days().slice(0, S.i).flat(), rev = shuf(prev).slice(0, Math.min(5, prev.length)), all = words();
      S.q = { list: shuf(S.ws.concat(rev)).map(w => { const k = Math.random() < .5 ? 'm' : 'h'; const pool = shuf(all.filter(x => x !== w && mean(x) !== mean(w))).slice(0, 3); return { w, k, o: shuf([w].concat(pool)), rev: !S.ws.includes(w) }; }), i: 0, ok: 0, res: [] }; }
    const Q = S.q;
    if (Q.i >= Q.list.length) return result();
    const q = Q.list[Q.i], ask = q.k === 'm' ? `<div class="zh plBig">${esc(q.w[1])}</div>` : `<div class="plMean" style="font-size:22px">${esc(mean(q.w))}</div>`;
    b.innerHTML = `<div class="plType"><div class="meta"><span>${N(Q.i + 1)}/${N(Q.list.length)}${q.rev ? ' · ' + L('রিভিশন', 'review') : ''}</span><span>✓ ${N(Q.ok)}</span></div>${ask}
      <p class="keys" style="text-align:center">${q.k === 'm' ? L('এর অর্থ কী?', 'What does it mean?') : L('কোন চীনা শব্দটা?', 'Which Chinese word?')}</p>
      <div class="plOpts">${q.o.map((o, i) => `<button data-i="${i}" class="${q.k === 'h' ? 'zh' : ''}">${esc(q.k === 'm' ? mean(o) : o[1])}</button>`).join('')}</div></div>`;
    if (q.k === 'm') A().speak(q.w[1]);
    b.querySelector('.plOpts').onclick = e => { const c = e.target.closest('[data-i]'); if (!c || Q.lock) return; Q.lock = 1; const right = q.o[+c.dataset.i] === q.w;
      [...b.querySelectorAll('.plOpts button')].forEach((x, i) => x.classList.add(q.o[i] === q.w ? 'ok' : x === c ? 'bad' : 'dim'));
      if (right) Q.ok++; Q.res.push([q.w, right]); A().react(right, true); if (q.k === 'h') A().speak(q.w[1]);
      setTimeout(() => { Q.lock = 0; Q.i++; test(); }, right ? 650 : 1500); };
  }
  function result() {
    const Q = S.q, pct = Math.round(100 * Q.ok / Q.list.length), pass = pct >= 70, b = $('#plBody');
    if (!Q.graded) { Q.graded = 1; Q.res.forEach(([w, ok]) => { try { A().grade(w[1], ok ? 4 : 2); } catch (e) {} });
      if (!S.view) { P.tries = P.tries || {}; P.tries[S.i] = (P.tries[S.i] || 0) + 1; P.score = P.score || {}; P.score[S.i] = pct; P.last = today(); if (pass) { P.done[S.i] = today(); delete P.part; } put(key(), P); } fx(pass ? 'fanfare' : 'off'); }
    const bad = Q.res.filter(r => !r[1]).map(r => r[0]);
    b.innerHTML = `<div class="plRes ${pass ? 'pass' : 'fail'}"><div class="zh plBig">${pass ? '过关' : '再来'}</div><b>${N(Q.ok)}/${N(Q.list.length)} (${N(pct)}%)</b>
      <p>${pass ? (S.view ? L('আবার দেখা হলো, দারুণ!', 'Nice revisit!') : L('দিনটা শেষ! কাল নতুন শব্দ আসবে।', 'Day complete! New words tomorrow.')) : L('৭০% লাগবে। ভুলগুলো আরেকবার দেখে আবার চেষ্টা করো।', 'You need 70%. Look at the misses and try again.')}</p>
      ${bad.length ? `<div class="plWords">${bad.map(w => `<button class="plW" data-h="${esc(w[1])}"><b class="zh">${esc(w[1])}</b><span class="py">${A().colorPy(w[2])}</span><small>${esc(mean(w))}</small></button>`).join('')}</div>` : ''}
      <div class="bar" style="justify-content:center">${pass ? `<button class="btn pri" id="plFin">${L('ঠিক আছে', 'Done')}</button>` : `<button class="btn" id="plBack">${L('আবার দেখো', 'Review')}</button><button class="btn pri" id="plRe">${L('আবার পরীক্ষা', 'Retake')}</button>`}</div></div>`;
    b.querySelectorAll('.plW').forEach(c => c.onclick = () => A().speak(c.dataset.h));
    if (pass) $('#plFin').onclick = () => { S = null; step = 0; render(); };
    else { $('#plRe').onclick = () => { S.q = null; test(); }; $('#plBack').onclick = () => { step = 0; S.q = null; today_(); }; }
  }
  // হোম পাতায় ছোট কার্ড
  window.PLAN = { summary() { load(); const D = days(), ci = curIdx(); return { day: ci + 1, of: D.length, doneToday: !!doneToday(), l: cfg.l, n: cfg.n, part: P.part && P.part.i === ci ? P.part : null, score: P.score || {}, tries: P.tries || {}, done: P.done, last: P.last || '', streak: streak() }; },
    setN(n) { cfg.n = n; put('planCfg', cfg); S = null; step = 0; } };
  window.MORE_VIEWS = Object.assign(window.MORE_VIEWS || {}, { plan: show });
})();
