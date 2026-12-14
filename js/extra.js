/*
 * extra.js — নতুন পাঁচটি সেকশন:
 *   #hsk3     HSK 3.0 (২০২১) শব্দতালিকা — লেভেল ১–৯, খোঁজা, ঝটপট কুইজ (ডেটা দরকার হলে তবেই লোড হয়)
 *   #radicals রেডিকেল (部首) — অক্ষরের মূল অংশ দিয়ে শব্দ চেনা
 *   #china    চীনে জীবন — ভর্তি, ক্যান্টিন, ব্যাংক, হাসপাতাল, ট্যাক্সি, সিম, হোস্টেল, মেট্রো
 *   #mock     মডেল টেস্ট — সময় ধরে শোনা, পড়া, বাক্য সাজানো
 *   #write    লিখে শেখো — আঙুল দিয়ে অক্ষর লেখো, মিলিয়ে দেখো
 */
(function () {
  const $ = s => document.querySelector(s), A = () => window.APP, T = (b, e) => (window.HSK_T ? HSK_T(b, e) : b);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bn = n => (window.HSK_LANG === 'en' ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  const say = (t, l) => A() && A().speak(t, l || 'zh-CN');
  const react = ok => A() && A().react(ok);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const toneOf = s => { const m = s.normalize('NFD').match(/[̄́̌̀]/); return m ? { '̄': 1, '́': 2, '̌': 3, '̀': 4 }[m[0]] : 5; };
  const cpy = p => p.split(/(\s+)/).map(w => /\s/.test(w) ? w : `<span class="t${toneOf(w)}">${esc(w)}</span>`).join('');
  const W = () => (A() ? A().words() : window.HSK_WORDS || []);
  const meaning = w => (window.HSK_LANG === 'en' ? w[4] : w[5]) || w[4];
  function tabs(el, items, cur, on) { el.innerHTML = items.map(([v, t]) => `<button data-v="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${t}</button>`).join(''); el.onclick = e => { const b = e.target.closest('button'); if (!b) return; [...el.children].forEach(x => x.classList.toggle('on', x === b)); on(b.dataset.v); }; }

  // ---------------- HSK 3.0 ----------------
  let h3 = null, h3lv = 1;
  function loadH3(cb) { if (window.HSK3_WORDS) return cb(); const s = document.createElement('script'); s.src = 'data/hsk3.js'; s.onload = cb; s.onerror = () => { $('#h3Box').innerHTML = `<div class="empty">${T('HSK 3.0 তালিকা লোড হয়নি — ইন্টারনেটে ওয়েবসাইটটা খুলে দেখো।', 'Could not load the HSK 3.0 list — open the website online.')}</div>`; }; document.head.appendChild(s); $('#h3Box').innerHTML = `<div class="empty">${T('লোড হচ্ছে…', 'Loading…')}</div>`; }
  function hsk3() { loadH3(() => { h3 = window.HSK3_WORDS; const cnt = l => h3.filter(w => w[0] === l).length;
    tabs($('#h3Tabs'), [1, 2, 3, 4, 5, 6, 7].map(l => [l, (l === 7 ? 'HSK ৭–৯' : 'HSK ' + bn(l)) + ` (${bn(cnt(l))})`]), h3lv, v => { h3lv = +v; list(); });
    const list = () => { const q = ($('#h3Q').value || '').trim().toLowerCase(), L = h3.filter(w => w[0] === h3lv && (!q || w[1].includes(q) || w[2].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q) || w[3].toLowerCase().includes(q) || (w[4] || '').includes(q)));
      const withBn = h3.filter(w => w[0] === h3lv && w[4]).length, same = h3.filter(w => w[0] === h3lv && w[5]).length, tot = cnt(h3lv);
      $('#h3Box').innerHTML = `<div class="card" style="margin-bottom:10px"><b>${T('এই লেভেলে', 'This level')}:</b> ${bn(tot)} ${T('শব্দ', 'words')} · ${T('এর মধ্যে পুরোনো HSK ২.০-তে ছিল', 'already in HSK 2.0')}: ${bn(same)} (${bn(Math.round(same / tot * 100))}%) · ${T('বাংলা অর্থ আছে', 'with Bangla meaning')}: ${bn(withBn)}</div><div class="h3grid">${L.slice(0, 300).map(w => `<button class="h3w" data-h="${esc(w[1])}" data-p="${esc(w[2])}"><b>${esc(w[1])}</b><span>${cpy(w[2])}</span><small>${esc(window.HSK_LANG === 'en' ? w[3] : (w[4] || w[3]))}</small>${w[5] ? `<i>2.0: HSK ${bn(w[5])}</i>` : '<i class="nw">' + T('নতুন', 'new') + '</i>'}</button>`).join('')}</div>${L.length > 300 ? `<p class="keys">${T('প্রথম ৩০০টা দেখানো হলো — খুঁজে নির্দিষ্ট শব্দ বের করো।', 'Showing the first 300 — search to find more.')}</p>` : ''}`;
      $('#h3Box').onclick = e => { const b = e.target.closest('.h3w'); if (!b) return; say(b.dataset.h); if (A().byH()[b.dataset.h]) A().openWord(b.dataset.h); }; };
    $('#h3Q').oninput = list; $('#h3Quiz').onclick = () => quiz(h3.filter(w => w[0] === h3lv), $('#h3Box')); list(); }); }
  function quiz(pool, box) { let n = 0, ok = 0; const next = () => { if (n >= 10) { box.innerHTML = `<div class="card" style="text-align:center;font-size:22px">${bn(ok)} / ১০ ${ok >= 8 ? '🎉' : ''}</div>`; react(ok >= 6); return; }
      const w = pool[Math.random() * pool.length | 0], opts = shuffle([w].concat(shuffle(pool.filter(x => x !== w)).slice(0, 3)));
      box.innerHTML = `<div class="card" style="text-align:center"><div class="keys">${bn(n + 1)}/১০</div><div style="font-size:56px">${esc(w[1])}</div><button class="say" data-say="${esc(w[1])}">🔊</button><div class="qopts" style="display:grid;gap:8px;margin-top:12px">${opts.map((o, i) => `<button class="btn" data-i="${i}">${esc(window.HSK_LANG === 'en' ? o[3] : (o[4] || o[3]))}</button>`).join('')}</div></div>`;
      say(w[1]); box.querySelector('.qopts').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const good = opts[+b.dataset.i] === w; if (good) ok++; react(good); b.classList.add(good ? 'pri' : 'bad'); box.querySelector('.qopts').onclick = null; setTimeout(() => { n++; next(); }, 900); }; };
    next(); }

  // ---------------- রেডিকেল ----------------
  const RAD = { '扌': ['হাত (手)', 'hand (手)'], '口': ['মুখ', 'mouth'], '亻': ['মানুষ (人)', 'person (人)'], '氵': ['পানি (水)', 'water (水)'], '木': ['গাছ, কাঠ', 'tree, wood'], '辶': ['হাঁটা, চলা', 'walk, move'], '一': ['এক', 'one'], '讠': ['কথা (言)', 'speech (言)'], '心': ['হৃদয়, মন', 'heart, mind'], '宀': ['ছাদ, ঘর', 'roof'], '纟': ['সুতো, রেশম', 'silk, thread'], '又': ['আবার, হাত', 'again, hand'], '土': ['মাটি', 'earth'], '日': ['সূর্য, দিন', 'sun, day'], '阝': ['ঢিবি/শহর', 'mound/city'], '攵': ['আঘাত, কাজ', 'strike, action'], '艹': ['ঘাস (草)', 'grass (草)'], '目': ['চোখ', 'eye'], '大': ['বড়', 'big'], '刂': ['ছুরি (刀)', 'knife (刀)'], '女': ['নারী', 'woman'], '⺼': ['মাংস, শরীর (肉)', 'flesh, body (肉)'], '忄': ['হৃদয় (心)', 'heart (心)'], '贝': ['ঝিনুক, টাকা', 'shell, money'], '页': ['মাথা, পাতা', 'head, page'], '人': ['মানুষ', 'person'], '力': ['শক্তি', 'strength'], '八': ['আট, ভাগ', 'eight, divide'], '⺮': ['বাঁশ (竹)', 'bamboo (竹)'], '广': ['আশ্রয়, ছাউনি', 'shelter'], '儿': ['শিশু, পা', 'child, legs'], '囗': ['ঘের', 'enclosure'], '钅': ['ধাতু (金)', 'metal (金)'], '十': ['দশ', 'ten'], '寸': ['ইঞ্চি, মাপ', 'inch, measure'], '冫': ['বরফ', 'ice'], '王': ['রাজা / রত্ন (玉)', 'king / jade (玉)'], '灬': ['আগুন (火)', 'fire (火)'], '禾': ['শস্য', 'grain'], '石': ['পাথর', 'stone'], '戈': ['বর্শা', 'spear'], '车': ['গাড়ি', 'vehicle'], '火': ['আগুন', 'fire'], '米': ['চাল', 'rice'], '尸': ['দেহ', 'body'], '彳': ['পা ফেলা', 'step'], '子': ['শিশু', 'child'], '手': ['হাত', 'hand'], '刀': ['ছুরি', 'knife'], '厂': ['পাহাড়ের ঢাল', 'cliff'], '见': ['দেখা', 'see'], '走': ['হাঁটা', 'walk'], '立': ['দাঁড়ানো', 'stand'], '衣': ['পোশাক', 'clothing'], '足': ['পা', 'foot'], '礻': ['ধর্ম/প্রদর্শন (示)', 'spirit/show (示)'], '止': ['থামা', 'stop'], '穴': ['গর্ত, গুহা', 'cave'], '巾': ['কাপড়', 'cloth'], '田': ['খেত', 'field'], '月': ['চাঁদ', 'moon'], '雨': ['বৃষ্টি', 'rain'], '门': ['দরজা', 'door'], '饣': ['খাবার (食)', 'food (食)'], '犭': ['পশু', 'animal'], '马': ['ঘোড়া', 'horse'], '鸟': ['পাখি', 'bird'], '鱼': ['মাছ', 'fish'], '山': ['পাহাড়', 'mountain'], '疒': ['অসুখ', 'sickness'], '衤': ['পোশাক (衣)', 'clothing (衣)'], '水': ['পানি', 'water'], '金': ['সোনা, ধাতু', 'gold, metal'], '言': ['কথা', 'speech'], '食': ['খাবার', 'food'], '小': ['ছোট', 'small'] };
  let radSel = null;
  function radicals() { const ws = W(), cnt = {}; ws.forEach(w => { if (w[6]) (cnt[w[6]] = cnt[w[6]] || []).push(w); }); const top = Object.keys(cnt).filter(r => RAD[r]).sort((a, b) => cnt[b].length - cnt[a].length);
    $('#radGrid').innerHTML = top.map(r => `<button class="rad${r === radSel ? ' on' : ''}" data-r="${esc(r)}"><b>${esc(r)}</b><small>${esc(T(RAD[r][0], RAD[r][1]))}</small><i>${bn(cnt[r].length)}</i></button>`).join('');
    $('#radGrid').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; radSel = b.dataset.r; [...$('#radGrid').children].forEach(x => x.classList.toggle('on', x === b)); show(); A().react(true, true); };
    const show = () => { if (!radSel) { $('#radList').innerHTML = `<div class="empty">${T('ওপরের একটা রেডিকেলে চাপো', 'Tap a radical above')}</div>`; return; } const L = cnt[radSel].sort((a, b) => a[0] - b[0]);
      $('#radList').innerHTML = `<div class="card"><b style="font-size:30px">${esc(radSel)}</b> = ${esc(T(RAD[radSel][0], RAD[radSel][1]))} · ${bn(L.length)} ${T('শব্দ', 'words')}<p class="keys">${T('এই অংশটা দেখলেই অর্থের ইঙ্গিত পাবে — যেমন 氵 থাকলে প্রায়ই পানির সাথে সম্পর্ক (河 নদী, 洗 ধোয়া)। শব্দে চাপলে বিস্তারিত।', 'This part hints at the meaning — e.g. 氵 usually relates to water (河 river, 洗 wash). Tap a word for details.')}</p></div><div class="h3grid">${L.map(w => `<button class="h3w" data-h="${esc(w[1])}"><b>${esc(w[1])}</b><span>${cpy(w[2])}</span><small>${esc(meaning(w))}</small><i>HSK ${bn(w[0])}</i></button>`).join('')}</div>`;
      $('#radList').onclick = e => { const b = e.target.closest('.h3w'); if (b) A().openWord(b.dataset.h); }; };
    show(); }

  // ---------------- চীনে জীবন ----------------
  let chI = 0, playing = null;
  function china() { const C = window.HSK_CHINA || []; tabs($('#chTabs'), C.map((c, i) => [i, c.e + ' ' + T(c.bn, c.en)]), chI, v => { chI = +v; draw(); });
    const draw = () => { const c = C[chI]; $('#chBox').innerHTML = `<div class="card"><h2 style="margin:0">${c.e} ${esc(c.t)} · ${esc(T(c.bn, c.en))}</h2><p class="keys">${esc(T(c.scene[0], c.scene[1]))}</p><div class="bar"><button class="btn pri" id="chAll">▶ ${T('পুরোটা শোনো', 'Play all')}</button><button class="btn" id="chShadow">🗣 ${T('শ্যাডোয়িং', 'Shadowing')}</button><button class="btn" id="chHide">${T('পিনইন লুকাও', 'Hide pinyin')}</button></div></div><div id="chLines">${c.lines.map((l, i) => `<div class="chl" data-i="${i}"><span class="who">${esc(l[0])}</span><div><div class="zh">${esc(l[1])}</div><div class="py">${cpy(l[2])}</div><div class="tr">${esc(T(l[3], l[4]))}</div></div></div>`).join('')}</div><div class="card"><b>💡 ${T('জেনে রাখো', 'Good to know')}</b><ul>${c.tips.map(x => `<li>${esc(T(x[0], x[1]))}</li>`).join('')}</ul></div>`;
      const lines = [...$('#chLines').children];
      $('#chLines').onclick = e => { const r = e.target.closest('.chl'); if (!r) return; lines.forEach(x => x.classList.remove('on')); r.classList.add('on'); say(c.lines[+r.dataset.i][1]); };
      const play = gap => { if (playing) { playing = null; return; } let i = 0; playing = {}; const me = playing; const step = () => { if (me !== playing || !$('#chLines') || i >= lines.length) { playing = null; lines.forEach(x => x.classList.remove('on')); return; } lines.forEach(x => x.classList.remove('on')); lines[i].classList.add('on'); lines[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); const text = c.lines[i][1]; i++; const ok = A().speak(text, 'zh-CN', () => setTimeout(step, gap ? 700 + text.length * 260 : 350)); if (ok === false) setTimeout(step, 1200 + text.length * 200); }; step(); };
      $('#chAll').onclick = () => play(false); $('#chShadow').onclick = () => play(true);
      $('#chHide').onclick = () => { $('#chLines').classList.toggle('nopy'); }; };
    draw(); }

  // ---------------- মডেল টেস্ট ----------------
  let M = null;
  function mock() { const box = $('#mkBox'); tabs($('#mkTabs'), (window.HSK_LEVELS || [1, 2, 3, 4, 5, 6]).map(l => [l, 'HSK ' + (l === 7 ? '৭–৯' : bn(l))]), M ? M.l : 1, v => start(+v));
    if (!M) box.innerHTML = `<div class="card"><p>${T('আসল HSK-এর মতো তিন ভাগ: 🎧 শোনা, 📖 পড়া, ✍️ বাক্য সাজানো — মোট ৩০ প্রশ্ন, ২০ মিনিট। ৬০%-এর বেশি পেলে পাস (আসল পরীক্ষাতেও মোটামুটি ৬০% লাগে)।', 'Three parts like the real HSK: 🎧 listening, 📖 reading, ✍️ sentence order — 30 questions in 20 minutes. Pass at 60% (roughly the real pass mark).')}</p><p class="keys">${T('এটা অনুশীলনের জন্য বানানো — আসল পরীক্ষার প্রশ্নের ধরন ও সংখ্যা আলাদা।', 'This is practice only — the real exam’s question types and counts differ.')}</p><button class="btn pri" id="mkGo">${T('শুরু করো', 'Start')}</button></div>`;
    if (!M) $('#mkGo').onclick = () => start(1); }
  function start(l) { const ws = W().filter(w => w[0] <= l), lvW = W().filter(w => w[0] === l), S = (window.HSK_SENTENCES || []).filter(s => s[0] <= l);
    const qs = []; for (let i = 0; i < 10; i++) { const w = lvW[Math.random() * lvW.length | 0]; qs.push({ k: 'listen', w, o: shuffle([w].concat(shuffle(ws.filter(x => x !== w)).slice(0, 3))) }); }
    for (let i = 0; i < 10; i++) { const w = lvW[Math.random() * lvW.length | 0]; qs.push({ k: 'read', w, o: shuffle([w].concat(shuffle(ws.filter(x => x !== w)).slice(0, 3))) }); }
    for (let i = 0; i < 10 && S.length; i++) { const s = S[Math.random() * S.length | 0]; if (s[1].length < 2) { i--; continue; } qs.push({ k: 'order', s, o: shuffle(s[1].map((c, j) => j)) }); }
    M = { l, qs, i: 0, ok: [0, 0, 0], end: Date.now() + 20 * 60e3, ans: [] }; q(); tick(); }
  function tick() { if (!M || !$('#mkTime')) return; const s = Math.max(0, Math.round((M.end - Date.now()) / 1000)); $('#mkTime').textContent = '⏱ ' + bn(Math.floor(s / 60)) + ':' + bn(String(s % 60).padStart(2, '0')); if (s <= 0) return finish(); setTimeout(tick, 1000); }
  function q() { const box = $('#mkBox'); if (M.i >= M.qs.length) return finish(); const Q = M.qs[M.i], sec = { listen: '🎧 ' + T('শোনা', 'Listening'), read: '📖 ' + T('পড়া', 'Reading'), order: '✍️ ' + T('বাক্য সাজাও', 'Sentence order') }[Q.k];
    let body = '';
    if (Q.k === 'listen') body = `<p>${T('শুনে সঠিক অর্থ বাছো', 'Listen and choose the meaning')}</p><button class="btn" id="mkSay">🔊 ${T('আবার শোনো', 'Play again')}</button>`;
    if (Q.k === 'read') body = `<div style="font-size:54px">${esc(Q.w[1])}</div><p>${T('এর অর্থ কী?', 'What does it mean?')}</p>`;
    if (Q.k === 'order') { Q.pick = []; body = `<p>${T('খণ্ডগুলো সঠিক ক্রমে চাপো', 'Tap the chunks in the right order')}</p><p class="keys">${esc(T(Q.s[4], Q.s[3].join(' ')))}</p><div id="mkPick" style="min-height:52px;font-size:28px"></div>`; }
    box.innerHTML = `<div class="card" style="text-align:center"><div class="bar" style="justify-content:space-between"><span>${sec} · ${bn(M.i + 1)}/${bn(M.qs.length)}</span><b id="mkTime"></b></div>${body}<div id="mkO" style="display:grid;gap:8px;margin-top:10px"></div></div>`;
    const O = $('#mkO');
    if (Q.k !== 'order') { Q.o.forEach((o, i) => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = meaning(o); b.onclick = () => { const good = o === Q.w; if (good) M.ok[Q.k === 'listen' ? 0 : 1]++; M.ans.push([Q, good]); M.i++; q(); }; O.appendChild(b); }); if (Q.k === 'listen') { say(Q.w[1]); $('#mkSay').onclick = () => say(Q.w[1]); } }
    else { O.style.gridTemplateColumns = 'repeat(auto-fill,minmax(90px,1fr))'; Q.o.forEach(j => { const b = document.createElement('button'); b.className = 'btn'; b.style.fontSize = '22px'; b.textContent = Q.s[1][j]; b.onclick = () => { Q.pick.push(j); b.disabled = true; $('#mkPick').textContent = Q.pick.map(x => Q.s[1][x]).join(''); if (Q.pick.length === Q.s[1].length) { const good = Q.pick.every((x, k) => Q.s[1][x] === Q.s[1][k]); if (good) M.ok[2]++; M.ans.push([Q, good]); setTimeout(() => { M.i++; q(); }, 500); } }; O.appendChild(b); }); }
    tick(); }
  function finish() { if (!M) return; const box = $('#mkBox'), n = [10, 10, M.qs.length - 20], tot = M.ok.reduce((a, b) => a + b, 0), pct = Math.round(tot / M.qs.length * 100), pass = pct >= 60;
    const wrong = M.ans.filter(a => !a[1] && a[0].w).map(a => a[0].w);
    box.innerHTML = `<div class="card" style="text-align:center"><h2>${pass ? '🎉 ' + T('পাস!', 'Pass!') : '💪 ' + T('আরেকটু অনুশীলন', 'Keep practising')}</h2><div style="font-size:42px;font-weight:800">${bn(pct)}%</div><p>🎧 ${bn(M.ok[0])}/${bn(n[0])} · 📖 ${bn(M.ok[1])}/${bn(n[1])} · ✍️ ${bn(M.ok[2])}/${bn(n[2])}</p>${wrong.length ? `<p><b>${T('যেগুলো ভুল হয়েছে:', 'Words you missed:')}</b></p><div class="h3grid">${wrong.map(w => `<button class="h3w" data-h="${esc(w[1])}"><b>${esc(w[1])}</b><span>${cpy(w[2])}</span><small>${esc(meaning(w))}</small></button>`).join('')}</div>` : ''}<button class="btn pri" id="mkAgain">${T('আবার দাও', 'Try again')}</button></div>`;
    box.onclick = e => { const b = e.target.closest('.h3w'); if (b) A().openWord(b.dataset.h); }; $('#mkAgain').onclick = () => start(M.l); react(pass); const l = M.l; M = null; M = { l, qs: [], i: 0, ok: [0, 0, 0], end: 0, ans: [], done: 1 }; }

  // ---------------- লিখে শেখো ----------------
  let wrW = null, wrLv = 1, strokes = [];
  function write() { tabs($('#wrTabs'), (window.HSK_LEVELS || [1, 2, 3, 4, 5, 6]).map(l => [l, 'HSK ' + (l === 7 ? '৭–৯' : bn(l))]), wrLv, v => { wrLv = +v; pick(); }); if (!wrW) pick(); else draw(); }
  function pick() { const L = W().filter(w => w[0] === wrLv && [...w[1]].length <= 2); wrW = L[Math.random() * L.length | 0]; strokes = []; draw(); say(wrW[1]); }
  function draw() { const box = $('#wrBox'), chars = [...wrW[1]];
    box.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:22px">${cpy(wrW[2])} · ${esc(meaning(wrW))}</div><div class="bar" style="justify-content:center"><button class="btn" id="wrSay">🔊</button><button class="btn" id="wrGuide">${T('ছায়া লুকাও/দেখাও', 'Hide/show guide')}</button><button class="btn" id="wrClr">${T('মুছে ফেলো', 'Clear')}</button><button class="btn pri" id="wrChk">${T('মিলিয়ে দেখো', 'Check')}</button><button class="btn" id="wrNext">${T('পরেরটা', 'Next')}</button></div><canvas id="wrC" style="width:min(92vw,${chars.length * 300}px);aspect-ratio:${chars.length}/1;touch-action:none;background:#fffdf7;border:2px solid var(--line, #ddd);border-radius:16px"></canvas><div id="wrR" style="font-size:20px;min-height:30px"></div><p class="keys">${T('লেখার নিয়ম: ওপর থেকে নিচে, বাঁ থেকে ডানে; আগে আড়াআড়ি (一) তারপর খাড়া (丨); আগে বাইরের ঘর, তারপর ভেতর, শেষে ঘর বন্ধ (国)। ধূসর ছায়ার ওপর আঙুল দিয়ে লেখো।', 'Stroke rules: top to bottom, left to right; horizontal before vertical; outside before inside, close the box last (国). Trace over the grey guide with your finger.')}</p></div>`;
    const cv = $('#wrC'), dpr = Math.min(2, window.devicePixelRatio || 1), Wd = chars.length * 300, H = 300; cv.width = Wd * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr); let guide = true, cur = null;
    const font = '"Noto Sans SC","Noto Sans CJK SC","PingFang SC","Microsoft YaHei","KaiTi",sans-serif';
    const paint = () => { g.clearRect(0, 0, Wd, H); g.strokeStyle = '#f1c0c0'; g.setLineDash([6, 6]); g.lineWidth = 1; for (let i = 0; i < chars.length; i++) { const x = i * 300; g.strokeRect(x + 4, 4, 292, 292); g.beginPath(); g.moveTo(x + 150, 4); g.lineTo(x + 150, 296); g.moveTo(x + 4, 150); g.lineTo(x + 296, 150); g.stroke(); } g.setLineDash([]);
      if (guide) { g.fillStyle = 'rgba(0,0,0,.12)'; g.font = `240px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; chars.forEach((c, i) => g.fillText(c, i * 300 + 150, 160)); }
      g.strokeStyle = '#1d2340'; g.lineWidth = 14; g.lineCap = g.lineJoin = 'round'; strokes.forEach(s => { g.beginPath(); s.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); }); };
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * Wd, (e.clientY - r.top) / r.height * H]; };
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); cur = [pos(e)]; strokes.push(cur); paint(); };
    cv.onpointermove = e => { if (!cur) return; cur.push(pos(e)); paint(); };
    cv.onpointerup = cv.onpointercancel = () => { cur = null; };
    $('#wrSay').onclick = () => say(wrW[1]); $('#wrGuide').onclick = () => { guide = !guide; paint(); }; $('#wrClr').onclick = () => { strokes = []; paint(); $('#wrR').textContent = ''; }; $('#wrNext').onclick = pick;
    $('#wrChk').onclick = () => { if (!strokes.length) return; const oc = document.createElement('canvas'); oc.width = Wd; oc.height = H; const o = oc.getContext('2d'); o.fillStyle = '#000'; o.font = `240px ${font}`; o.textAlign = 'center'; o.textBaseline = 'middle'; chars.forEach((c, i) => o.fillText(c, i * 300 + 150, 160));
      const gl = o.getImageData(0, 0, Wd, H).data, uc = document.createElement('canvas'); uc.width = Wd; uc.height = H; const u = uc.getContext('2d'); u.strokeStyle = '#000'; u.lineWidth = 14; u.lineCap = u.lineJoin = 'round'; strokes.forEach(s => { u.beginPath(); s.forEach((p, i) => i ? u.lineTo(p[0], p[1]) : u.moveTo(p[0], p[1])); u.stroke(); });
      const ud = u.getImageData(0, 0, Wd, H).data, near = (d, x, y, r) => { for (let dy = -r; dy <= r; dy += 3) for (let dx = -r; dx <= r; dx += 3) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < Wd && yy < H && d[(yy * Wd + xx) * 4 + 3] > 100) return true; } return false; };
      let inGl = 0, uTot = 0, glTot = 0, cov = 0; for (let y = 0; y < H; y += 3) for (let x = 0; x < Wd; x += 3) { const i = (y * Wd + x) * 4, a = ud[i + 3] > 100, b = gl[i + 3] > 100; if (a) { uTot++; if (near(gl, x, y, 9)) inGl++; } if (b) { glTot++; if (near(ud, x, y, 12)) cov++; } }
      const prec = uTot ? inGl / uTot : 0, rec = glTot ? cov / glTot : 0, score = Math.round(100 * (2 * prec * rec) / (prec + rec || 1));
      $('#wrR').innerHTML = `${score >= 70 ? '🎉' : score >= 45 ? '🙂' : '✏️'} ${T('মিল', 'Match')}: <b>${bn(score)}%</b> <span class="keys">(${T('ছায়ার ভেতরে', 'on the guide')} ${bn(Math.round(prec * 100))}% · ${T('অক্ষর ঢেকেছে', 'covered')} ${bn(Math.round(rec * 100))}%)</span>`; react(score >= 60); };
    paint(); }

  const SHOW = { hsk3, radicals, china, mock, write };
  window.EXTRA = { views: Object.keys(SHOW), show(v) { if (playing) playing = null; SHOW[v] && SHOW[v](); } };
  addEventListener('hashchange', () => { playing = null; });
})();
