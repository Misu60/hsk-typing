/*
 * topics.js — বিষয়ভিত্তিক শব্দ (#topics)
 *  HSK-র শব্দগুলো বিষয় অনুযায়ী: পরিবার, খাবার, পশুপাখি, যন্ত্রপাতি, যানবাহন… (data/topics.js)।
 *  - বিষয় বাছলে সেই বিষয়ের সব শব্দ: অক্ষর, রঙিন পিনইন, বাংলা ও ইংরেজি অর্থ, HSK লেভেল।
 *  - শব্দে চাপলে উচ্চারণ শোনা যায়, ⓘ চাপলে বিস্তারিত (শব্দ-পরিবার, উদাহরণ)।
 *  - বিষয়ের ভেতরে খোঁজা, লেভেল বাছাই, “সব শোনো”, আর নিজেকে যাচাই করতে অর্থ/পিনইন লুকানো।
 *  শুধু অ্যাপের চলতি শব্দতালিকা (HSK 2.0 বা 3.0) থেকে দেখায়; অন্য কোনো অংশের কাজ বদলায় না।
 */
(function () {
  const $ = s => document.querySelector(s);
  const A = () => window.APP;
  const EN = () => window.HSK_LANG === 'en';
  const L = (bn, en) => (EN() ? en : bn);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const N = n => (EN() ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  let cur = null, q = '', lv = 0, hidePy = false, hideMean = false, play = 0;
  const wordsOf = t => { const by = A().byH(); return t.w.split(/\s+/).map(h => by[h]).filter(Boolean); };

  function show() { const v = $('#v-topics'); if (!v) return; if (cur) return topic(cur); list(); }
  function list() {
    const v = $('#v-topics'), T = window.HSK_TOPICS || []; play++;
    v.innerHTML = `<h1>${L('বিষয়ভিত্তিক শব্দ', 'Words by topic')} <span class="zh" style="color:var(--red)">主题词汇</span></h1>
      <p class="sub">${L('পরিবার, খাবার, পশুপাখি, যন্ত্রপাতি, যানবাহন… — একই বিষয়ের শব্দ একসাথে শিখলে মনে রাখা সহজ হয়। একটা বিষয় বাছো।', 'Family, food, animals, tools, transport… — words on one theme are easier to remember together. Pick a topic.')}</p>
      <div class="tpGrid">${T.map(t => { const n = wordsOf(t).length; return n ? `<button class="tpCard" data-t="${t.id}"><span class="tpIc">${t.ic}</span><b>${esc(L(t.bn, t.en))}</b><span class="zh tpZh">${esc(t.zh)}</span><small>${N(n)} ${L('শব্দ', 'words')}</small></button>` : ''; }).join('')}</div>`;
    v.querySelector('.tpGrid').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; cur = b.dataset.t; q = ''; lv = 0; topic(cur); scrollTo(0, 0); };
  }
  function topic(id) {
    const v = $('#v-topics'), T = window.HSK_TOPICS || [], i = T.findIndex(t => t.id === id), t = T[i]; if (!t) { cur = null; return list(); }
    const all = wordsOf(t), lvs = [...new Set(all.map(w => w[0]))].sort((a, b) => a - b), LVN = l => (A().LVS && A().LVS[l]) || N(l);
    v.innerHTML = `<div class="bar"><button class="btn sm" id="tpBack">← ${L('সব বিষয়', 'All topics')}</button><span class="keys">${N(i + 1)}/${N(T.length)}</span></div>
      <h1>${t.ic} ${esc(L(t.bn, t.en))} <span class="zh" style="color:var(--red)">${esc(t.zh)}</span></h1>
      <div class="bar tpCtl"><input type="search" id="tpQ" value="${esc(q)}" placeholder="${L('এই বিষয়ে খোঁজো: অক্ষর, পিনইন, বাংলা…', 'Search this topic: character, pinyin, meaning…')}" style="flex:1;min-width:180px">
        <select id="tpLv" aria-label="HSK"><option value="0">${L('সব লেভেল', 'All levels')}</option>${lvs.map(l => `<option value="${l}" ${l === lv ? 'selected' : ''}>HSK ${LVN(l)}</option>`).join('')}</select></div>
      <div class="bar tpCtl"><button class="btn pri" id="tpAll">▶ ${L('সব শোনো', 'Play all')}</button><button class="btn sm ${hidePy ? 'on' : ''}" id="tpPy">${L('পিনইন লুকাও', 'Hide pinyin')}</button><button class="btn sm ${hideMean ? 'on' : ''}" id="tpMn">${L('অর্থ লুকাও', 'Hide meaning')}</button></div>
      <div class="meta" id="tpCount"></div>
      <div class="tpWords ${hidePy ? 'nopy' : ''} ${hideMean ? 'nomean' : ''}" id="tpW"></div>
      <div class="bar" style="margin-top:16px">${i > 0 ? `<button class="btn" data-go="${T[i - 1].id}">← ${T[i - 1].ic} ${esc(L(T[i - 1].bn, T[i - 1].en))}</button>` : ''}${i < T.length - 1 ? `<button class="btn pri" data-go="${T[i + 1].id}" style="margin-left:auto">${T[i + 1].ic} ${esc(L(T[i + 1].bn, T[i + 1].en))} →</button>` : ''}</div>`;
    const draw = () => {
      const s = q.trim().toLowerCase(), plain = x => A().strip ? A().strip(x).replace(/\s+/g, '') : x;
      const ws = all.filter(w => (!lv || w[0] === lv) && (!s || w[1].includes(s) || plain(w[2]).toLowerCase().includes(s.replace(/\s+/g, '')) || String(w[5]).toLowerCase().includes(s) || String(w[4]).toLowerCase().includes(s))).sort((a, b) => a[0] - b[0]);
      $('#tpCount').textContent = `${N(ws.length)} ${L('টি শব্দ', 'words')}`;
      $('#tpW').innerHTML = ws.map(w => `<div class="tpW" data-h="${esc(w[1])}"><button class="tpSay" data-say="${esc(w[1])}" aria-label="${L('শোনো', 'Listen')}"><span class="zh tpH">${esc(w[1])}</span><span class="py tpPy">${A().colorPy(w[2])}</span></button><div class="tpM"><b>${esc(window.HSK_LANG === 'en' ? String(w[4]).split(';').slice(0, 2).join(';') : w[5])}</b><small>${esc(String(w[4]).split(';').slice(0, 2).join(';'))}</small></div><span class="lvtag">HSK ${LVN(w[0])}</span><button class="btn sm tpInfo" data-info="${esc(w[1])}" aria-label="${L('বিস্তারিত', 'Details')}">ⓘ</button></div>`).join('') || `<p class="keys">${L('কিছু পাওয়া যায়নি।', 'Nothing found.')}</p>`;
    };
    draw();
    $('#tpBack').onclick = () => { cur = null; play++; list(); scrollTo(0, 0); };
    v.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { cur = b.dataset.go; q = ''; lv = 0; play++; topic(cur); scrollTo(0, 0); });
    $('#tpQ').oninput = e => { q = e.target.value; draw(); };
    $('#tpLv').onchange = e => { lv = +e.target.value; draw(); };
    $('#tpPy').onclick = () => { hidePy = !hidePy; $('#tpW').classList.toggle('nopy', hidePy); $('#tpPy').classList.toggle('on', hidePy); };
    $('#tpMn').onclick = () => { hideMean = !hideMean; $('#tpW').classList.toggle('nomean', hideMean); $('#tpMn').classList.toggle('on', hideMean); };
    $('#tpW').onclick = e => { const i = e.target.closest('[data-info]'); if (i) return A().openWord(i.dataset.info); const s = e.target.closest('[data-say]'); if (s) { play++; A().speak(s.dataset.say); const r = s.closest('.tpW'); r.classList.add('on', 'show'); setTimeout(() => r.classList.remove('on'), 1200); } };
    $('#tpAll').onclick = () => { const id0 = ++play, rows = [...document.querySelectorAll('#tpW .tpW')]; let k = 0;
      const step = () => { if (id0 !== play || k >= rows.length || !document.contains(rows[0])) { rows.forEach(r => r.classList.remove('on')); return; }
        rows.forEach(r => r.classList.remove('on')); const r = rows[k++]; r.classList.add('on'); r.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const ok = A().speak(r.dataset.h, 'zh-CN', () => setTimeout(step, 700)); if (ok === false) setTimeout(step, 1400); };
      step(); };
  }
  window.TOPICS = { open(id) { cur = id; q = ''; lv = 0; if (location.hash !== '#topics') location.hash = 'topics'; else show(); } };
  window.MORE_VIEWS = Object.assign(window.MORE_VIEWS || {}, { topics: show });
})();
