/*
 * zh-audio.js — মানুষের কণ্ঠে রেকর্ড করা চীনা উচ্চারণ।
 *
 * কেন: ব্রাউজারের Text-to-Speech অনেক ফোনে/কম্পিউটারে চীনা ভয়েস ছাড়া আসে, তখন কিছুই শোনা যায় না।
 * তাই এখন আগে আসল মানুষের রেকর্ডিং বাজে:
 *   ১) পুরো শব্দের রেকর্ডিং (audio/w/শব্দ.mp3) — ৭,৫০০-র বেশি HSK শব্দ
 *   ২) না থাকলে প্রতিটা অক্ষরের সিলেবল জোড়া লাগিয়ে (audio/syl/ma3.mp3), টোন-বদলের নিয়ম মেনে (৩+৩ → ২+৩, 一, 不)
 *   ৩) লম্বা বাক্যে ডিভাইসের চীনা ভয়েস থাকলে সেটা; না থাকলে আবার সিলেবল জোড়া
 * রেকর্ডিং: github.com/hugolpz/audio-cmn (শব্দ: Yue Tan/Shtooka, সিলেবল: Chen Wang) — CC BY-SA।
 * ফাইলগুলো আগে থেকে জোরালো ও পরিষ্কার করে (শব্দ সমান, নীরবতা ছাঁটা) রাখা আছে।
 *
 * আরও আছে:
 *   - যেকোনো চীনা অক্ষরে ট্যাপ → উচ্চারণ কার্ড: বড় অক্ষর, রঙিন পিনইন, টোনের রেখা অ্যানিমেশন, ধীরে শোনা
 *   - 🔊 বোতাম এখন সাউন্ড চালু/বন্ধ করে, চালু হলে শোনা যায় “সাউন্ড চালু” ঘণ্টা ও 你好
 */
(function () {
  const Z = window.ZH_AUDIO; if (!Z || !window.VOICE) return;
  const WORDS = new Set(Z.w.split('|')), SYL = new Set(Z.syl.split('|')), CH = Z.c, WP = Z.wp || {};
  const BASE = (document.currentScript && document.currentScript.src || location.href).replace(/js\/zh-audio\.js.*$/, '').replace(/[^/]*$/, '');
  const onFile = location.protocol === 'file:' || location.protocol === 'content:';
  const HAN = /[㐀-鿿]/, PUNCT = /[，。！？、；：,.!?;:\s…“”"'（）()《》—-]/;
  const L = (bn, en) => (window.HSK_LANG === 'en' ? en : bn);
  const st = (k, d) => { try { const v = localStorage.getItem('hsk_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const ss = (k, v) => { try { localStorage.setItem('hsk_' + k, JSON.stringify(v)); } catch (e) {} };
  let muted = st('mute', false), lastSpeak = 0;
  window.HSK_MUTED = muted;

  // ---------- বাজানো: দুটো <audio> পালা করে, যাতে সিলেবলের মাঝে ফাঁক কম থাকে ----------
  const A = [new Audio(), new Audio()]; A.forEach(a => { a.preload = 'auto'; a.setAttribute('playsinline', ''); });
  let job = 0, unl = false;
  // iPhone: প্রথম ছোঁয়ায় <audio> দুটোকে “আনলক” করা, যাতে পরে নিজে থেকে বাজাতে পারে
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=';
  const unlockA = () => { if (unl) return; unl = true; A.forEach(a => { try { a.src = SILENT; const p = a.play(); if (p && p.then) p.then(() => a.pause()).catch(() => {}); } catch (e) {} }); };
  ['pointerdown', 'touchend', 'keydown'].forEach(ev => addEventListener(ev, unlockA, { once: true, capture: true }));
  const url = p => BASE + 'audio/' + p;
  function playList(items, rate, onend, onEach) { // items: [{src, gap}]
    const my = ++job; let i = 0, k = 0; lastSpeak = Date.now();
    const done = ok => { if (my !== job) return; if (onend) { const f = onend; onend = null; f(ok); } };
    const next = () => {
      if (my !== job) return; if (i >= items.length) return done(true);
      const it = items[i], a = A[k++ % 2]; i++;
      if (onEach) onEach(i - 1, it);
      a.src = it.src; a.playbackRate = rate || 1; a.volume = 1;
      if (i < items.length) { const b = A[k % 2]; b.src = items[i].src; try { b.load(); } catch (e) {} }
      a.onended = () => setTimeout(next, it.gap || 0);
      a.onerror = () => { if (my === job) { job++; done(false); } };
      const p = a.play(); if (p && p.catch) p.catch(() => { if (my === job) { job++; done(false); } });
    };
    next(); return true;
  }
  function stop() { job++; A.forEach(a => { try { a.pause(); } catch (e) {} }); }

  // ---------- পিনইন ও টোন-বদল ----------
  const sylFile = p => { p = p.toLowerCase().replace('u:', 'v').replace('ü', 'v'); if (SYL.has(p)) return p; const b = p.replace(/[1-5]$/, ''); return SYL.has(b + '5') ? b + '5' : SYL.has(b + '1') ? b + '1' : null; };
  function sandhi(chars, py) {
    const t = py.map(p => +p.slice(-1));
    for (let i = 0; i < t.length - 1; i++) {
      if (t[i] === 3 && t[i + 1] === 3) t[i] = 2; // ৩য় + ৩য় → ২য় + ৩য় (你好 → ní hǎo)
      if (chars[i] === '不' && t[i + 1] === 4) t[i] = 2; // 不是 → bú shì
      if (chars[i] === '一') t[i] = t[i + 1] >= 4 ? 2 : 4; // 一个 → yí gè, 一天 → yì tiān
    }
    return py.map((p, i) => p.slice(0, -1) + t[i]);
  }
  function pyOf(text) { // অক্ষর → সংখ্যাযুক্ত পিনইন (শব্দ জানা থাকলে শব্দের পিনইন)
    const chars = [...text];
    if (WP[text]) { const p = WP[text].split(/\s+/); if (p.length === chars.length) return sandhi(chars, p); }
    const p = chars.map(c => CH[c] || null); if (p.some(x => !x)) return null; return sandhi(chars, p);
  }
  function plan(text) { // বাক্য → [{src,gap}]
    const out = []; let buf = '';
    const flush = gap => { if (!buf) return true; const py = pyOf(buf); if (!py) return false; py.forEach((p, i) => { const f = sylFile(p); if (f) out.push({ src: url('syl/' + f + '.mp3'), gap: i === py.length - 1 ? gap : 10, py: p }); }); buf = ''; return true; };
    for (const c of text) { if (PUNCT.test(c)) { if (!flush(260)) return null; } else if (HAN.test(c)) buf += c; else return null; }
    if (!flush(0)) return null; return out.length ? out : null;
  }
  const clean = s => (s || '').replace(/[\s，。！？、,.!?“”"']/g, '');

  // ---------- VOICE.speak-কে নতুন করে লেখা ----------
  const ttsSpeak = VOICE.speak.bind(VOICE);
  const zhTTS = () => { try { return !!VOICE.zhVoice(); } catch (e) { return false; } };
  VOICE.speak = function (text, lang, rate, onend) {
    if (muted) { if (onend) setTimeout(onend, 10); return true; }
    lang = lang || 'zh-CN'; lastSpeak = Date.now();
    if (!/^zh|^cmn/i.test(lang) || onFile) { stop(); return ttsSpeak(text, lang, rate, onend); }
    try { speechSynthesis.cancel(); } catch (e) {}
    const r = +rate || .85, rr = r < .75 ? .8 : r > 1.05 ? 1.1 : 1, c = clean(text);
    const fallback = () => ttsSpeak(text, lang, rate, onend);
    if (WORDS.has(c)) return playList([{ src: url('w/' + c + '.mp3') }], rr, ok => ok ? onend && onend() : fallback());
    const short = [...c].length <= 4, pl = plan(text);
    if (pl && (short || !zhTTS())) return playList(pl, rr, ok => ok ? onend && onend() : fallback());
    return fallback();
  };
  VOICE.py = (p, onend, rate) => { if (muted) return false; try { speechSynthesis.cancel(); } catch (e) {} const f = sylFile(p); if (!f) return false; return playList([{ src: url('syl/' + f + '.mp3') }], rate || 1, onend); };
  VOICE.cancel = () => { stop(); try { speechSynthesis.cancel(); } catch (e) {} };
  VOICE.recorded = t => WORDS.has(clean(t)) || !!plan(t);
  VOICE.pinyinOf = t => pyOf(clean(t));

  // ---------- টোনের রেখা (চাও ইউয়েনরেনের ৫-ধাপ পদ্ধতি) ----------
  const CONTOUR = { 1: [5, 5], 2: [3, 5], 3: [2, 1, 4], 4: [5, 1], 5: [3, 3] }, TCOL = { 1: '#e03131', 2: '#f08c00', 3: '#2f9e44', 4: '#1c7ed6', 5: '#868e96' };
  const TNAME = { 1: ['সমান উঁচু ━', 'high & level ━'], 2: ['ওপরে ওঠে ↗', 'rising ↗'], 3: ['নেমে উঠে ∨', 'dip & rise ∨'], 4: ['জোরে নামে ↘', 'sharp fall ↘'], 5: ['হালকা ·', 'light ·'] };
  const MARK = { a: 'āáǎàa', e: 'ēéěèe', i: 'īíǐìi', o: 'ōóǒòo', u: 'ūúǔùu', v: 'ǖǘǚǜü' };
  function toned(p) { // ma3 → mǎ
    const t = +p.slice(-1), s = p.slice(0, -1).replace('v', 'ü').replace('u:', 'ü'); if (!(t >= 1 && t <= 5)) return p;
    const pos = s.search(/[ae]/) >= 0 ? s.search(/[ae]/) : s.includes('ou') ? s.indexOf('o') : (() => { let k = -1; for (let i = 0; i < s.length; i++) if (/[iouü]/.test(s[i])) k = i; return k; })();
    if (pos < 0) return s; const ch = s[pos] === 'ü' ? 'v' : s[pos]; return s.slice(0, pos) + MARK[ch][t - 1] + s.slice(pos + 1);
  }
  function curves(py) {
    const W = 74, H = 70; let h = `<svg viewBox="0 0 ${py.length * W + 10} ${H + 18}" class="zaCurve">`;
    py.forEach((p, i) => { const t = +p.slice(-1), c = CONTOUR[t] || CONTOUR[5], x0 = 10 + i * W, y = v => 6 + (5 - v) * (H - 12) / 4;
      for (let k = 1; k <= 5; k++) h += `<line x1="${x0}" x2="${x0 + W - 16}" y1="${y(k)}" y2="${y(k)}" stroke="#dee2e6" stroke-width="1"/>`;
      const pts = c.map((v, j) => [x0 + j * (W - 16) / (c.length - 1), y(v)]), d = t === 3 ? `M${pts[0][0]} ${pts[0][1]}Q${pts[1][0]} ${pts[1][1] + 14} ${pts[2][0]} ${pts[2][1]}` : `M${pts.map(q => q.join(' ')).join('L')}`;
      h += `<path class="zaPath" data-i="${i}" d="${d}" fill="none" stroke="${TCOL[t]}" stroke-width="${t === 5 ? 6 : 7}" stroke-linecap="round" pathLength="100" stroke-dasharray="${t === 5 ? '4 100' : '100'}" stroke-dashoffset="${t === 5 ? 0 : 100}"/><text x="${x0 + (W - 16) / 2}" y="${H + 14}" text-anchor="middle" font-size="12" font-weight="800" fill="${TCOL[t]}">${toned(p)}</text>`; });
    return h + '</svg>';
  }

  // ---------- উচ্চারণ কার্ড ----------
  const css = document.createElement('style');
  css.textContent = `.zaCard{position:fixed;left:50%;bottom:16px;transform:translateX(-50%) translateY(140%);z-index:80;background:var(--card,#fff);color:var(--ink,#1d2340);border-radius:22px;box-shadow:0 14px 40px rgba(0,0,0,.28);padding:14px 16px 12px;width:min(92vw,420px);transition:transform .35s cubic-bezier(.3,1.5,.5,1);border:3px solid #ffd84a}
.zaCard:not(.on){visibility:hidden;transition:transform .3s,visibility 0s .3s}.zaCard.on{transform:translateX(-50%) translateY(0);visibility:visible}.zaCard .zaH{font-size:64px;line-height:1.05;text-align:center;font-family:"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif}.zaCard .zaP{text-align:center;font-size:24px;font-weight:800;letter-spacing:1px}
.zaCard .zaRow{display:flex;gap:8px;justify-content:center;margin-top:8px;flex-wrap:wrap}.zaCard button{border:0;border-radius:999px;padding:9px 14px;font-weight:800;font-size:15px;background:#fff3bf;color:#1d2340;cursor:pointer;font-family:inherit}
.zaCard .zaX{position:absolute;right:10px;top:8px;background:transparent;font-size:20px;padding:4px 8px}.zaCurve{width:100%;max-height:96px;display:block;margin:4px auto}.zaCard .zaM{font-size:13px;text-align:center;opacity:.75;margin-top:4px}
.zaPulse{animation:zaPulse .5s}@keyframes zaPulse{40%{transform:scale(1.12)}}.zaHit{background:#fff3bf;border-radius:6px;transition:background .6s}
.zaToast{position:fixed;left:50%;top:70px;transform:translateX(-50%) scale(.8);opacity:0;z-index:90;background:#1d2340;color:#fff;padding:10px 22px;border-radius:999px;font-weight:800;font-size:18px;transition:all .25s;pointer-events:none}.zaToast.on{opacity:1;transform:translateX(-50%) scale(1)}
.sndbtn.off{background:#868e96!important;opacity:.85}`;
  document.head.appendChild(css);
  const card = document.createElement('div'); card.className = 'zaCard'; card.setAttribute('data-nosay', ''); card.setAttribute('data-keep-bn', ''); document.body.appendChild(card);
  let cur = null, hideT;
  function animate(py, rate) { const P = [...card.querySelectorAll('.zaPath')]; P.forEach(p => { p.style.transition = 'none'; if (p.getAttribute('stroke-dasharray') === '100') p.style.strokeDashoffset = 100; }); return (i) => { const p = P[i]; if (!p) return; requestAnimationFrame(() => { p.style.transition = `stroke-dashoffset ${(.55 / (rate || 1)).toFixed(2)}s ease-out`; p.style.strokeDashoffset = 0; }); }; }
  function sayCard(rate) {
    if (!cur) return; const { text, py } = cur, an = animate(py, rate);
    if (muted) { toast(L('🔇 সাউন্ড বন্ধ — ওপরের 🔇 বোতামে চাপো', '🔇 Sound is off — tap 🔇 at the top')); py.forEach((_, i) => setTimeout(() => an(i), i * 500)); return; }
    lastSpeak = Date.now();
    if (WORDS.has(text) && rate >= 1) { playList([{ src: url('w/' + text + '.mp3') }], 1); py.forEach((_, i) => setTimeout(() => an(i), i * 330)); return; }
    const items = py.map((p, i) => ({ src: url('syl/' + (sylFile(p) || '') + '.mp3'), gap: rate < 1 ? 220 : 20 }));
    playList(items, rate, null, i => an(i));
  }
  function show(text, py, meaning) {
    cur = { text, py }; clearTimeout(hideT);
    card.innerHTML = `<button class="zaX" aria-label="বন্ধ">✕</button><div class="zaH">${text}</div><div class="zaP">${py.map(p => `<span style="color:${TCOL[+p.slice(-1)]}">${toned(p)}</span>`).join(' ')}</div>${curves(py)}<div class="zaM">${py.map(p => L(...TNAME[+p.slice(-1)])).join(' · ')}${meaning ? '<br>' + meaning : ''}</div><div class="zaRow"><button data-a="play">🔊 ${L('আবার', 'Again')}</button><button data-a="slow">🐢 ${L('ধীরে', 'Slow')}</button>${[...text].length > 1 ? `<button data-a="each">🔤 ${L('আলাদা করে', 'One by one')}</button>` : ''}${window.APP && APP.openWord ? `<button data-a="info">📖 ${L('বিস্তারিত', 'Details')}</button>` : ''}</div>`;
    card.classList.add('on'); sayCard(1); hideT = setTimeout(hide, 9000);
  }
  const hide = () => card.classList.remove('on');
  card.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; clearTimeout(hideT); hideT = setTimeout(hide, 9000);
    if (b.classList.contains('zaX')) return hide();
    const a = b.dataset.a; if (a === 'play') sayCard(1); else if (a === 'slow') sayCard(.75);
    else if (a === 'each') { const an = animate(cur.py, .8); playList(cur.py.map(p => ({ src: url('syl/' + (sylFile(p) || '') + '.mp3'), gap: 450 })), .9, null, i => an(i)); }
    else if (a === 'info') { hide(); try { APP.openWord(cur.text); } catch (er) {} }
  });
  const meaningOf = t => { try { const w = (window.HSK_WORDS || []).find(x => x[1] === t); if (w) return (window.HSK_LANG === 'en' ? w[4] : w[5]) || w[4] || ''; const v = (window.HSK3_WORDS || []).find(x => x[1] === t); return v ? v[4] || v[3] || '' : ''; } catch (e) { return ''; } };

  // যেকোনো চীনা অক্ষরে ট্যাপ
  function charAt(x, y) {
    let node, off;
    if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (r) { node = r.startContainer; off = r.startOffset; } }
    else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (p) { node = p.offsetNode; off = p.offset; } }
    if (!node || node.nodeType !== 3) return null; const s = node.textContent;
    for (const k of [off, off - 1]) if (k >= 0 && k < s.length && HAN.test(s[k])) { // আঙুলের নিচেই আছে কি না যাচাই
      try { const r = document.createRange(); r.setStart(node, k); r.setEnd(node, k + 1); const b = r.getBoundingClientRect(); if (x >= b.left - 6 && x <= b.right + 6 && y >= b.top - 6 && y <= b.bottom + 6) return { ch: s[k], node, k }; } catch (e) {}
    }
    return null;
  }
  document.addEventListener('click', e => {
    if (e.defaultPrevented || card.contains(e.target)) return;
    if (e.target.closest('input,textarea,select,[contenteditable],[data-nosay],.zaCard,canvas')) return;
    const x = e.clientX, y = e.clientY, t0 = Date.now(), el = e.target;
    const hit = charAt(x, y); if (!hit) return; // ট্যাপের মুহূর্তেই অক্ষর ধরা — পরে পাতা বদলালেও ভুল অক্ষর নয়
    setTimeout(() => {
      if (lastSpeak >= t0 - 50 || !el.isConnected) return; // অ্যাপ নিজেই উচ্চারণ করেছে, বা পাতা বদলে গেছে
      const whole = clean(el.textContent || ''); let text = hit.ch;
      if (whole.length > 1 && whole.length <= 6 && [...whole].every(c => HAN.test(c)) && whole.includes(hit.ch) && (WORDS.has(whole) || WP[whole])) text = whole;
      const py = pyOf(text); if (!py) { VOICE.speak(text); return; }
      el.classList && el.classList.add('zaPulse'); setTimeout(() => el.classList && el.classList.remove('zaPulse'), 600);
      show(text, py, meaningOf(text));
    }, 80);
  });

  // ---------- সাউন্ড চালু/বন্ধ বোতাম ----------
  const tEl = document.createElement('div'); tEl.className = 'zaToast'; document.body.appendChild(tEl); let tT;
  function toast(s) { tEl.textContent = s; tEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('on'), 1600); }
  function setMuted(m) {
    muted = m; window.HSK_MUTED = m; ss('mute', m);
    const b = document.querySelector('#sndBtn'); if (b) { b.textContent = m ? L('🔇 মিউট', '🔇 Muted') : L('🔊 সাউন্ড', '🔊 Sound'); b.classList.toggle('off', m); b.title = m ? 'সাউন্ড চালু করো' : 'সাউন্ড বন্ধ করো (মিউট)'; }
    if (m) { stop(); try { speechSynthesis.cancel(); } catch (e) {} }
  }
  function bind() {
    const b = document.querySelector('#sndBtn'); if (!b) return;
    const nb = b.cloneNode(true); b.parentNode.replaceChild(nb, b); // পুরোনো হ্যান্ডলার সরাও
    nb.addEventListener('click', () => {
      if (muted) { setMuted(false); if (window.FX) FX.play('on'); toast(L('🔊 সাউন্ড চালু', '🔊 Sound on')); setTimeout(() => VOICE.speak('你好'), 650); }
      else { if (window.FX) FX.play('off'); toast(L('🔇 সাউন্ড বন্ধ', '🔇 Sound off')); setTimeout(() => setMuted(true), 380); }
    });
    setMuted(muted);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(bind, 0)); else setTimeout(bind, 0);
  window.ZA = { show, toned, pyOf, setMuted, muted: () => muted, toast };
})();
