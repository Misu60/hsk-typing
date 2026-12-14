/*
 * scan.js — ক্যামেরা দিয়ে চীনা লেখা স্ক্যান (#scan)
 *  - ক্যামেরা চালু করে বা ছবি বেছে নিয়ে লেখা পড়ে (OCR), শব্দে ভাগ করে পিনইন ও বাংলা অর্থ দেখায়।
 *  - বাছাই করা শব্দ "আমার শব্দ"-এ জমা হয়; HSK শব্দ হলে রিভিউ (SRS)-এ চলে যায়।
 *  - নিরাপত্তা: OCR চলে আলাদা sandbox ফ্রেমে (ocr.html), যার অ্যাপের ডেটায় কোনো প্রবেশাধিকার নেই।
 *    ছবি কোথাও আপলোড হয় না। পাতা ছেড়ে গেলে বা অ্যাপ পেছনে গেলে ক্যামেরা সাথে সাথে বন্ধ হয়।
 */
(function () {
  const $ = s => document.querySelector(s);
  const A = () => window.APP;
  const EN = () => window.HSK_LANG === 'en';
  const L = (bn, en) => (EN() ? en : bn);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const N = n => (EN() ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  let stream = null, frame = null, ready = false, reqId = 0, pend = null, built = false;

  function stopCam() { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } const v = $('#scVid'); if (v) v.srcObject = null; const b = $('#scBox'); if (b) b.classList.remove('live'); }
  addEventListener('hashchange', () => { if (location.hash !== '#scan') stopCam(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopCam(); });
  addEventListener('pagehide', stopCam);

  function ocrFrame() {
    if (frame) return frame;
    frame = document.createElement('iframe');
    frame.src = 'ocr.html'; frame.setAttribute('sandbox', 'allow-scripts'); frame.setAttribute('referrerpolicy', 'no-referrer');
    frame.title = 'OCR'; frame.hidden = true; frame.setAttribute('aria-hidden', 'true');
    document.body.appendChild(frame);
    addEventListener('message', e => {
      if (!frame || e.source !== frame.contentWindow || e.origin !== 'null') return;
      const m = e.data || {};
      if (m.type === 'ready') { ready = true; if (pend) { const p = pend; pend = null; frame.contentWindow.postMessage(p, '*'); } return; }
      if (m.id !== reqId) return;
      if (m.type === 'prog') status(progText(m.s, m.p), m.p);
      else if (m.type === 'done') { status(''); const t = clean(m.text); const ta = $('#scText'); if (ta) { ta.value = t; analyze(); } if (!t) status(L('কোনো চীনা লেখা পাওয়া যায়নি। কাছে ধরে, আলো বাড়িয়ে আবার চেষ্টা করো।', 'No Chinese text found. Hold closer, add light and try again.')); }
      else if (m.type === 'err') status(L('লেখা পড়া গেল না (ইন্টারনেট লাগবে প্রথমবার OCR নামাতে)। চাইলে নিচের ঘরে নিজে লিখে বা পেস্ট করে দাও।', 'Couldn’t read the text (the first run needs internet to download OCR). You can type or paste it below.'));
    });
    return frame;
  }
  const clean = t => String(t || '').replace(/([㐀-鿿])\s+(?=[㐀-鿿])/g, '$1').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 2000);
  function progText(s, p) {
    const pc = Math.round((p || 0) * 100) + '%';
    if (/load|download|initializ/i.test(s)) return L('OCR তৈরি হচ্ছে (প্রথমবার কয়েক MB নামবে)… ', 'Preparing OCR (first time downloads a few MB)… ') + pc;
    if (/recogniz/i.test(s)) return L('লেখা পড়া হচ্ছে… ', 'Reading text… ') + pc;
    return L('কাজ চলছে… ', 'Working… ') + pc;
  }
  function status(t, p) { const s = $('#scStat'); if (!s) return; s.textContent = t || ''; s.hidden = !t; const bar = $('#scBar'); if (bar) bar.style.width = p != null ? Math.round(p * 100) + '%' : '0'; }

  function sendImage(blob) {
    if (!blob) return; if (blob.size > 8e6) return status(L('ছবিটা খুব বড় (৮ MB-এর বেশি)।', 'Image too large (over 8 MB).'));
    reqId++; const msg = { type: 'ocr', id: reqId, img: blob, lang: $('#scLang').value };
    status(L('শুরু হচ্ছে…', 'Starting…'), 0);
    const f = ocrFrame(); if (ready) f.contentWindow.postMessage(msg, '*'); else pend = msg;
  }
  // ছবিকে ছোট ও সাদা-কালো করে (দ্রুত ও নির্ভুল পড়ার জন্য), শুধু নির্দেশ-বাক্সের অংশ কেটে নেয়
  function toBlob(src, w, h, crop) {
    const cx = crop ? w * .05 : 0, cy = crop ? h * .25 : 0, cw = crop ? w * .9 : w, ch = crop ? h * .5 : h;
    const k = Math.min(1, 1600 / Math.max(cw, ch)), c = document.createElement('canvas'); c.width = Math.round(cw * k); c.height = Math.round(ch * k);
    const g = c.getContext('2d'); g.drawImage(src, cx, cy, cw, ch, 0, 0, c.width, c.height);
    try { const d = g.getImageData(0, 0, c.width, c.height), a = d.data; let lo = 255, hi = 0;
      for (let i = 0; i < a.length; i += 4) { const y = (a[i] * 299 + a[i + 1] * 587 + a[i + 2] * 114) / 1000; a[i] = y; if (y < lo) lo = y; if (y > hi) hi = y; }
      const r = hi - lo > 20 ? 255 / (hi - lo) : 1; for (let i = 0; i < a.length; i += 4) { const y = (a[i] - lo) * r; a[i] = a[i + 1] = a[i + 2] = y; } g.putImageData(d, 0, 0); } catch (e) {}
    return new Promise(res => c.toBlob(res, 'image/png'));
  }
  async function startCam() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return status(L('এই ব্রাউজারে ক্যামেরা চালানো যায় না। “ছবি বাছো” দিয়ে চেষ্টা করো।', 'Camera isn’t available here. Try “Pick a photo”.'));
    if (!isSecureContext) return status(L('ক্যামেরার জন্য https লাগবে।', 'Camera needs https.'));
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
      const v = $('#scVid'); v.srcObject = stream; await v.play().catch(() => {}); $('#scBox').classList.add('live'); status('');
    } catch (e) { status(e && e.name === 'NotAllowedError' ? L('ক্যামেরার অনুমতি দেওয়া হয়নি। ব্রাউজার/ফোনের সেটিংসে অনুমতি দিয়ে আবার চেষ্টা করো।', 'Camera permission denied. Allow it in settings and try again.') : L('ক্যামেরা চালু করা গেল না।', 'Couldn’t start the camera.')); }
  }
  async function snap() { const v = $('#scVid'); if (!stream || !v.videoWidth) return startCam(); const b = await toBlob(v, v.videoWidth, v.videoHeight, true); sendImage(b); }
  async function pick(file) {
    if (!file || !/^image\//.test(file.type)) return;
    if (file.size > 25e6) return status(L('ছবিটা খুব বড়।', 'Image too large.'));
    try { const bmp = await createImageBitmap(file); const b = await toBlob(bmp, bmp.width, bmp.height, false); bmp.close && bmp.close(); sendImage(b); }
    catch (e) { status(L('ছবিটা খোলা গেল না।', 'Couldn’t open the image.')); }
  }

  // ---------- পাওয়া লেখা বিশ্লেষণ ----------
  let segs = [];
  function analyze() {
    const ta = $('#scText'), out = $('#scOut'); if (!ta || !out) return;
    segs = window.LEX ? LEX.segment(ta.value) : [];
    const ws = segs.filter(s => s.h);
    if (!ws.length) { out.innerHTML = ta.value.trim() ? `<p class="keys">${L('চীনা অক্ষর পাওয়া যায়নি।', 'No Chinese characters found.')}</p>` : ''; return; }
    const uniq = []; const seen = new Set(); ws.forEach(s => { if (!seen.has(s.h)) { seen.add(s.h); uniq.push(s); } });
    out.innerHTML = `<div class="scLine zh">${segs.map(s => s.h ? `<ruby class="${s.w ? '' : 'unk'}">${esc(s.h)}<rt>${esc(s.w ? s.w.py : s.py || '?')}</rt></ruby>` : esc(s.t)).join('')}</div>
      <p class="keys">${L(`${N(uniq.length)}টা আলাদা শব্দ/অক্ষর। চাপলে শোনা যায়; যেগুলো মনে রাখতে চাও টিক দিয়ে যোগ করো।`, `${uniq.length} distinct words/characters. Tap to hear; tick the ones to keep.`)}</p>
      <div class="scWords">${uniq.map((s, i) => { const w = s.w; return `<label class="scW ${w ? '' : 'unk'}"><input type="checkbox" data-i="${i}" ${w && w.src !== 'my' ? 'checked' : ''}><b class="zh" data-say="${esc(s.h)}">${esc(s.h)}</b><span class="py">${w ? A().colorPy(w.py) : esc(s.py || '?')}</span><small>${w ? esc((EN() ? w.en : w.bn || w.en) || '').slice(0, 60) : L('অভিধানে নেই', 'not in dictionary')}${w && w.l ? ' · HSK ' + (window.HSK_LVN ? HSK_LVN(w.l) : w.l) : ''}${w && w.src === 'my' ? ' · ' + L('আগেই জমা', 'saved') : ''}</small></label>`; }).join('')}</div>
      <div class="bar"><button class="btn pri" id="scAdd">⭐ ${L('বাছাই করা শব্দ “আমার শব্দ”-এ যোগ করো', 'Add ticked words to “My words”')}</button><button class="btn" id="scSayAll">🔊 ${L('পুরোটা শোনো', 'Read it all')}</button></div>`;
    out.querySelectorAll('[data-say]').forEach(b => b.onclick = e => { e.preventDefault(); A().speak(b.dataset.say); });
    $('#scSayAll').onclick = () => A().speak(ws.map(s => s.h).join('').slice(0, 300));
    $('#scAdd').onclick = () => {
      const pick = [...out.querySelectorAll('.scWords input:checked')].map(c => uniq[+c.dataset.i]).map(s => s.w ? { h: s.h, py: s.w.py, bn: s.w.bn, en: s.w.en } : { h: s.h, py: s.py || '' });
      if (!pick.length) return;
      const r = LEX.addMy(pick, 'scan'); A().react(true, true);
      status(L(`${N(r.n)}টা নতুন শব্দ জমা হলো${r.srs ? `, ${N(r.srs)}টা আজকের রিভিউতে উঠল` : ''}।`, `${r.n} new words saved${r.srs ? `, ${r.srs} added to today’s review` : ''}.`)); myList(); analyze();
    };
  }
  function myList() {
    const box = $('#scMy'); if (!box || !window.LEX) return; const list = LEX.my().slice().reverse();
    box.innerHTML = `<h2>⭐ ${L('আমার শব্দ', 'My words')} <small class="keys">(${N(list.length)})</small></h2>` + (list.length ? `<div class="scWords">${list.slice(0, 300).map(m => `<div class="scW"><b class="zh" data-say="${esc(m.h)}">${esc(m.h)}</b><span class="py">${m.py ? A().colorPy(m.py) : '?'}</span><small>${esc((EN() ? m.en : m.bn || m.en) || '')}</small><button class="x" data-rm="${esc(m.h)}" title="${L('মুছে ফেলো', 'Remove')}">✕</button></div>`).join('')}</div>` : `<p class="keys">${L('এখনো কিছু জমা হয়নি। স্ক্যান, ভয়েস বা শব্দভান্ডার থেকে যোগ করো।', 'Nothing saved yet. Add from scan, voice or the word list.')}</p>`);
    box.querySelectorAll('[data-say]').forEach(b => b.onclick = () => A().speak(b.dataset.say));
    box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { LEX.removeMy(b.dataset.rm); myList(); });
  }
  function show() {
    const v = $('#v-scan'); if (!v) return;
    if (!built) {
      built = true;
      v.innerHTML = `<h1>${L('ক্যামেরা স্ক্যান', 'Camera scan')} <span class="zh" style="color:var(--red)">扫一扫</span></h1>
      <p class="sub">${L('বই, সাইনবোর্ড, মেনু বা প্যাকেটের চীনা লেখা পড়তে পারছ না? ক্যামেরা ধরো বা ছবি বাছো — অ্যাপ লেখাটা পড়ে পিনইন আর বাংলা অর্থ দেখাবে, আর শব্দগুলো তোমার তালিকায় জমা করবে।', 'Can’t read Chinese on a book, sign, menu or package? Point the camera or pick a photo — the app reads it, shows pinyin and meanings, and saves the words to your list.')}</p>
      <div class="scBox" id="scBox"><video id="scVid" playsinline muted></video><div class="scGuide"></div><div class="scHint">${L('লেখাটা লাল বাক্সের ভেতরে রাখো', 'Keep the text inside the red box')}</div></div>
      <div class="bar scCtl"><button class="btn pri" id="scCam">📷 ${L('ক্যামেরা চালু', 'Start camera')}</button><button class="btn pri" id="scSnap">📸 ${L('স্ক্যান করো', 'Scan')}</button><button class="btn" id="scStop">⏹ ${L('ক্যামেরা বন্ধ', 'Stop camera')}</button>
        <label class="btn" for="scFile">🖼 ${L('ছবি বাছো', 'Pick a photo')}</label><input type="file" id="scFile" accept="image/*" hidden>
        <select id="scLang" title="${L('কোন লেখা', 'Script')}"><option value="chi_sim">简体中文</option><option value="chi_sim+eng">中文 + English</option></select></div>
      <div class="scProg"><i id="scBar"></i></div><p class="keys scStat" id="scStat" hidden></p>
      <label class="keys" for="scText">${L('পাওয়া লেখা (ভুল থাকলে এখানে ঠিক করে নাও, বা নিজে লিখে/পেস্ট করে দাও)', 'Text found (fix mistakes here, or type/paste text yourself)')}</label>
      <textarea id="scText" rows="3" maxlength="2000" class="zh" style="width:100%;font-size:20px" placeholder="例如：我想喝一杯热茶"></textarea>
      <div id="scOut"></div><div id="scMy"></div>
      <p class="keys">🔒 ${L('ছবি ফোনের ভেতরেই পড়া হয়, কোথাও আপলোড হয় না। লেখা চেনার প্রোগ্রাম (tesseract.js, ওপেন সোর্স) প্রথমবার jsDelivr থেকে কয়েক MB নামে এবং একটা আলাদা তালাবদ্ধ ফ্রেমে চলে — অ্যাপের ডেটা সে দেখতে পায় না। পাতা ছাড়লেই ক্যামেরা বন্ধ হয়ে যায়।', 'The photo is read on your device and never uploaded. The OCR program (tesseract.js, open source) downloads a few MB from jsDelivr the first time and runs in a separate locked frame that can’t see your app data. The camera stops as soon as you leave this page.')}</p>`;
      $('#scCam').onclick = startCam; $('#scSnap').onclick = snap; $('#scStop').onclick = stopCam;
      $('#scFile').onchange = e => { pick(e.target.files[0]); e.target.value = ''; };
      let tm = 0; $('#scText').oninput = () => { clearTimeout(tm); tm = setTimeout(analyze, 350); };
    }
    myList(); analyze();
  }
  window.MORE_VIEWS = Object.assign(window.MORE_VIEWS || {}, { scan: show });
})();
