/*
 * daily.js — সারাদিনের কথা (#daily)
 *  সকালে ঘুম থেকে ওঠা থেকে রাতে ঘুমানো পর্যন্ত রোজকার চীনা কথোপকথন (data/daily-life.js)।
 *  - প্রতিটা লাইনে চাপলে শোনা যায়; “সব শোনো”, শ্যাডোয়িং (শুনে নিজে বলার বিরতি), আর রোল-প্লে:
 *    “我”-এর লাইন বাজে না — তুমি নিজে বলো, তারপর মিলিয়ে দেখো।
 *  - পিনইন বা অনুবাদ লুকিয়ে নিজেকে যাচাই করা যায়।
 *  মাইক্রোফোন ব্যবহার করা হয় না (গোপনীয়তা) — বলাটা তুমি নিজে শুনে মেলাও।
 */
(function () {
  const $ = s => document.querySelector(s);
  const A = () => window.APP;
  const EN = () => window.HSK_LANG === 'en';
  const L = (bn, en) => (EN() ? en : bn);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const N = n => (EN() ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  const toneOf = s => { const m = s.normalize('NFD').match(/[̄́̌̀]/); return m ? { '̄': 1, '́': 2, '̌': 3, '̀': 4 }[m[0]] : 5; };
  const cpy = p => esc(p).split(/(\s+)/).map(w => /\s/.test(w) ? w : `<span class="t${toneOf(w)}">${w}</span>`).join('');
  const seen = () => { try { return JSON.parse(localStorage.getItem('hsk_dailySeen') || '{}'); } catch (e) { return {}; } };
  const mark = id => { const s = seen(); s[id] = 1; try { localStorage.setItem('hsk_dailySeen', JSON.stringify(s)); } catch (e) {} };
  let cur = null, play = 0, hidePy = false, hideTr = false;

  function show() { const v = $('#v-daily'); if (!v) return; if (cur) return scene(cur); list(); }
  function list() {
    const v = $('#v-daily'), D = window.HSK_DAILY || [], P = window.HSK_DAILY_PHRASES || [], sn = seen(); play++;
    v.innerHTML = `<h1>${L('সারাদিনের কথা', 'A day in Chinese')} <span class="zh" style="color:var(--red)">一天的中文</span></h1>
      <p class="sub">${L('ঘুম থেকে ওঠা, নাশতা, মেট্রো, ক্লাস-অফিস, দোকান, ডাক্তার… — একজন মানুষ সারাদিন যা যা বলে, সেই কথোপকথনগুলো সময় ধরে সাজানো। প্রতিটা লাইন শোনো, শ্যাডোয়িং করো, রোল-প্লেতে নিজে বলো।', 'Waking up, breakfast, the metro, class and work, shops, the doctor… the conversations a person has through a day, in time order. Listen, shadow, and speak your part in role-play.')}</p>
      <div class="dlLine">${D.map(s => `<button class="dlCard ${sn[s.id] ? 'seen' : ''}" data-id="${s.id}"><time>${s.time}</time><span class="dlIc">${s.ic}</span><b class="zh">${esc(s.zh)}</b><span>${esc(EN() ? s.en : s.bn)}</span><small>${N(s.lines.length)} ${L('লাইন', 'lines')}${sn[s.id] ? ' · ✓' : ''}</small></button>`).join('')}</div>
      <h2>${L('সবসময় কাজে লাগে', 'Always useful')}</h2>
      <div class="dlPh">${P.map(g => `<div class="card"><b>${g[0]} ${esc(EN() ? g[2] : g[1])}</b>${g[3].map(p => `<button class="dlP" data-zh="${esc(p[0])}"><span class="zh">${esc(p[0])}</span><span class="py">${cpy(p[1])}</span><small>${esc(EN() ? p[3] : p[2])}</small></button>`).join('')}</div>`).join('')}</div>`;
    v.querySelector('.dlLine').onclick = e => { const b = e.target.closest('[data-id]'); if (!b) return; cur = b.dataset.id; scene(cur); scrollTo(0, 0); };
    v.querySelector('.dlPh').onclick = e => { const b = e.target.closest('[data-zh]'); if (b) A().speak(b.dataset.zh.replace(/……/g, '')); };
  }
  function scene(id) {
    const v = $('#v-daily'), D = window.HSK_DAILY || [], i = D.findIndex(s => s.id === id), s = D[i]; if (!s) { cur = null; return list(); } play++;
    const me = '我';
    v.innerHTML = `<div class="bar"><button class="btn sm" id="dlBack">← ${L('সব দৃশ্য', 'All scenes')}</button><span class="keys">${s.time} · ${N(i + 1)}/${N(D.length)}</span></div>
      <h1>${s.ic} <span class="zh">${esc(s.zh)}</span></h1><p class="sub">${esc(EN() ? s.en : s.bn)}</p>
      <div class="bar dlCtl"><button class="btn pri" id="dlAll">▶ ${L('সব শোনো', 'Play all')}</button><button class="btn" id="dlSh">🗣 ${L('শ্যাডোয়িং', 'Shadowing')}</button><button class="btn" id="dlRole">🎭 ${L('রোল-প্লে: তুমি “我”', 'Role-play: you are “我”')}</button>
        <button class="btn sm ${hidePy ? 'on' : ''}" id="dlPy">${L('পিনইন লুকাও', 'Hide pinyin')}</button><button class="btn sm ${hideTr ? 'on' : ''}" id="dlTr">${L('অনুবাদ লুকাও', 'Hide translation')}</button></div>
      <div class="dlLines ${hidePy ? 'nopy' : ''} ${hideTr ? 'notr' : ''}" id="dlLines">${s.lines.map((l, k) => `<button class="dlL ${l[0] === me ? 'me' : ''}" data-k="${k}"><i class="zh">${esc(l[0])}</i><span class="zh dlZ">${esc(l[1])}</span><span class="py">${cpy(l[2])}</span><small>${esc(EN() ? l[4] : l[3])}</small></button>`).join('')}</div>
      <h2>${L('মূল শব্দ ও কাঠামো', 'Key words & patterns')}</h2>
      <div class="dlKeys">${s.keys.map(k => `<button class="dlP" data-zh="${esc(k[0].replace(/…/g, ''))}"><span class="zh">${esc(k[0])}</span><span class="py">${cpy(k[1])}</span><small>${esc(EN() ? k[3] : k[2])}</small></button>`).join('')}</div>
      <div class="bar" style="margin-top:16px">${i > 0 ? `<button class="btn" data-go="${D[i - 1].id}">← ${esc(D[i - 1].zh)}</button>` : ''}${i < D.length - 1 ? `<button class="btn pri" data-go="${D[i + 1].id}" style="margin-left:auto">${esc(D[i + 1].zh)} →</button>` : ''}</div>`;
    mark(id);
    const lines = [...v.querySelectorAll('.dlL')];
    $('#dlBack').onclick = () => { cur = null; list(); scrollTo(0, 0); };
    v.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { cur = b.dataset.go; scene(cur); scrollTo(0, 0); });
    $('#dlLines').onclick = e => { const b = e.target.closest('.dlL'); if (!b) return; play++; lines.forEach(x => x.classList.remove('on', 'you')); b.classList.add('on'); A().speak(s.lines[+b.dataset.k][1]); };
    v.querySelector('.dlKeys').onclick = e => { const b = e.target.closest('[data-zh]'); if (b) A().speak(b.dataset.zh); };
    $('#dlPy').onclick = () => { hidePy = !hidePy; $('#dlLines').classList.toggle('nopy', hidePy); $('#dlPy').classList.toggle('on', hidePy); };
    $('#dlTr').onclick = () => { hideTr = !hideTr; $('#dlLines').classList.toggle('notr', hideTr); $('#dlTr').classList.toggle('on', hideTr); };
    const run = mode => { const id0 = ++play; let k = 0;
      const step = () => { if (id0 !== play || !document.contains(lines[0]) || k >= lines.length) { lines.forEach(x => x.classList.remove('on', 'you')); return; }
        lines.forEach(x => x.classList.remove('on', 'you')); const el = lines[k], l = s.lines[k], text = l[1]; k++;
        el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        if (mode === 'role' && l[0] === me) { el.classList.add('you'); setTimeout(() => { if (id0 !== play) return; el.classList.add('on'); A().speak(text, 'zh-CN', () => setTimeout(step, 500)); }, 1500 + [...text].length * 380); return; }
        el.classList.add('on'); const gap = mode === 'shadow' ? 800 + [...text].length * 300 : 350;
        const ok = A().speak(text, 'zh-CN', () => setTimeout(step, gap)); if (ok === false) setTimeout(step, 1200 + [...text].length * 200); };
      step(); };
    $('#dlAll').onclick = () => run('all'); $('#dlSh').onclick = () => run('shadow'); $('#dlRole').onclick = () => run('role');
  }
  window.MORE_VIEWS = Object.assign(window.MORE_VIEWS || {}, { daily: show });
})();
