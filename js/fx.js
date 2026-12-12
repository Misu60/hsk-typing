/*
 * fx.js — সাউন্ড, অভিব্যক্তি (পান্ডা মাসকট) আর উৎসাহবাণী।
 * সব সাউন্ড Web Audio দিয়ে কোডেই তৈরি — কোনো অডিও ফাইল লাগে না, কপিরাইটের ঝামেলাও নেই।
 * নিজের মতো বার্তা বদলাতে চাইলে নিচের GOOD / BAD / STREAK / QUOTES তালিকা এডিট করো।
 */
(function () {
  // ---------- বার্তা (যে কেউ এডিট/যোগ করতে পারো) ----------
  // [চীনা, পিনইন, বাংলা]
  const GOOD = [
    ['太棒了！', 'tài bàng le', 'অসাধারণ!'],
    ['很好！', 'hěn hǎo', 'খুব ভালো!'],
    ['对了！', 'duì le', 'একদম ঠিক!'],
    ['真厉害！', 'zhēn lìhai', 'দারুণ দক্ষতা!'],
    ['不错！', 'búcuò', 'বাহ, চমৎকার!'],
    ['完美！', 'wánměi', 'নিখুঁত!'],
    ['你真棒！', 'nǐ zhēn bàng', 'তুমি সত্যিই দারুণ!'],
    ['继续！', 'jìxù', 'চালিয়ে যাও!']
  ];
  const BAD = [
    ['加油！', 'jiāyóu', 'হাল ছেড়ো না, পরেরটা পারবে!'],
    ['没关系！', 'méi guānxi', 'কোনো ব্যাপার না — ভুল থেকেই শেখা হয়।'],
    ['再试一次！', 'zài shì yí cì', 'আরেকবার চেষ্টা করো!'],
    ['慢慢来', 'mànmàn lái', 'ধীরে ধীরে, তাড়াহুড়োর দরকার নেই।'],
    ['你可以的！', 'nǐ kěyǐ de', 'তুমি পারবে!'],
    ['别灰心！', 'bié huīxīn', 'মন খারাপ কোরো না!']
  ];
  // টানা সঠিক উত্তরের মাইলফলক
  const STREAK = {
    5: ['五连对！', 'wǔ lián duì', 'টানা ৫টা সঠিক! আগুন জ্বলছে!'],
    10: ['十连对！', 'shí lián duì', 'টানা ১০টা! তুমি থামছ না!'],
    20: ['了不起！', 'liǎobuqǐ', 'টানা ২০টা — অবিশ্বাস্য!'],
    30: ['学霸！', 'xuébà', 'টানা ৩০টা! তুমি পড়াশোনার চ্যাম্পিয়ন!'],
    50: ['无敌！', 'wúdí', 'টানা ৫০টা — অপরাজেয়!']
  };
  // পাঠ শেষে দেখানো প্রবাদ
  const QUOTES = [
    ['千里之行，始于足下', 'qiān lǐ zhī xíng, shǐ yú zú xià', 'হাজার মাইলের যাত্রাও শুরু হয় একটি পদক্ষেপ দিয়ে।'],
    ['熟能生巧', 'shú néng shēng qiǎo', 'অনুশীলনেই দক্ষতা আসে।'],
    ['学而时习之，不亦说乎', 'xué ér shí xí zhī, bú yì yuè hū', 'শেখা আর নিয়মিত ঝালিয়ে নেওয়া — এর চেয়ে আনন্দের কী আছে? (কনফুসিয়াস)'],
    ['活到老，学到老', 'huó dào lǎo, xué dào lǎo', 'যতদিন বাঁচি, ততদিন শিখি।'],
    ['只要功夫深，铁杵磨成针', 'zhǐyào gōngfu shēn, tiě chǔ mó chéng zhēn', 'লেগে থাকলে লোহার দণ্ডও ঘষে সুই বানানো যায়।'],
    ['失败是成功之母', 'shībài shì chénggōng zhī mǔ', 'ব্যর্থতাই সাফল্যের জননী।'],
    ['书山有路勤为径', 'shū shān yǒu lù qín wéi jìng', 'জ্ঞানের পাহাড়ে ওঠার পথ হলো পরিশ্রম।']
  ];

  // ---------- সাউন্ড ----------
  // সাউন্ড কোডে তৈরি তরঙ্গ; বাজানো হয় নিচের OUT যন্ত্র দিয়ে (Android/কম্পিউটারে Web Audio,
  // iPhone-এ <audio> — সাইলেন্ট সুইচেও বাজে)। কোনো ফাইল লাগে না, তাই সরাসরি খোলা HTML-এও চলে।
  const RATE = 22050;
  const hz = n => 440 * Math.pow(2, (n - 69) / 12); // MIDI নোট → Hz
  // notes: [নোট, শুরু(সেকেন্ড), দৈর্ঘ্য, ভলিউম, ধরন('bell'|'soft'), স্লাইড(সেমিটোন)]
  function render(notes) {
    const len = Math.ceil(RATE * Math.max(...notes.map(n => n[1] + n[2])) + RATE * 0.05);
    const buf = new Float32Array(len);
    notes.forEach(([note, at, dur, vol, kind, slide]) => {
      const s0 = Math.floor(at * RATE), N = Math.floor(dur * RATE), f0 = hz(note), f1 = hz(note + (slide || 0));
      const parts = kind === 'soft' ? [[1, 1], [2, 0.12]] : [[1, 1], [2, 0.35], [3, 0.12], [4.2, 0.05]];
      let ph = parts.map(() => 0);
      for (let i = 0; i < N && s0 + i < len; i++) {
        const t = i / RATE, k = i / N, f = f0 + (f1 - f0) * k;
        const att = Math.min(1, t / (kind === 'soft' ? 0.03 : 0.006));
        const env = att * (kind === 'soft' ? Math.pow(1 - k, 1.6) : Math.exp(-t * 6 / dur) * (1 - k));
        let v = 0;
        parts.forEach(([m, a], j) => { ph[j] += 2 * Math.PI * f * m / RATE; v += a * Math.sin(ph[j]); });
        buf[s0 + i] += v * env * vol;
      }
    });
    let peak = 0; for (const x of buf) peak = Math.max(peak, Math.abs(x));
    const g = peak > 0.95 ? 0.95 / peak : 1; for (let i = 0; i < len; i++) buf[i] *= g;
    return { f32: buf, rate: RATE };
  }
  // ---------- সাউন্ড বাজানোর যন্ত্র (সব জায়গায় কাজ করে) ----------
  // ১) Android, কম্পিউটার: Web Audio — কোনো ফাইল/লিংক লাগে না, তাই ফোনে সরাসরি খোলা
  //    HTML ফাইলেও (content://, file://) বাজে।
  // ২) iPhone/iPad: <audio> + data: লিংক — সাইলেন্ট সুইচ অন থাকলেও বাজে।
  // ৩) একটা ব্যর্থ হলে আরেকটা চেষ্টা করে।
  const OUT = (function () {
    const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const AC = window.AudioContext || window.webkitAudioContext;
    let ctx = null, gain = null, vol = 0.85;
    const pool = []; let pi = 0;
    function getCtx() { if (!AC) return null; if (!ctx) { try { ctx = new AC(); gain = ctx.createGain(); gain.gain.value = vol; gain.connect(ctx.destination); } catch (e) { ctx = null; } } return ctx; }
    function dataURL(s) {
      if (s.data) return s.data; const b = s.f32, n = b.length, R = s.rate;
      const dv = new DataView(new ArrayBuffer(44 + n * 2)), w = (o, t) => { for (let i = 0; i < t.length; i++) dv.setUint8(o + i, t.charCodeAt(i)); };
      w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, R, true); dv.setUint32(28, R * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * 2, true);
      for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, b[i])) * 32767, true);
      const u8 = new Uint8Array(dv.buffer); let bin = ''; for (let i = 0; i < u8.length; i += 8192) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 8192));
      return (s.data = 'data:audio/wav;base64,' + btoa(bin));
    }
    function viaCtx(s, rate) {
      const c = getCtx(); if (!c) return false;
      if (c.state !== 'running') { try { c.resume(); } catch (e) {} if (c.state !== 'running') return false; }
      if (!s.ab) { s.ab = c.createBuffer(1, s.f32.length, s.rate); s.ab.getChannelData(0).set(s.f32); }
      const src = c.createBufferSource(); src.buffer = s.ab; src.playbackRate.value = rate || 1; src.connect(gain); src.start(); return true;
    }
    function viaTag(s, rate) {
      if (!pool.length) for (let i = 0; i < 6; i++) { const a = new Audio(); a.setAttribute('playsinline', ''); a.preload = 'auto'; pool.push(a); }
      const a = pool[pi++ % pool.length]; a.src = dataURL(s); a.volume = vol; a.playbackRate = rate || 1;
      const p = a.play(); if (p && p.catch) p.catch(() => { if (!IOS) viaCtx(s, rate); });
      return true;
    }
    function play(s, rate) { try { if (IOS) return viaTag(s, rate); return viaCtx(s, rate) || viaTag(s, rate); } catch (e) { try { return viaTag(s, rate); } catch (e2) { return false; } } }
    function unlock() {
      const c = getCtx(); if (c) { try { c.resume(); const b = c.createBuffer(1, 64, 22050), src = c.createBufferSource(); src.buffer = b; src.connect(c.destination); src.start(); } catch (e) {} }
      if (IOS) { const silent = { f32: new Float32Array(400), rate: 22050 }; for (let i = 0; i < 6; i++) viaTag(silent); }
    }
    ['pointerdown', 'touchstart', 'touchend', 'keydown', 'click'].forEach(e => addEventListener(e, unlock, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx && ctx.state !== 'running') { try { ctx.resume(); } catch (e) {} } });
    return { play, unlock, setVol(v) { vol = v; if (gain) gain.gain.value = v; }, state: () => (ctx ? ctx.state : 'none') + (IOS ? '/ios' : '') };
  })();

  const RECIPES = {
    // সঠিক: উপরে ওঠা উজ্জ্বল ঘণ্টা C-E-G + ঝিকমিক; টানা সঠিক হলে প্রতিবার একটু উঁচু সুর
    good: c => { const b = 79 + c; return [[b, 0, .35, .5], [b + 4, .07, .35, .45], [b + 7, .14, .7, .5], [b + 19, .2, .5, .12]]; },
    // মাইলফলক: ছোট বিজয়-সুর
    fanfare: () => [[72, 0, .4, .45], [76, .11, .4, .45], [79, .22, .4, .45], [84, .33, .5, .5], [72, .5, 1.4, .22], [76, .5, 1.4, .22], [79, .5, 1.4, .22], [84, .5, 1.4, .25], [88, .5, 1.4, .2]],
    // ভুল: নরম নেমে যাওয়া "উঁহু", তারপর ছোট্ট উঠতি দুটো নোট — "আবার চেষ্টা করো, পারবে"
    bad: () => [[64, 0, .24, .5, 'soft', -2], [60, .17, .3, .45, 'soft', -1], [67, .52, .3, .22], [72, .64, .55, .26]],
    // পাঠ শেষ
    finish: () => [[72, 0, .5, .45], [76, .14, .5, .45], [79, .28, .5, .45], [84, .42, .5, .5], [81, .62, .4, .4], [84, .76, .4, .45], [88, .92, .9, .5], [60, 1, 1.8, .2], [67, 1, 1.8, .2], [72, 1, 1.8, .2], [76, 1, 1.8, .18]],
    // সাউন্ড চালু: উজ্জ্বল উঠতি “টিং-টিং!” · বন্ধ: নরম নেমে যাওয়া
    on: () => [[72, 0, .18, .45], [79, .09, .18, .45], [84, .18, .45, .5], [96, .24, .35, .12]],
    off: () => [[79, 0, .16, .35, 'soft'], [72, .1, .3, .3, 'soft', -2]],
    silent: () => [[60, 0, .05, 0]]
  };
  const cache = {}; let lastErr = '';
  const snd = (name, c) => { const k = name + (c || 0); return cache[k] || (cache[k] = render(RECIPES[name](c || 0))); };
  function play(name, c) { if (window.HSK_MUTED) return true; const ok = OUT.play(snd(name, c)); if (!ok) lastErr = 'audio-failed'; return ok; }
  function unlock() { OUT.unlock(); }
  setTimeout(() => { ['good', 'bad', 'fanfare', 'finish'].forEach(n => snd(n, 1)); }, 300); // আগে থেকে তৈরি রাখা
  const SOUNDS = {
    good: combo => play('good', Math.min(combo, 7)),
    fanfare: () => play('fanfare'),
    bad: () => play('bad'),
    finish: () => play('finish')
  };

  // ---------- পান্ডা মাসকট (অভিব্যক্তি বদলায়) ----------
  function panda(mood) {
    // mood: happy | cheer | sad | finish
    const eyes = {
      happy: '<path d="M33 46q5-6 10 0M57 46q5-6 10 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
      cheer: '<path d="M38 42l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1zM62 42l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#ffd84a"/>',
      finish: '<path d="M33 46q5-6 10 0M57 46q5-6 10 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
      sad: '<circle cx="38" cy="47" r="4" fill="#fff"/><circle cx="62" cy="47" r="4" fill="#fff"/><circle cx="39" cy="48" r="2" fill="#222"/><circle cx="63" cy="48" r="2" fill="#222"/>'
    }[mood];
    const mouth = {
      happy: '<path d="M43 64q7 7 14 0" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>',
      cheer: '<path d="M41 62q9 12 18 0z" fill="#c8281e"/>',
      finish: '<path d="M41 62q9 12 18 0z" fill="#c8281e"/>',
      sad: '<path d="M44 67q6-4 12 0" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>'
    }[mood];
    const extra = mood === 'sad'
      ? '<path d="M78 70q6-2 8 4q2 6-4 8" stroke="#222" stroke-width="3" fill="#fff"/><text x="70" y="22" font-size="16" font-weight="900" fill="#c8281e" font-family="Noto Serif SC,serif">油</text>' // মুঠি তুলে "加油"
      : mood === 'happy' ? '' : '<path d="M10 20l3 6 6 1-5 4 2 6-6-3-5 3 1-6-4-4 6-1z" fill="#ffd84a"/><path d="M86 14l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#ffd84a"/>';
    const blush = mood === 'sad' ? '' : '<ellipse cx="30" cy="60" rx="5" ry="3" fill="#ff9aa8" opacity=".8"/><ellipse cx="70" cy="60" rx="5" ry="3" fill="#ff9aa8" opacity=".8"/>';
    return `<svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true">
      <circle cx="22" cy="24" r="13" fill="#222"/><circle cx="78" cy="24" r="13" fill="#222"/>
      <ellipse cx="50" cy="54" rx="38" ry="34" fill="#fff" stroke="#222" stroke-width="2.5"/>
      <ellipse cx="38" cy="47" rx="10" ry="12" fill="#222" transform="rotate(-20 38 47)"/>
      <ellipse cx="62" cy="47" rx="10" ry="12" fill="#222" transform="rotate(20 62 47)"/>
      ${eyes}<ellipse cx="50" cy="58" rx="5" ry="3.5" fill="#222"/>${mouth}${blush}${extra}</svg>`;
  }

  // ---------- টোস্ট ও কনফেটি ----------
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let toast, canvas, parts = [], raf = 0, hideT = 0;
  function ensure() {
    if (toast) return;
    toast = document.createElement('div'); toast.className = 'fx-toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    canvas = document.createElement('canvas'); canvas.className = 'fx-canvas'; document.body.appendChild(canvas);
  }
  function show(mood, msg, extraLine, ms) {
    ensure();
    toast.className = 'fx-toast ' + (mood === 'sad' ? 'bad' : 'good') + (mood === 'cheer' || mood === 'finish' ? ' big' : '');
    toast.innerHTML = `<div class="fx-pd">${panda(mood)}</div><div><div class="fx-zh">${msg[0]}</div><div class="fx-py">${msg[1]}</div><div class="fx-bn">${msg[2]}</div>${extraLine ? `<div class="fx-x">${extraLine}</div>` : ''}</div>`;
    void toast.offsetWidth; toast.classList.add('on');
    clearTimeout(hideT); hideT = setTimeout(() => toast.classList.remove('on'), ms || 1500);
  }
  function confetti(n) {
    if (reduce()) return;
    ensure();
    const W = canvas.width = innerWidth, H = canvas.height = innerHeight;
    const cols = ['#c8281e', '#ffd84a', '#2f8a3a', '#2357c8', '#ff8fa3', '#d98a00'];
    for (let i = 0; i < n; i++) parts.push({ x: W / 2 + (Math.random() - .5) * 120, y: 110, vx: (Math.random() - .5) * 11, vy: Math.random() * -7 - 2, r: Math.random() * 6 + 3, c: cols[i % cols.length], a: Math.random() * 6, life: 90 + Math.random() * 40 });
    if (!raf) tick();
  }
  function tick() {
    const g = canvas.getContext('2d'); g.clearRect(0, 0, canvas.width, canvas.height);
    parts = parts.filter(p => p.life-- > 0 && p.y < canvas.height + 20);
    parts.forEach(p => { p.vy += 0.25; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += 0.15;
      g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.globalAlpha = Math.min(1, p.life / 30); g.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); g.restore(); });
    raf = parts.length ? requestAnimationFrame(tick) : 0;
  }
  function say(text) { // চীনা উৎসাহবাণী উচ্চারণ
    if (window.VOICE) VOICE.speak(text, 'zh-CN', 0.95);
  }
  const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // ---------- পাবলিক API ----------
  let combo = 0;
  window.FX = {
    // ok: সঠিক কি না; o = {sound:true/false, voice:true/false, quiet:true (শুধু সাউন্ড, টোস্ট নয়)}
    react(ok, o) {
      o = o || {};
      if (ok) {
        combo++;
        const ms = STREAK[combo];
        if (ms) {
          if (o.sound !== false) SOUNDS.fanfare();
          show('cheer', ms, 'টানা সঠিক: ' + bn(combo), 2200); confetti(120);
          if (o.voice !== false) setTimeout(() => say(ms[0]), 1300);
        } else {
          if (o.sound !== false) SOUNDS.good(combo);
          if (!o.quiet) show('happy', pick(GOOD), combo > 1 ? 'টানা সঠিক: ' + bn(combo) : '', 1200);
          confetti(combo > 2 ? 26 : 14);
        }
      } else {
        combo = 0;
        if (o.sound !== false) SOUNDS.bad();
        if (!o.quiet) show('sad', pick(BAD), '', 1900);
      }
      return combo;
    },
    finish(o) {
      o = o || {};
      if (o.sound !== false) SOUNDS.finish();
      confetti(160);
      const q = pick(QUOTES);
      show('finish', ['完成了！', 'wánchéng le', 'পাঠ শেষ! নিজেকে একটা বাহবা দাও।'], '', 2600);
      return q;
    },
    quote: () => pick(QUOTES),
    unlock,
    setVolume(v) { OUT.setVol(Math.max(0, Math.min(1, v))); },
    audioState: () => OUT.state(),
    lastError: () => lastErr,
    play: name => play(name, 1),
    combo: () => combo,
    reset() { combo = 0; },
    test(kind) { kind === 'bad' ? this.react(false) : kind === 'finish' ? this.finish() : kind === 'cheer' ? (combo = 4, this.react(true)) : this.react(true); }
  };
})();
