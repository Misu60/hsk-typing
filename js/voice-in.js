/*
 * voice-in.js — ভয়েস টাইপিং ও সাথে সাথে অনুবাদ (#voice)
 *  - মাইকে চাপ দিয়ে চীনা, বাংলা বা ইংরেজিতে বলো; কথা লেখা হয়ে ঘরে ওঠে।
 *  - চীনা বললে: শব্দে ভাগ করে পিনইন + প্রতিটা শব্দের বাংলা অর্থ (অফলাইন অভিধান)।
 *  - বাংলা/ইংরেজি বললে: মিলে যাওয়া চীনা শব্দ দেখায় (অফলাইন অভিধান)।
 *  - চাইলে "পুরো বাক্য অনুবাদ (অনলাইন)" চালু করা যায় — তখন শুধু লেখাটা MyMemory অনুবাদ সার্ভিসে যায়।
 *  - ব্রাউজারের কথা-চেনা (Web Speech) কিছু ব্রাউজারে (যেমন Chrome) অডিও তাদের সার্ভারে পাঠিয়ে লেখা বানায় — পাতায় জানানো আছে।
 *    এটা না থাকলে (যেমন অ্যান্ড্রয়েড অ্যাপের ভেতরে) ফোনের কি-বোর্ডের 🎤 বোতাম দিয়ে বললেও একই ঘরে লেখা ওঠে।
 */
(function () {
  const $ = s => document.querySelector(s);
  const A = () => window.APP;
  const EN = () => window.HSK_LANG === 'en';
  const L = (bn, en) => (EN() ? en : bn);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const LANGS = { zh: ['zh-CN', '中文', 'চীনা'], bn: ['bn-BD', 'বাংলা', 'Bangla'], en: ['en-US', 'English', 'ইংরেজি'] };
  let rec = null, on = false, built = false, mtTimer = 0, mtSeq = 0;

  function stop() { on = false; try { rec && rec.stop(); } catch (e) {} const b = $('#vcMic'); if (b) b.classList.remove('on'); }
  addEventListener('hashchange', () => { if (location.hash !== '#voice') stop(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  function mic() {
    if (on) return stop();
    if (!SR) { $('#vcText').focus(); return msg(L('এই ব্রাউজারে সরাসরি কথা-চেনা নেই। ফোনের কি-বোর্ডের 🎤 বোতাম চেপে বলো — লেখা এই ঘরেই উঠবে।', 'Speech recognition isn’t available here. Use the 🎤 key on your phone keyboard — the text will appear in this box.')); }
    const lang = $('#vcLang').value, ta = $('#vcText'); let base = ta.value ? ta.value.replace(/\s*$/, lang === 'zh' ? '' : ' ') : '';
    rec = new SR(); rec.lang = LANGS[lang][0]; rec.interimResults = true; rec.continuous = true; rec.maxAlternatives = 1;
    rec.onresult = e => { let fin = '', tmp = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t; else tmp += t; }
      if (fin) base += fin; ta.value = (base + tmp).slice(0, 1000); analyze(!!fin); };
    rec.onerror = e => { msg(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? L('মাইক্রোফোনের অনুমতি দেওয়া হয়নি।', 'Microphone permission denied.') : e.error === 'no-speech' ? L('কিছু শোনা যায়নি, আবার বলো।', 'No speech heard, try again.') : e.error === 'network' ? L('কথা-চেনার জন্য ইন্টারনেট লাগছে।', 'Speech recognition needs internet.') : ''); };
    rec.onend = () => { if (on) { try { rec.start(); } catch (e) { stop(); } } };
    try { rec.start(); on = true; $('#vcMic').classList.add('on'); msg(L('শুনছি… বলো। থামাতে আবার চাপো।', 'Listening… speak. Tap again to stop.')); } catch (e) { msg(L('মাইক চালু করা গেল না।', 'Couldn’t start the mic.')); }
  }
  function msg(t) { const m = $('#vcMsg'); if (m) { m.textContent = t || ''; m.hidden = !t; } }

  function analyze(final) {
    const ta = $('#vcText'), out = $('#vcOut'); if (!ta || !out || !window.LEX) return;
    const text = ta.value.trim(); if (!text) { out.innerHTML = ''; $('#vcMt').innerHTML = ''; return; }
    const zh = LEX.CJK.test(text);
    if (zh) {
      const segs = LEX.segment(text), ws = segs.filter(s => s.h);
      out.innerHTML = `<div class="scLine zh">${segs.map(s => s.h ? `<ruby class="${s.w ? '' : 'unk'}" data-say="${esc(s.h)}">${esc(s.h)}<rt>${esc(s.w ? s.w.py : s.py || '?')}</rt></ruby>` : esc(s.t)).join('')}</div>
        <div class="vcGloss">${ws.map(s => `<span><b class="zh">${esc(s.h)}</b> ${s.w ? esc(((EN() ? s.w.en : s.w.bn || s.w.en) || '').split(/[;；]/)[0]) : '?'}</span>`).join('<i>·</i>')}</div>
        <div class="bar"><button class="btn" id="vcSay">🔊 ${L('শোনো', 'Listen')}</button><button class="btn" id="vcAdd">⭐ ${L('শব্দগুলো “আমার শব্দ”-এ যোগ করো', 'Save these words')}</button></div>`;
      $('#vcSay').onclick = () => A().speak(text.slice(0, 300));
      $('#vcAdd').onclick = () => { const r = LEX.addMy(ws.filter(s => s.w).map(s => ({ h: s.h, py: s.w.py, bn: s.w.bn, en: s.w.en })), 'voice'); A().react(true, true); msg(L(`${r.n}টা নতুন শব্দ জমা হলো।`, `${r.n} new words saved.`).replace(/\d/g, d => EN() ? d : '০১২৩৪৫৬৭৮৯'[d])); };
    } else {
      // বাংলা/ইংরেজি → পুরো বাক্য আর আলাদা শব্দ ধরে চীনা খোঁজা
      const words = text.split(/[\s,.;!?।]+/).filter(w => w.length > 1).slice(0, 12);
      const groups = [[text, LEX.reverse(text, 4)]].concat(words.length > 1 ? words.map(w => [w, LEX.reverse(w, 3)]) : []).filter(g => g[1].length);
      out.innerHTML = groups.length ? groups.map(([q, list]) => `<div class="vcGrp"><small>“${esc(q)}” →</small>${list.map(e => `<button class="vcHit" data-say="${esc(e.h)}" data-h="${esc(e.h)}"><b class="zh">${esc(e.h)}</b><span class="py">${A().colorPy(e.py || '')}</span><small>${esc(((EN() ? e.en : e.bn || e.en) || '').split(/[;；]/)[0])}</small></button>`).join('')}</div>`).join('')
        : `<p class="keys">${L('অভিধানে মিল পাওয়া যায়নি। ছোট করে একটা শব্দ বলো (যেমন “পানি”), বা নিচে অনলাইন অনুবাদ চালু করো।', 'No dictionary match. Say a single word (e.g. “water”), or turn on online translation below.')}</p>`;
    }
    out.querySelectorAll('[data-say]').forEach(b => b.onclick = () => A().speak(b.dataset.say));
    out.querySelectorAll('.vcHit').forEach(b => b.ondblclick = () => A().openWord(b.dataset.h));
    clearTimeout(mtTimer); if (get('hsk_mt', 'off') === 'on') mtTimer = setTimeout(() => mt(text, zh), final ? 100 : 900);
  }
  // ---------- ঐচ্ছিক অনলাইন পুরো-বাক্য অনুবাদ ----------
  async function mt(text, zh) {
    const box = $('#vcMt'); if (!box) return; const id = ++mtSeq;
    const src = zh ? 'zh-CN' : $('#vcLang').value === 'en' ? 'en' : 'bn', dst = zh ? (EN() ? 'en' : 'bn') : 'zh-CN';
    const q = text.slice(0, 450);
    box.innerHTML = `<p class="keys">🌐 ${L('অনুবাদ হচ্ছে…', 'Translating…')}</p>`;
    try {
      const ctl = new AbortController(); setTimeout(() => ctl.abort(), 8000);
      const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + src + '|' + dst, { signal: ctl.signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' });
      const j = await r.json(); if (id !== mtSeq) return;
      const t = String((j && j.responseData && j.responseData.translatedText) || '').slice(0, 1000);
      if (!t || /MYMEMORY WARNING|INVALID|QUERY LENGTH/i.test(t)) throw new Error('mt');
      box.innerHTML = `<div class="vcMtBox"><small>🌐 ${L('পুরো বাক্যের অনুবাদ (MyMemory, অনলাইন — যন্ত্রে করা, ভুল থাকতে পারে)', 'Full-sentence translation (MyMemory, online — machine-made, may contain errors)')}</small><div class="${dst === 'zh-CN' ? 'zh' : ''}" style="font-size:20px">${esc(t)}</div>${dst === 'zh-CN' ? `<button class="btn sm" id="vcMtSay">🔊</button>` : ''}</div>`;
      const sb = $('#vcMtSay'); if (sb) sb.onclick = () => A().speak(t);
    } catch (e) { if (id === mtSeq) box.innerHTML = `<p class="keys">${L('অনলাইন অনুবাদ পাওয়া গেল না (ইন্টারনেট বা সার্ভিসের সমস্যা)। ওপরের অফলাইন অভিধানের অর্থ দেখো।', 'Online translation unavailable. See the offline dictionary meanings above.')}</p>`; }
  }
  function show() {
    const v = $('#v-voice'); if (!v) return;
    if (!built) {
      built = true; const mtOn = get('hsk_mt', 'off') === 'on';
      v.innerHTML = `<h1>${L('ভয়েস টাইপিং ও অনুবাদ', 'Voice typing & translate')} <span class="zh" style="color:var(--red)">说一说</span></h1>
      <p class="sub">${L('মাইকে চাপ দিয়ে বলো — কথাগুলো লেখা হয়ে যাবে আর সাথে সাথে অর্থ দেখাবে। চীনা বললে পিনইন আর প্রতিটা শব্দের বাংলা; বাংলা বা ইংরেজি বললে মিলে যাওয়া চীনা শব্দ।', 'Tap the mic and speak — your words are typed and translated instantly. Speak Chinese to get pinyin and word meanings; speak Bangla or English to get matching Chinese words.')}</p>
      <div class="vcTop"><select id="vcLang">${Object.entries(LANGS).map(([k, l]) => `<option value="${k}">${EN() ? l[1] === 'বাংলা' ? 'Bangla' : l[1] : l[1] === '中文' ? '中文 (চীনা)' : l[1]}</option>`).join('')}</select>
        <button class="vcMic" id="vcMic" aria-label="${L('মাইক', 'Microphone')}"><span>🎤</span></button></div>
      <p class="keys vcMsg" id="vcMsg" hidden></p>
      <textarea id="vcText" rows="3" maxlength="1000" style="width:100%;font-size:20px" placeholder="${L('এখানে কথা লেখা উঠবে — চাইলে নিজেও লিখতে পারো', 'Your speech appears here — you can also type')}"></textarea>
      <div class="bar"><button class="btn sm" id="vcClr">✕ ${L('মুছো', 'Clear')}</button><label class="keys vcMtTg"><input type="checkbox" id="vcMtOn" ${mtOn ? 'checked' : ''}> 🌐 ${L('পুরো বাক্য অনুবাদ (অনলাইন)', 'Full-sentence translation (online)')}</label></div>
      <div id="vcOut"></div><div id="vcMt"></div>
      <p class="keys">🔒 ${L('অফলাইন অর্থ ডিভাইসের ভেতরেই খোঁজা হয়। কথা-চেনা ব্রাউজারের নিজের সুবিধা — Chrome-এর মতো কিছু ব্রাউজার অডিও তাদের সার্ভারে পাঠিয়ে লেখা বানায়; শুধু মাইক চালু থাকার সময়, তুমি চাপলে তবেই। “পুরো বাক্য অনুবাদ” চালু করলে শুধু লেখাটা MyMemory-তে যায়; বন্ধ রাখলে কিছুই যায় না।', 'Offline meanings are looked up on your device. Speech recognition is the browser’s own feature — some browsers such as Chrome send the audio to their servers, only while the mic is on and only when you tap it. With “full-sentence translation” on, only the text goes to MyMemory; off, nothing is sent.')}</p>`;
      $('#vcMic').onclick = mic;
      $('#vcClr').onclick = () => { stop(); $('#vcText').value = ''; analyze(); msg(''); };
      $('#vcMtOn').onchange = e => { set('hsk_mt', e.target.checked ? 'on' : 'off'); $('#vcMt').innerHTML = ''; analyze(true); };
      $('#vcLang').onchange = () => { if (on) { stop(); mic(); } };
      let tm = 0; $('#vcText').oninput = () => { clearTimeout(tm); tm = setTimeout(() => analyze(true), 400); };
    }
    analyze();
  }
  window.MORE_VIEWS = Object.assign(window.MORE_VIEWS || {}, { voice: show });
})();
