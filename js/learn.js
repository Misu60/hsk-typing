/*
 * learn.js — চারটি শেখার সেকশন:
 *   #sounds  পিনইন চার্ট (ইনিশিয়াল, ফাইনাল, টোন, টোন-শোনার অনুশীলন)
 *   #grammar লেভেলভিত্তিক গ্রামার (বাংলা ব্যাখ্যা, উচ্চারণ, খণ্ড সাজানোর অনুশীলন, ফাইনম্যান নোট)
 *   #stories লেভেলভিত্তিক কথোপকথন ও গল্প (লাইন ধরে শোনা, শ্যাডোয়িং)
 *   #methods বিশ্বের শেখার/মনে রাখার কৌশল + পোমোডোরো টাইমার + লাইটনার বাক্স
 * app.js এর window.APP থেকে speak, openWord ইত্যাদি ব্যবহার করে।
 */
(function () {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const A = () => window.APP;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const LV = ['', '১', '২', '৩', '৪', '৫', '৬', '৭–৯'];
  const store = { get(k, d) { try { const v = localStorage.getItem('hsk_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('hsk_' + k, JSON.stringify(v)); } catch (e) {} } };
  const say = (t, cb) => A() ? A().speak(t, 'zh-CN', cb) : false;
  const toneOf = s => { const m = s.normalize('NFD').match(/[̄́̌̀]/); return m ? { '̄': 1, '́': 2, '̌': 3, '̀': 4 }[m[0]] : 5; };
  const cpy = p => p.split(/(\s+)/).map(w => /\s/.test(w) ? w : `<span class="t${toneOf(w)}">${esc(w)}</span>`).join('');
  const playBtn = (text, label) => `<button class="say" data-say="${esc(text)}" aria-label="শোনো">🔊${label ? ' ' + label : ''}</button>`;
  // টোনযুক্ত পিনইন → সংখ্যা (mǎ → ma3), যাতে সিলেবলের আসল রেকর্ডিং বাজানো যায়
  const TMK = 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ', TBASE = 'aaaaeeeeiiiioooouuuuvvvv';
  const numPy = p => { let t = 5, r = ''; for (const ch of (p || '').toLowerCase()) { const k = TMK.indexOf(ch); if (k >= 0) { r += TBASE[k]; t = k % 4 + 1; } else r += ch === 'ü' ? 'v' : ch; } r = r.replace(/[^a-z]/g, ''); return r ? r + t : ''; };
  const sayPy = (py, txt, cb) => (py && window.VOICE && VOICE.py && VOICE.py(py, cb)) || say(txt, cb);
  document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) { if (b.dataset.py) sayPy(b.dataset.py, b.dataset.say); else say(b.dataset.say); b.classList.add('pulse'); setTimeout(() => b.classList.remove('pulse'), 600); } });
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function tabs(el, items, cur, onpick) {
    el.innerHTML = items.map(([v, t]) => `<button data-v="${v}" class="${v === cur ? 'on' : ''}">${t}</button>`).join('');
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#' + el.id + ' button').forEach(x => x.classList.toggle('on', x === b)); onpick(b.dataset.v); };
  }

  // ======================= পিনইন / উচ্চারণ =======================
  let sTab = 'chart', sInit = 'b';
  function showSounds() {
    tabs($('#pyTabs'), [['chart', 'পূর্ণ চার্ট'], ['initials', 'ইনিশিয়াল (২১)'], ['finals', 'ফাইনাল (৩৬)'], ['tones', 'টোন ও নিয়ম'], ['drill', 'টোন শোনার খেলা']], sTab, v => { sTab = v; renderSounds(); });
    renderSounds();
  }
  function renderSounds() {
    const P = window.PINYIN, box = $('#pyBox');
    if (!P) { box.innerHTML = '<div class="empty">data/pinyin.js লোড হয়নি</div>'; return; }
    if (sTab === 'chart') {
      const inits = P.INIT.map(x => x[0]);
      box.innerHTML = `<p class="sub">ঘরে চাপ দিলে চার টোনের উচ্চারণ শোনা যাবে। সারি = ফাইনাল (অন্ত্যধ্বনি), কলাম = ইনিশিয়াল (আদ্যধ্বনি)। ফোনে পাশে স্ক্রল করো।</p>
      <div class="pyDetail card" id="pyDet"><span class="keys">একটা সিলেবল বেছে নাও</span></div>
      <div class="chartWrap"><table class="pyChart"><thead><tr><th></th>${inits.map(i => `<th>${i || 'Ø'}</th>`).join('')}</tr></thead><tbody>${P.FIN.map(f => `<tr><th>${esc(f[0])}</th>${inits.map(i => { const c = P.GRID[i + '|' + f[0]]; return c ? `<td><button data-k="${esc(i + '|' + f[0])}">${esc(c[0])}</button></td>` : '<td></td>'; }).join('')}</tr>`).join('')}</tbody></table></div>`;
      box.querySelector('.pyChart').onclick = e => { const b = e.target.closest('button[data-k]'); if (!b) return; $$('.pyChart button.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); syl(b.dataset.k, true); };
      syl('b|a', false);
    } else if (sTab === 'initials' || sTab === 'finals') {
      const L = sTab === 'initials' ? P.INIT : P.FIN;
      box.innerHTML = `<p class="sub">${sTab === 'initials' ? 'ইনিশিয়াল হলো সিলেবলের শুরুর ব্যঞ্জনধ্বনি। জোড়ায় জোড়ায় মিলিয়ে শোনো: b/p, d/t, g/k, j/q, zh/ch, z/c — দ্বিতীয়টা জোরে শ্বাস ছেড়ে বলতে হয় (কাগজ ধরলে কাঁপবে)।' : 'ফাইনাল হলো সিলেবলের শেষাংশ (স্বর বা স্বর+ন/ং)। i-দিয়ে শুরু, u-দিয়ে শুরু, ü-দিয়ে শুরু — তিন পরিবারে ভাগ করে শেখো।'}</p>
      <div class="pyCards">${L.map(x => { const ex = x[2].split(' '); return `<div class="pyCard"><div class="pyBig">${esc(x[0] || 'Ø')}</div><div class="bnS">${esc(x[1])}</div><div class="pyEx"><span class="zh">${esc(ex[0])}</span> ${cpy(ex[1] || '')} ${playBtn(ex[0])}</div><div class="keys">${esc(x[3])}</div>${sTab === 'initials' && x[0] ? `<button class="btn sm" data-init="${esc(x[0])}">এর সব সিলেবল →</button>` : ''}</div>`; }).join('')}</div>`;
      box.onclick = e => { const b = e.target.closest('[data-init]'); if (b) { sInit = b.dataset.init; sTab = 'chart'; showSounds(); setTimeout(() => { const c = $(`.pyChart button[data-k="${CSS.escape(sInit + '|' + (P.FIN.find(f => P.GRID[sInit + '|' + f[0]]) || ['a'])[0])}"]`); if (c) { c.click(); c.scrollIntoView({ block: 'center', inline: 'center' }); } }, 50); } };
    } else if (sTab === 'tones') {
      box.innerHTML = toneLesson();
    } else drill();
  }
  function syl(k, play) {
    const P = window.PINYIN, c = P.GRID[k]; if (!c) return;
    const [I, F] = k.split('|'), ig = P.INIT.find(x => x[0] === I), fg = P.FIN.find(x => x[0] === F);
    $('#pyDet').innerHTML = `<div class="pyDetRow"><div><div class="pyBig">${esc(c[0])}</div><div class="keys">${esc(I || 'Ø')} (${esc(ig ? ig[1] : '')}) + ${esc(F)} (${esc(fg ? fg[1] : '')})</div></div>
      <div class="toneBtns">${c[1].map((t, i) => t ? `<button class="tb t${i + 1}" data-say="${esc(t[1])}" data-py="${numPy(t[0])}"><b>${esc(t[0])}</b><span class="zh">${esc(t[1])}</span><small>${i + 1}ম টোন</small></button>` : `<button class="tb off" disabled><b>—</b><small>${i + 1}ম টোন নেই</small></button>`).join('')}</div></div>`;
    if (play) { const seq = c[1].filter(Boolean); let i = 0; const next = () => { if (i < seq.length) { const q = seq[i++]; sayPy(numPy(q[0]), q[1], () => setTimeout(next, 250)); } }; next(); }
  }
  function toneLesson() {
    const T = [[1, 'mā', '妈', 'মা', 'উঁচু ও সমান — গান ধরে রাখার মতো "আ———"', '5-5'], [2, 'má', '麻', 'শণ/অবশ', 'নিচ থেকে উপরে — বাংলায় অবাক হয়ে "কী?"', '3-5'], [3, 'mǎ', '马', 'ঘোড়া', 'নেমে আবার একটু ওঠে — "আচ্ছা…" দ্বিধার সুরে; দ্রুত বললে শুধু নিচু থাকে', '2-1-4'], [4, 'mà', '骂', 'বকা দেওয়া', 'উঁচু থেকে ঝপ করে নামে — রেগে "না!"', '5-1'], [5, 'ma', '吗', 'প্রশ্নসূচক', 'হালকা, ছোট, চিহ্ন ছাড়া (নিউট্রাল টোন)', '']];
    const W = 520, H = 180, y = v => H - 20 - (v - 1) * 35, xs = [20, 120, 230, 330, 430];
    const paths = { 1: 'M0,' + y(5) + ' L80,' + y(5), 2: 'M0,' + y(3) + ' L80,' + y(5), 3: 'M0,' + y(2) + ' Q35,' + (y(1) + 18) + ' 50,' + y(1) + ' T80,' + y(4), 4: 'M0,' + y(5) + ' L80,' + y(1) };
    const svg = `<svg viewBox="0 0 ${W} ${H}" class="toneSvg" role="img" aria-label="চার টোনের সুরের রেখা">${[1, 2, 3, 4, 5].map(v => `<line x1="0" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${W - 4}" y="${y(v) - 3}" text-anchor="end" class="gt">${bn(v)}</text>`).join('')}${[1, 2, 3, 4].map(t => `<g transform="translate(${xs[t - 1]},0)"><path d="${paths[t]}" class="tl t${t}s"/><text x="40" y="${H - 2}" text-anchor="middle" class="gt2 t${t}">${t}ম</text></g>`).join('')}<circle cx="${xs[4] + 40}" cy="${y(3)}" r="6" class="t5f"/><text x="${xs[4] + 40}" y="${H - 2}" text-anchor="middle" class="gt2 t5">হালকা</text></svg>`;
    return `<p class="sub">চীনা ভাষায় একই উচ্চারণ ভিন্ন সুরে বললে অর্থ বদলে যায়। ১ (নিচু) থেকে ৫ (উঁচু) — কণ্ঠের উচ্চতা।</p>
    <div class="card">${svg}<div class="toneRows">${T.map(t => `<div class="toneRow"><button class="tb t${t[0]}" data-say="${t[2]}" data-py="${numPy(t[1])}"><b>${t[1]}</b><span class="zh">${t[2]}</span></button><div><b>${t[0] < 5 ? bn(t[0]) + 'ম টোন' : 'নিউট্রাল টোন'}</b> <span class="keys">${t[5] ? 'উচ্চতা ' + bn(t[5]) : ''}</span><div>${esc(t[4])}</div><div class="keys">${t[2]} = ${esc(t[3])}</div></div></div>`).join('')}</div>
    <p class="bnS" style="margin-top:12px">মনে রাখার বাক্য: <span class="zh">妈妈骂马吗？</span> ${cpy('Māma mà mǎ ma?')} — মা কি ঘোড়াকে বকছেন? ${playBtn('妈妈骂马吗？')}</p></div>
    <h2>টোন পরিবর্তনের নিয়ম (Tone sandhi)</h2>
    <div class="gCards">
      <div class="gCard"><b>১. দুটো ৩য় টোন পাশাপাশি</b><p>প্রথমটা ২য় টোন হয়ে যায় (লেখায় বদলায় না)।</p><p><span class="zh">你好</span> ${cpy('nǐ hǎo')} → উচ্চারণ ${cpy('ní hǎo')} ${playBtn('你好')}</p><p><span class="zh">很好</span> ${cpy('hěn hǎo')} → ${cpy('hén hǎo')} ${playBtn('很好')}</p></div>
      <div class="gCard"><b>২. 不 (bù)</b><p>৪র্থ টোনের আগে ২য় টোন: ${cpy('bú')}।</p><p><span class="zh">不是</span> ${cpy('bú shì')} ${playBtn('不是')} · <span class="zh">不去</span> ${cpy('bú qù')} ${playBtn('不去')}</p><p>অন্য সময় ${cpy('bù')}: <span class="zh">不好</span> ${cpy('bù hǎo')} ${playBtn('不好')}</p></div>
      <div class="gCard"><b>৩. 一 (yī)</b><p>৪র্থ টোনের আগে ${cpy('yí')}, ১/২/৩ টোনের আগে ${cpy('yì')}। একা বা গোনার সময় ${cpy('yī')}।</p><p><span class="zh">一个</span> ${cpy('yí ge')} ${playBtn('一个')} · <span class="zh">一天</span> ${cpy('yì tiān')} ${playBtn('一天')}</p></div>
      <div class="gCard"><b>৪. হালকা (নিউট্রাল) টোন</b><p>শেষের শব্দাংশ ছোট ও হালকা: 吗, 呢, 的, 了 এবং দ্বিত্ব শব্দের দ্বিতীয়টা।</p><p><span class="zh">妈妈</span> ${cpy('māma')} ${playBtn('妈妈')} · <span class="zh">谢谢</span> ${cpy('xièxie')} ${playBtn('谢谢')}</p></div>
    </div>
    <h2>বাঙালিদের সাধারণ ভুল</h2>
    <div class="gCards">
      <div class="gCard"><b>p, t, k, q, ch, c</b><p>বাংলা প/ট/ক-এর মতো নরম নয় — জোরে বাতাস ছাড়তে হয় (মহাপ্রাণ: ফ/ঠ/খ-এর কাছাকাছি)।</p></div>
      <div class="gCard"><b>zh, ch, sh, r বনাম z, c, s</b><p>প্রথম দলে জিভ ওপরে গুটিয়ে নিতে হয়; দ্বিতীয় দলে জিভ দাঁতের পেছনে সোজা। <span class="zh">四</span> sì ${playBtn('四')} বনাম <span class="zh">是</span> shì ${playBtn('是')}</p></div>
      <div class="gCard"><b>ü</b><p>বাংলায় নেই। "ই" বলো, কিন্তু ঠোঁট "উ"-এর মতো গোল রাখো। <span class="zh">女</span> nǚ ${playBtn('女')} বনাম <span class="zh">怒</span> nù ${playBtn('怒')}</p></div>
      <div class="gCard"><b>-n বনাম -ng</b><p><span class="zh">三</span> sān (ন) ${playBtn('三')} বনাম <span class="zh">桑</span> sāng (ং) ${playBtn('桑')} — অর্থ আলাদা!</p></div>
    </div>`;
  }
  // টোন শোনার খেলা
  let D = { score: 0, n: 0, cur: null };
  function drill() {
    const P = window.PINYIN, box = $('#pyBox');
    const pool = []; Object.values(P.GRID).forEach(c => c[1].forEach((t, i) => { if (t) pool.push([t[0], t[1], i + 1, c[0]]); }));
    const next = () => { D.cur = pool[Math.random() * pool.length | 0]; D.done = false; render(); setTimeout(() => say(D.cur[1]), 200); };
    const render = () => {
      box.innerHTML = `<p class="sub">শব্দটা শোনো, তারপর কোন টোন তা বেছে নাও। পিনইন বানান দেখে টোন বলতে পারলে আরও ভালো।</p>
      <div class="card" style="max-width:620px;text-align:center"><div class="meta"><span>স্কোর ${bn(D.score)}/${bn(D.n)}</span><label class="keys" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="drSpell" ${D.spell ? 'checked' : ''}> বানান দেখাও</label></div>
      <button class="btn pri" id="drPlay" style="font-size:22px;min-height:64px;padding:0 32px;margin:14px 0">🔊 আবার শোনো</button>
      <div class="pyBig" style="min-height:52px">${D.spell || D.done ? esc(D.cur[3]) : ''}</div>
      <div class="toneBtns" id="drOpts" style="justify-content:center">${[1, 2, 3, 4].map(t => `<button class="tb t${t}" data-t="${t}"><b>${bn(t)}</b><small>${['', '¯ সমান', '/ ওঠা', '∨ নামা-ওঠা', '\\ নামা'][t]}</small></button>`).join('')}</div>
      <div class="fb" id="drFb"></div></div>`;
      $('#drPlay').onclick = () => say(D.cur[1]);
      $('#drSpell').onchange = e => { D.spell = e.target.checked; render(); };
      $('#drOpts').onclick = e => { const b = e.target.closest('[data-t]'); if (!b || D.done) return; D.done = true; D.n++; const ok = +b.dataset.t === D.cur[2]; if (ok) D.score++;
        b.classList.add(ok ? 'right' : 'wrong'); $(`#drOpts [data-t="${D.cur[2]}"]`).classList.add('right');
        A() && A().react(ok);
        $('#drFb').innerHTML = `${ok ? 'ঠিক!' : 'এটা ছিল'} <b>${cpy(D.cur[0])}</b> <span class="zh">${esc(D.cur[1])}</span> — ${bn(D.cur[2])}ম টোন`; setTimeout(next, ok ? 1300 : 2300); };
    };
    next();
  }

  // ======================= গ্রামার =======================
  let gLv = 1;
  const gDone = () => store.get('gdone', {}), gNotes = () => store.get('gnotes', {});
  function showGrammar() {
    const G = window.HSK_GRAMMAR || [];
    tabs($('#gTabs'), [1, 2, 3, 4, 5, 6].map(l => [String(l), 'HSK ' + LV[l]]), String(gLv), v => { gLv = +v; renderGrammar(); });
    renderGrammar();
  }
  function renderGrammar() {
    const G = (window.HSK_GRAMMAR || []).map((g, i) => ({ ...g, id: 'g' + i })).filter(g => g.l === gLv), done = gDone(), notes = gNotes();
    const nd = G.filter(g => done[g.t]).length;
    $('#gBox').innerHTML = `<div class="meta" style="margin-bottom:10px"><span>HSK ${LV[gLv]}: ${bn(G.length)}টি গ্রামার পয়েন্ট · শেখা ${bn(nd)}</span><span class="prog" style="width:160px;margin:0"><i style="width:${G.length ? 100 * nd / G.length : 0}%"></i></span></div>` +
      G.map(g => `<details class="gPoint" ${done[g.t] ? 'data-done' : ''}><summary><span class="zh gT">${esc(g.t)}</span><span class="gBn">${esc(g.bn)}</span>${done[g.t] ? '<span class="lvtag">✓ শেখা</span>' : ''}</summary>
        <div class="gBody"><div class="pattern">${esc(g.p)}</div><p>${esc(g.ex)}</p>
        <div class="egs">${g.eg.map((e, i) => `<div class="eg">${playBtn(e[0].split('/').join(''))}<div><div class="zh egZ">${esc(e[0].split('/').join(''))}</div><div class="egP">${cpy(e[1].split('/').join(' '))}</div><div>${esc(e[2])}</div></div><button class="btn sm" data-ord="${g.id}|${i}">সাজাও</button></div>`).join('')}</div>
        <div class="ordBox" id="ord-${g.id}"></div>
        ${g.tip ? `<div class="tipBox">💡 ${esc(g.tip)}</div>` : ''}
        <label class="keys" style="display:block;margin-top:10px">ফাইনম্যান কৌশল: নিয়মটা নিজের ভাষায় এমনভাবে লেখো যেন ছোট ভাইকে বোঝাচ্ছ</label>
        <textarea data-note="${esc(g.t)}" rows="2" style="width:100%" placeholder="নিজের ভাষায় ব্যাখ্যা + নিজের একটা উদাহরণ…">${esc(notes[g.t] || '')}</textarea>
        <label class="stat" style="border:0"><span>এই পয়েন্টটা আমি বুঝেছি</span><input type="checkbox" data-done="${esc(g.t)}" ${done[g.t] ? 'checked' : ''}></label></div></details>`).join('');
    const box = $('#gBox');
    box.oninput = e => { const t = e.target.closest('[data-note]'); if (t) { const n = gNotes(); t.value.trim() ? n[t.dataset.note] = t.value : delete n[t.dataset.note]; store.set('gnotes', n); } };
    box.onchange = e => { const t = e.target.closest('[data-done]'); if (t) { const d = gDone(); t.checked ? d[t.dataset.done] = 1 : delete d[t.dataset.done]; store.set('gdone', d); if (t.checked) A() && A().react(true); const open = t.closest('details'); renderGrammar(); } };
    box.onclick = e => { const b = e.target.closest('[data-ord]'); if (!b) return; const [id, i] = b.dataset.ord.split('|'); const all = (window.HSK_GRAMMAR || []).map((g, k) => ({ ...g, id: 'g' + k })); const g = all.find(x => x.id === id); order($('#ord-' + id), g.eg[+i]); };
  }
  function order(el, e) {
    const zh = e[0].split('/'), py = e[1].split('/'); const out = [];
    const parts = shuffle(zh.map((c, i) => ({ c, p: py[i], i })));
    el.innerHTML = `<div class="keys">বাংলা: ${esc(e[2])} — খণ্ডগুলো ঠিক ক্রমে চাপো</div><div class="chips ordOut"></div><div class="chips ordPool" style="border-style:solid">${parts.map(o => `<button class="chip zh" data-i="${o.i}"><small>${esc(o.p)}</small>${esc(o.c)}</button>`).join('')}</div><div class="fb"></div>`;
    const outEl = el.querySelector('.ordOut'), fb = el.querySelector('.fb');
    el.querySelector('.ordPool').onclick = ev => { const b = ev.target.closest('.chip'); if (!b || b.classList.contains('used')) return; out.push(+b.dataset.i); b.classList.add('used'); const c = b.cloneNode(true); c.classList.remove('used'); outEl.appendChild(c);
      if (out.length === zh.length) { const ok = out.every((v, k) => v === k); fb.className = 'fb ' + (ok ? 'ok' : 'bad'); fb.textContent = ok ? 'একদম ঠিক!' : 'ক্রম মেলেনি — সঠিক: ' + zh.join(' '); A() && A().react(ok); say(zh.join('')); } };
    outEl.onclick = () => { if (out.length === zh.length) return; const i = out.pop(); if (i === undefined) return; outEl.lastElementChild.remove(); el.querySelector(`.ordPool .chip[data-i="${i}"]`).classList.remove('used'); };
  }

  // ======================= গল্প ও কথোপকথন =======================
  let stLv = 0, stOpen = null, stPy = true, stBn = true, playing = null;
  function showStories() {
    tabs($('#stTabs'), [['0', 'সব']].concat([1, 2, 3, 4, 5, 6].map(l => [String(l), 'HSK ' + LV[l]])), String(stLv), v => { stLv = +v; stOpen = null; renderStories(); });
    renderStories();
  }
  function stopPlay() { playing = null; try { speechSynthesis.cancel(); } catch (e) {} $$('.sLine.now').forEach(x => x.classList.remove('now')); }
  function renderStories() {
    const S = window.HSK_STORIES || [], box = $('#stBox'); stopPlay();
    if (stOpen === null) {
      const list = S.map((s, i) => ({ s, i })).filter(x => !stLv || x.s.l === stLv);
      box.innerHTML = `<div class="stList">${list.map(({ s, i }) => `<button class="stCard" data-st="${i}"><span class="lvtag">HSK ${LV[s.l]} · ${s.k === 'dialogue' ? 'কথোপকথন' : 'গল্প'}</span><span class="zh stT">${esc(s.t)}</span><b>${esc(s.bn)}</b><span class="keys">${esc(s.scene)}</span></button>`).join('')}</div>`;
      box.onclick = e => { const b = e.target.closest('[data-st]'); if (b) { stOpen = +b.dataset.st; renderStories(); scrollTo(0, 0); } };
      return;
    }
    const s = S[stOpen];
    box.innerHTML = `<button class="btn sm" id="stBack">← সব গল্প</button>
      <h2 style="margin-top:12px"><span class="zh">${esc(s.t)}</span> · ${esc(s.bn)}</h2><p class="sub">${esc(s.scene)}</p>
      <div class="bar"><button class="btn pri" id="stAll">▶ পুরোটা শোনো</button><button class="btn" id="stShadow">🗣 শ্যাডোয়িং (শুনে পেছনে পেছনে বলো)</button><button class="btn" id="stStop">■ থামাও</button>
      <label class="keys" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="stPy" ${stPy ? 'checked' : ''}> পিনইন</label><label class="keys" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="stBn" ${stBn ? 'checked' : ''}> বাংলা</label></div>
      <div class="card sLines ${stPy ? '' : 'noPy'} ${stBn ? '' : 'noBn'}">${s.lines.map((l, i) => `<div class="sLine" data-li="${i}">${l[0] ? `<span class="who">${esc(l[0])}</span>` : ''}<div class="sTxt"><div class="zh sZ">${esc(l[1])}</div><div class="sP">${cpy(l[2])}</div><div class="sB">${esc(l[3])}</div></div><span class="say">🔊</span></div>`).join('')}</div>
      <h2>মূল শব্দ</h2><div class="fam">${s.words.map(w => `<button data-w="${esc(w)}"><span class="zh">${esc(w)}</span>${A() && A().byH()[w] ? ' <small>' + esc(A().byH()[w][5]) + '</small>' : ''}</button>`).join('')}</div>
      <div class="tipBox" style="margin-top:14px">💡 পদ্ধতি: (১) বাংলা লুকিয়ে শোনো ও বোঝার চেষ্টা করো → (২) পিনইন দেখে প্রতিটি লাইন শ্যাডো করো → (৩) পিনইনও লুকিয়ে শুধু অক্ষর দেখে জোরে পড়ো → (৪) পরের দিন বাংলা দেখে চীনা বলার চেষ্টা করো।</div>`;
    $('#stBack').onclick = () => { stOpen = null; renderStories(); };
    $('#stPy').onchange = e => { stPy = e.target.checked; $('.sLines').classList.toggle('noPy', !stPy); };
    $('#stBn').onchange = e => { stBn = e.target.checked; $('.sLines').classList.toggle('noBn', !stBn); };
    $('#stStop').onclick = stopPlay;
    const run = (shadow) => { stopPlay(); const token = {}; playing = token; let i = 0;
      const step = () => { if (playing !== token || i >= s.lines.length) { if (playing === token) stopPlay(); return; }
        $$('.sLine').forEach((x, k) => x.classList.toggle('now', k === i)); const el = $(`.sLine[data-li="${i}"]`); el && el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const txt = s.lines[i][1]; i++;
        const ok = say(txt, () => setTimeout(step, shadow ? Math.min(6000, 700 + txt.length * 330) : 400));
        if (!ok) setTimeout(step, 1500); };
      step(); };
    $('#stAll').onclick = () => run(false); $('#stShadow').onclick = () => run(true);
    box.onclick = e => { const w = e.target.closest('[data-w]'); if (w) { A() && A().openWord(w.dataset.w); return; } const l = e.target.closest('.sLine'); if (l) { stopPlay(); l.classList.add('now'); say(s.lines[+l.dataset.li][1], () => l.classList.remove('now')); } };
  }

  // ======================= কৌশল ও টুল =======================
  const METHODS = [
    ['ব্যবধানযুক্ত পুনরাবৃত্তি', 'Spaced Repetition', 'জার্মানি · হারমান এবিংহাউস, ১৮৮৫', 'এবিংহাউস দেখিয়েছিলেন, নতুন তথ্য একদিনেই অনেকটা ভুলে যাই ("ভুলে যাওয়ার রেখা")। কিন্তু ঠিক ভোলার মুখে আবার দেখলে স্মৃতি প্রতিবার আরও দীর্ঘস্থায়ী হয়।', 'রিভিউ (SRS) ট্যাব প্রতিদিন খোলো — অ্যাপ নিজেই হিসাব করে কোন শব্দ কবে আসবে।', '#review'],
    ['লাইটনার বাক্স', 'Leitner System', 'জার্মানি/অস্ট্রিয়া · সেবাস্টিয়ান লাইটনার, ১৯৭০-এর দশক', 'ফ্ল্যাশকার্ড ৫টা বাক্সে থাকে। ঠিক উত্তর দিলে কার্ড পরের বাক্সে যায় (কম দেখা হয়), ভুল হলে প্রথম বাক্সে ফেরে।', 'নিচে তোমার শব্দগুলো কোন বাক্সে আছে দেখো। কাগজের কার্ডেও করতে পারো।', ''],
    ['স্মৃতির প্রাসাদ', 'Method of Loci', 'প্রাচীন গ্রিস · কবি সিমোনিদিস', 'চেনা জায়গার (নিজের বাড়ি) প্রতিটি কোণে একটা করে শব্দের ছবি "রেখে" আসো। পরে মনে মনে বাড়ি ঘুরলেই শব্দগুলো ফিরে আসে।', 'উদাহরণ: দরজায় 门 (mén), ফ্রিজে 冰箱, বিছানায় 睡觉। শব্দের পাতায় "মনে রাখার কৌশল" ঘরে লিখে রাখো।', '#words'],
    ['সক্রিয় স্মরণ', 'Active Recall / Testing Effect', 'যুক্তরাষ্ট্র · রডিগার ও কারপিক, ২০০৬', 'বারবার পড়ার চেয়ে নিজেকে পরীক্ষা করলে অনেক বেশি মনে থাকে। মস্তিষ্ক থেকে তথ্য "টেনে আনার" চেষ্টাটাই স্মৃতি গড়ে।', 'টাইপিং-এ "লুকাও" মোড আর কুইজ ব্যবহার করো।', '#pinyin'],
    ['ফাইনম্যান কৌশল', 'Feynman Technique', 'যুক্তরাষ্ট্র · রিচার্ড ফাইনম্যান (নোবেলজয়ী পদার্থবিদ)', 'যা শিখলে, সহজ ভাষায় এমনভাবে লেখো যেন একজন শিশুকে বোঝাচ্ছ। যেখানে আটকে যাও, সেটাই তোমার দুর্বল জায়গা — আবার পড়ো।', 'প্রতিটি গ্রামার পয়েন্টে "নিজের ভাষায়" লেখার ঘর আছে।', '#grammar'],
    ['পোমোডোরো', 'Pomodoro Technique', 'ইতালি · ফ্রান্সেসকো সিরিলো, ১৯৮০-এর দশক', '২৫ মিনিট পূর্ণ মনোযোগে পড়া, ৫ মিনিট বিরতি; চার দফা পর লম্বা বিরতি। ছোট লক্ষ্য মনকে তাড়াহুড়ো আর ক্লান্তি থেকে বাঁচায়।', 'নিচের টাইমারটা চালু করে পড়া শুরু করো।', ''],
    ['শ্যাডোয়িং', 'Shadowing', 'জাপানের দোভাষী প্রশিক্ষণ; আলেকজান্ডার আর্গুয়েলেস জনপ্রিয় করেন', 'নেটিভ উচ্চারণ শুনে এক-দুই সেকেন্ড পেছনে পেছনে জোরে একই কথা বলা। উচ্চারণ, টোন আর বলার গতি একসাথে উন্নত হয়।', 'গল্প সেকশনে "শ্যাডোয়িং" বোতাম প্রতিটি লাইনের পর তোমার বলার সময় দেয়।', '#stories'],
    ['খণ্ডে ভাগ করা', 'Chunking', 'যুক্তরাষ্ট্র · জর্জ মিলার, ১৯৫৬ ("৭±২")', 'মানুষ একসাথে মোটামুটি ৭টা টুকরো মনে রাখতে পারে। বাক্যকে অর্থপূর্ণ খণ্ডে ভাগ করলে প্রতিটা খণ্ড একটা টুকরো হয়ে যায়।', 'বাক্য অনুশীলন আর গ্রামারের "সাজাও" খেলা।', '#sentence'],
    ['ঘটক উপাদান কাহিনি', 'Component Stories (Heisig)', 'যুক্তরাষ্ট্র/জাপান · জেমস হাইসিগ, "Remembering the Kanji/Hanzi"', 'প্রতিটি অক্ষর ছোট উপাদানে ভাঙো, তারপর উপাদানগুলো দিয়ে একটা ছোট্ট গল্প বানাও। যেমন 休 = 人 (মানুষ) + 木 (গাছ) → মানুষ গাছে হেলান দিয়ে বিশ্রাম নেয়।', 'শব্দের পাতায় radical আর প্রতিটি অক্ষরের অর্থ দেখো, নিজের গল্প লেখো।', '#words'],
    ['দ্বৈত সংকেত', 'Dual Coding', 'কানাডা · অ্যালান পাইভিও, ১৯৭১', 'শব্দ + ছবি + শব্দধ্বনি একসাথে মাথায় গেলে স্মৃতিতে একাধিক "পথ" তৈরি হয়।', 'অক্ষরের ঘর, টোনের রং আর উচ্চারণ একসাথে দেখো-শোনো। নিজে ছোট ছবি আঁকো।', ''],
    ['মিশিয়ে অনুশীলন', 'Interleaving', 'যুক্তরাষ্ট্র · রোরার ও টেলর, ২০০৭', 'একই ধরনের প্রশ্ন একটানা না করে বিভিন্ন ধরন মিশিয়ে অনুশীলন করলে আসল পরীক্ষায় ভালো হয়।', 'মিশ্র কুইজ — অর্থ, অক্ষর, শোনা একসাথে।', '#quiz'],
    ['বোধগম্য ইনপুট', 'Comprehensible Input', 'যুক্তরাষ্ট্র · স্টিফেন ক্র্যাশেন', 'যা প্রায় বোঝো (৯০%) এমন অনেক কিছু শুনলে ও পড়লে ভাষা স্বাভাবিকভাবে মাথায় বসে যায়।', 'নিজের লেভেলের গল্প বারবার শোনো।', '#stories'],
    ['জোরে পড়ে মুখস্থ', '熟读成诵 (Shúdú chéngsòng)', 'চীন · কনফুসীয় শিক্ষার ঐতিহ্য', '"বারবার পড়তে পড়তে মুখস্থ হয়ে যায়।" চীনা স্কুলে আজও ছাত্ররা প্রতিদিন সকালে জোরে পাঠ পড়ে (早读)।', 'প্রতিদিন সকালে একটা গল্প ৩ বার জোরে পড়ো।', '#stories'],
    ['কাইজেন', 'Kaizen (改善)', 'জাপান · ক্রমাগত ছোট উন্নতি', 'প্রতিদিন ১% উন্নতি — বিশাল লক্ষ্যের চাপ নয়, ছোট নিয়মিত পদক্ষেপ। এক বছরে বিশাল পরিবর্তন।', 'দৈনিক লক্ষ্য ছোট রাখো (১০–২০টা শব্দ) কিন্তু একদিনও বাদ দিও না।', '#home'],
    ['ঘুমের আগে রিভিউ', 'Sleep Consolidation', 'স্নায়ুবিজ্ঞান গবেষণা', 'ঘুমের সময় মস্তিষ্ক দিনের শেখা জিনিস স্থায়ী স্মৃতিতে সাজায়। ঘুমের আগে ১০ মিনিট রিভিউ খুব কার্যকর।', 'রাতে শোয়ার আগে রিভিউ (SRS) একবার।', '#review'],
    ['মাইন্ড ম্যাপ', 'Mind Mapping', 'যুক্তরাজ্য · টনি বুজান', 'একটা কেন্দ্রীয় শব্দ থেকে শাখা-প্রশাখায় সম্পর্কিত শব্দ সাজালে পুরো "পরিবার" একসাথে মনে থাকে।', 'শব্দের পাতায় "শব্দ-পরিবার" — 学 থেকে 学生, 学校, 学习…', '#words'],
    ['শরীর দিয়ে শেখা', 'Total Physical Response', 'যুক্তরাষ্ট্র · জেমস অ্যাশার', 'ক্রিয়াপদ বলার সময় কাজটা অভিনয় করো — 站 (দাঁড়াও) বলে দাঁড়াও, 坐 বলে বসো। শরীরের নড়াচড়া স্মৃতিকে জোরালো করে।', 'HSK ১–২-এর ক্রিয়াপদ অভিনয় করে বলো।', ''],
    ['কর্নেল নোট', 'Cornell Notes', 'যুক্তরাষ্ট্র · ওয়াল্টার পক, কর্নেল বিশ্ববিদ্যালয়', 'খাতার পাতা তিন ভাগ: বাঁয়ে প্রশ্ন/মূল শব্দ, ডানে নোট, নিচে সারাংশ। পরে ডান পাশ ঢেকে বাঁয়ের প্রশ্ন দেখে নিজেকে পরীক্ষা করো।', 'গ্রামার পয়েন্ট খাতায় এভাবে লেখো: বাঁয়ে গঠন, ডানে উদাহরণ।', '#grammar']
  ];
  let pomo = { left: 25 * 60, run: false, mode: 'work', t: 0, rounds: 0 };
  function showMethods() {
    $('#mBox').innerHTML = `<div class="grid2"><div><div class="mList">${METHODS.map(m => `<div class="mCard"><div class="mHead"><b>${esc(m[0])}</b><span class="keys">${esc(m[1])}</span></div><div class="lvtag" style="margin:4px 0">${esc(m[2])}</div><p>${esc(m[3])}</p><div class="tipBox">এই অ্যাপে: ${esc(m[4])} ${m[5] ? `<a href="${m[5]}">চলো →</a>` : ''}</div></div>`).join('')}</div></div>
      <aside class="side"><div class="card"><b>পোমোডোরো টাইমার</b><div class="pomo" id="pomoT">২৫:০০</div><div class="keys" id="pomoM" style="text-align:center">পড়ার সময়</div>
        <div class="bar" style="justify-content:center;margin-top:10px"><button class="btn pri" id="pomoGo">শুরু</button><button class="btn" id="pomoReset">রিসেট</button></div>
        <div class="seg" id="pomoLen" style="display:flex;margin-top:6px"><button data-v="15">১৫ মি.</button><button data-v="25" class="on">২৫ মি.</button><button data-v="45">৪৫ মি.</button></div><div class="keys" id="pomoR" style="margin-top:8px">আজ শেষ: ${bn(store.get('pomo_' + new Date().toDateString(), 0))} দফা</div></div>
      <div class="card"><b>তোমার লাইটনার বাক্স</b><div id="leit" style="margin-top:8px"></div><div class="keys">বাক্স ১: প্রতিদিন · ২: ২–৩ দিন · ৩: ৪–৭ দিন · ৪: ৮–২০ দিন · ৫: ২১+ দিন (আয়ত্ত)</div></div></aside></div>`;
    const srs = A() ? A().srs() : {}; const box = [0, 0, 0, 0, 0];
    Object.values(srs).forEach(c => { const i = c.i || 0; box[i <= 1 ? 0 : i <= 3 ? 1 : i <= 7 ? 2 : i <= 20 ? 3 : 4]++; });
    const mx = Math.max(1, ...box);
    $('#leit').innerHTML = box.map((n, i) => `<div class="lv" style="grid-template-columns:60px minmax(0,1fr) 50px"><span>বাক্স ${bn(i + 1)}</span><div class="tr"><i style="width:${100 * n / mx}%;background:${['var(--red)', 'var(--gold)', 'var(--t4)', 'var(--t3)', 'var(--ok)'][i]}"></i></div><small>${bn(n)}</small></div>`).join('');
    const draw = () => { const m = Math.floor(pomo.left / 60), s = pomo.left % 60; $('#pomoT') && ($('#pomoT').textContent = bn(String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'))); $('#pomoM') && ($('#pomoM').textContent = pomo.mode === 'work' ? 'পড়ার সময় — ফোন দূরে রাখো' : 'বিরতি — উঠে একটু হাঁটো, পানি খাও'); $('#pomoGo') && ($('#pomoGo').textContent = pomo.run ? 'বিরতি দাও' : 'শুরু'); };
    let len = 25;
    $('#pomoLen').onclick = e => { const b = e.target.closest('button'); if (!b) return; len = +b.dataset.v; $$('#pomoLen button').forEach(x => x.classList.toggle('on', x === b)); if (!pomo.run) { pomo.mode = 'work'; pomo.left = len * 60; draw(); } };
    $('#pomoGo').onclick = () => { pomo.run = !pomo.run; clearInterval(pomo.t); if (pomo.run) pomo.t = setInterval(() => { pomo.left--; if (pomo.left <= 0) { if (window.FX) FX.finish({}); if (pomo.mode === 'work') { const k = 'pomo_' + new Date().toDateString(); store.set(k, store.get(k, 0) + 1); $('#pomoR') && ($('#pomoR').textContent = 'আজ শেষ: ' + bn(store.get(k, 0)) + ' দফা'); pomo.mode = 'break'; pomo.left = 5 * 60; } else { pomo.mode = 'work'; pomo.left = len * 60; } } draw(); }, 1000); draw(); };
    $('#pomoReset').onclick = () => { clearInterval(pomo.t); pomo = { left: len * 60, run: false, mode: 'work', t: 0 }; draw(); };
    draw();
  }

  addEventListener('hashchange', () => { if (playing) stopPlay(); });
  window.LEARN = { show(v) { stopPlay(); if (v === 'sounds') showSounds(); else if (v === 'grammar') showGrammar(); else if (v === 'stories') showStories(); else if (v === 'methods') showMethods(); } };
})();
