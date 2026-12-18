/*
 * search.js — পুরো অ্যাপে খোঁজা (ওপরের 🔍 বোতাম, বা কি-বোর্ডে "/")
 *  এক জায়গা থেকে খুঁজে সরাসরি সেখানে যাওয়া যায়:
 *   • অ্যাপের অংশ (টাইপিং, রিভিউ, পরীক্ষা, গ্রামার…)  • বিষয়ভিত্তিক শব্দের বিষয়
 *   • শব্দ (অক্ষর, টোন ছাড়া পিনইন, বাংলা বা ইংরেজি) — চাপলে শব্দের বিস্তারিত
 *   • গ্রামার পয়েন্ট, গল্প ও কথোপকথন, সারাদিনের কথার দৃশ্য — চাপলে ঠিক সেটা খুলে যায়
 *  শুধু ফোনের ভেতরে খোঁজে; কোনো লেখা বাইরে যায় না। অন্য অংশের কোড বদলায় না — শুধু তাদের বোতাম চেপে দেয়।
 */
(function () {
  const A = () => window.APP;
  const EN = () => window.HSK_LANG === 'en';
  const L = (bn, en) => (EN() ? en : bn);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'v').replace(/\s+/g, '');
  const SECTIONS = [ // [hash, আইকন, বাংলা, English, বাড়তি খোঁজার শব্দ]
    ['home', '🏠', 'হোম', 'Home', 'শুরু লক্ষ্য অগ্রগতি progress'], ['pinyin', '拼', 'চাইনিজ টাইপিং', 'Chinese typing', 'পিনইন টাইপ typing'], ['english', 'Aa', 'ইংলিশ টাইপিং', 'English typing', 'ইংরেজি'],
    ['write', '✍️', 'লিখে শেখো', 'Handwriting', 'হাতে লেখা অক্ষর লেখা stroke'], ['coach', '🧠', 'স্মার্ট কোচ', 'Smart coach', 'পরিকল্পনা আজ কী'], ['plan', '📅', 'দৈনিক লক্ষ্য', 'Daily goal', 'টার্গেট রোজ'],
    ['exam', '考', 'HSK পরীক্ষা', 'HSK exam', 'মডেল টেস্ট পরীক্ষা test'], ['mock', '📝', 'মডেল টেস্ট', 'Mock test', 'পরীক্ষা'], ['review', '🔁', 'রিভিউ (SRS)', 'Review (SRS)', 'রিভিশন মনে রাখা'],
    ['quiz', '❓', 'কুইজ', 'Quiz', 'প্রশ্ন'], ['sentence', '句', 'বাক্য অনুশীলন', 'Sentences', 'শ্রুতিলিখন বাক্য'], ['scan', '📷', 'ক্যামেরা স্ক্যান', 'Camera scan', 'ক্যামেরা ছবি OCR'],
    ['voice', '🎤', 'বলে লেখো ও অনুবাদ', 'Voice typing', 'ভয়েস মাইক অনুবাদ translate'], ['sounds', '🔊', 'পিনইন ও টোন', 'Pinyin & tones', 'উচ্চারণ টোন সিলেবল'], ['words', '📖', 'শব্দভাণ্ডার', 'Dictionary', 'অভিধান ডিকশনারি'],
    ['topics', '🗂️', 'বিষয়ভিত্তিক শব্দ', 'Words by topic', 'বিষয় ক্যাটাগরি topic category'], ['mindmap', '🧠', 'মাইন্ড ম্যাপ', 'Mind map', 'ম্যাপ মানচিত্র mind map 思维导图 导图'], ['grammar', '语', 'গ্রামার', 'Grammar', 'ব্যাকরণ'], ['radicals', '部', 'রেডিকেল', 'Radicals', 'অক্ষরের অংশ'],
    ['hsk3', '3.0', 'HSK ৩.০', 'HSK 3.0', 'নতুন তালিকা'], ['daily', '☀️', 'সারাদিনের কথা', 'A day in Chinese', 'কথোপকথন রোজকার'], ['hanzi', '甲', 'অক্ষরের ইতিহাস', 'Character history', 'হানজি জন্মকথা'],
    ['stories', '📚', 'গল্প ও কথোপকথন', 'Stories & dialogues', 'গল্প'], ['china', '🇨🇳', 'চীনে জীবন', 'Life in China', 'বাস্তব'], ['methods', '🧠', 'শেখার কৌশল', 'Study methods', 'পদ্ধতি পোমোডোরো']
  ];
  const go = (hash, after) => { const same = location.hash.slice(1) === hash; if (!same) location.hash = hash; if (after) setTimeout(after, same ? 30 : 350); else scrollTo(0, 0); };
  const click = sel => { const e = document.querySelector(sel); if (e) e.click(); return e; };

  function results(qs) {
    const q = qs.trim(), f = fold(q), lo = q.toLowerCase(); if (!q) return [];
    const R = [], has = s => String(s || '').toLowerCase().includes(lo);
    SECTIONS.forEach(s => { if (has(s[2]) || has(s[3]) || has(s[4]) || fold(s[0]) === f) R.push({ g: 0, ic: s[1], t: L(s[2], s[3]), d: L('অংশে যাও', 'Go to section'), run: () => go(s[0]) }); });
    (window.HSK_TOPICS || []).forEach(t => { if (has(t.bn) || has(t.en) || t.zh.includes(q) || t.w.split(' ').includes(q)) R.push({ g: 1, ic: t.ic, t: L(t.bn, t.en), d: L('বিষয়ভিত্তিক শব্দ', 'Words by topic') + (t.w.split(' ').includes(q) ? ` · ${q}` : ''), run: () => window.TOPICS && TOPICS.open(t.id) }); });
    const W = (A() && A().words()) || [], wr = [];
    for (const w of W) { let sc = 0; if (w[1] === q) sc = 100; else if (w[1].includes(q)) sc = 60 - w[1].length; else if (f.length > 1 && fold(w[2]) === f) sc = 80; else if (f.length > 1 && fold(w[2]).startsWith(f)) sc = 50; else if (lo.length > 1 && String(w[5]).toLowerCase().split(/[;,()]/).some(x => x.trim() === lo)) sc = 70; else if (lo.length > 1 && has(w[5])) sc = 30; else if (lo.length > 2 && has(w[4])) sc = 20; if (sc) wr.push([sc - w[0], w]); }
    wr.sort((a, b) => b[0] - a[0]).slice(0, 12).forEach(([, w]) => R.push({ g: 2, ic: '<span class="zh">' + esc(w[1]) + '</span>', raw: 1, t: window.HSK_LANG === 'en' ? String(w[4]).split(';')[0] : w[5], d: `${w[2]} · HSK ${(A().LVS && A().LVS[w[0]]) || w[0]}`, run: () => { A().openWord(w[1]); try { A().speak(w[1]); } catch (e) {} } }));
    (window.HSK_GRAMMAR || []).forEach((g, i) => { if (g.t.includes(q) || has(g.bn) || has(g.p)) R.push({ g: 3, ic: '语', t: g.bn, d: `${g.t} · ${L('গ্রামার', 'Grammar')} HSK ${g.l}`, run: () => go('grammar', () => { click(`#gTabs [data-v="${g.l}"]`); setTimeout(() => { const d = [...document.querySelectorAll('#gBox details')].find(x => (x.querySelector('.gT') || {}).textContent === g.t); if (d) { d.open = true; d.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }, 80); }) }); });
    (window.HSK_STORIES || []).forEach((s, i) => { if (s.t.includes(q) || has(s.bn)) R.push({ g: 4, ic: '📚', t: s.bn, d: `${s.t} · ${L('গল্প ও কথোপকথন', 'Stories')}`, run: () => go('stories', () => { click('#stTabs [data-v="0"]'); setTimeout(() => click(`#stBox [data-st="${i}"]`), 80); }) }); });
    (window.HSK_DAILY || []).forEach(s => { if (s.zh.includes(q) || has(s.bn) || has(s.en)) R.push({ g: 5, ic: s.ic, t: L(s.bn, s.en), d: `${s.zh} · ${L('সারাদিনের কথা', 'A day in Chinese')}`, run: () => go('daily', () => { const b = document.querySelector('#v-daily #dlBack'); if (b) b.click(); setTimeout(() => click(`#v-daily [data-id="${s.id}"]`), 60); }) }); });
    return R.slice(0, 40);
  }
  const GN = () => [L('অ্যাপের অংশ', 'Sections'), L('বিষয়', 'Topics'), L('শব্দ', 'Words'), L('গ্রামার', 'Grammar'), L('গল্প ও কথোপকথন', 'Stories & dialogues'), L('সারাদিনের কথা', 'Daily scenes')];

  // ---------- বোতাম ও খোঁজার প্যানেল ----------
  const top = document.querySelector('header .top'); if (!top) return;
  const btn = document.createElement('button'); btn.className = 'gsBtn'; btn.type = 'button'; btn.setAttribute('data-keep-bn', '');
  btn.innerHTML = `🔍 <span>${L('খোঁজো', 'Search')}</span>`; btn.setAttribute('aria-label', L('পুরো অ্যাপে খোঁজো', 'Search the whole app'));
  const pill = top.querySelector('.pill'); top.insertBefore(btn, pill || null);
  const box = document.createElement('div'); box.className = 'gsBox'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', L('খোঁজো', 'Search'));
  box.innerHTML = `<div class="gsIn"><input type="search" id="srQ" autocomplete="off" placeholder="${L('যেকোনো কিছু: 学习, xuexi, পড়া, study, গ্রামার, পশুপাখি…', 'Anything: 学习, xuexi, study, grammar, animals…')}"><button class="btn sm" id="srX" aria-label="${L('বন্ধ', 'Close')}">✕</button></div><div class="gsRes" id="srR"></div>`;
  document.body.appendChild(box);
  let list = [];
  const draw = () => { const q = box.querySelector('#srQ').value; list = results(q); const R = box.querySelector('#srR');
    if (!q.trim()) { R.innerHTML = `<p class="keys">${L('অক্ষর, পিনইন (টোন ছাড়া), বাংলা বা ইংরেজি লেখো — অ্যাপের অংশ, বিষয়, শব্দ, গ্রামার, গল্প সব একসাথে খোঁজা হবে।', 'Type a character, pinyin (no tones), Bangla or English — sections, topics, words, grammar and stories are all searched.')}</p>`; return; }
    if (!list.length) { R.innerHTML = `<p class="keys">${L('কিছু পাওয়া যায়নি। অন্য বানানে বা ইংরেজিতে চেষ্টা করো।', 'Nothing found. Try another spelling or English.')}</p>`; return; }
    let g = -1; R.innerHTML = list.map((r, i) => (r.g !== g ? `<h4>${GN()[(g = r.g)]}</h4>` : '') + `<button class="gsItem" data-i="${i}"><span class="gsIc">${r.raw ? r.ic : esc(r.ic)}</span><span><b>${esc(r.t)}</b><small>${esc(r.d)}</small></span></button>`).join(''); };
  const open = () => { box.hidden = false; document.body.classList.add('gsOpen'); const i = box.querySelector('#srQ'); i.focus(); i.select(); draw(); };
  const close = () => { box.hidden = true; document.body.classList.remove('gsOpen'); };
  btn.onclick = open;
  box.querySelector('#srX').onclick = close;
  box.querySelector('#srQ').oninput = draw;
  ['keyup', 'keypress'].forEach(t => box.querySelector('#srQ').addEventListener(t, e => e.stopPropagation()));
  box.querySelector('#srQ').onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter' && list[0]) { e.preventDefault(); close(); list[0].run(); } if (e.key === 'Escape') close(); };
  box.querySelector('#srR').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const r = list[+b.dataset.i]; close(); r.run(); };
  box.onclick = e => { if (e.target === box) close(); };
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '') && !document.activeElement.isContentEditable) { e.preventDefault(); open(); } });
  window.HSK_SEARCH = { open, results };
})();
