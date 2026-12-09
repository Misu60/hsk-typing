/*
 * voice.js — শব্দ উচ্চারণ (ব্রাউজারের Text-to-Speech)।
 * মোবাইল ও বিভিন্ন ব্রাউজারের সমস্যা সামলায়:
 *  - ভয়েস তালিকা দেরিতে আসে → বারবার খোঁজে
 *  - iPhone/Android-এ প্রথমবার আঙুলের চাপে "আনলক" করতে হয় → unlock()
 *  - Chrome-এ cancel() এর পর সাথে সাথে speak() করলে চুপ থাকে → ছোট বিরতি
 *  - Chrome-এ utterance মুছে গেলে কথা থেমে যায় → রেফারেন্স ধরে রাখে
 *  - zh-HK (ক্যান্টোনিজ) ভয়েস এড়িয়ে ম্যান্ডারিন ভয়েস বেছে নেয়
 */
(function () {
  const synth = ('speechSynthesis' in window) ? window.speechSynthesis : null;
  let voices = [], unlocked = false, keep = [];
  function load() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  if (synth) {
    load();
    try { synth.addEventListener ? synth.addEventListener('voiceschanged', load) : (synth.onvoiceschanged = load); } catch (e) {}
    let n = 0; const poll = setInterval(() => { load(); if (voices.length || ++n > 20) clearInterval(poll); }, 250);
  }
  const norm = l => (l || '').replace('_', '-').toLowerCase();
  function pick(lang) {
    if (!voices.length) load();
    const L = norm(lang);
    if (L.startsWith('zh')) {
      const zh = voices.filter(v => /^(zh|cmn)/.test(norm(v.lang)) && !/hk|yue/.test(norm(v.lang)));
      const score = v => (norm(v.lang) === 'zh-cn' ? 4 : /cn|hans/.test(norm(v.lang)) ? 3 : 1) + (/google|natural|premium|enhanced|xiaoxiao|yunxi|tingting|lili/i.test(v.name) ? 2 : 0) + (v.localService ? 0.5 : 0);
      return zh.sort((a, b) => score(b) - score(a))[0] || voices.find(v => /chinese|mandarin|普通话|中文/i.test(v.name)) || null;
    }
    const en = voices.filter(v => norm(v.lang).startsWith(L.slice(0, 2)));
    return en.find(v => norm(v.lang) === L && /google|natural|samantha|enhanced/i.test(v.name)) || en.find(v => norm(v.lang) === L) || en[0] || null;
  }
  function speak(text, lang, rate, onend) {
    if (!synth || !text) return false;
    lang = lang || 'zh-CN';
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = rate || 0.85; u.pitch = 1; u.volume = 1;
    const v = pick(lang); if (v) { u.voice = v; u.lang = v.lang; }
    keep.push(u); if (keep.length > 5) keep.shift();
    u.onend = u.onerror = () => { keep = keep.filter(x => x !== u); if (onend) { const f = onend; onend = null; f(); } };
    try {
      if (synth.paused) synth.resume();
      if (synth.speaking || synth.pending) { synth.cancel(); setTimeout(() => synth.speak(u), 70); }
      else synth.speak(u);
    } catch (e) { return false; }
    return true;
  }
  // প্রথম টাচ/ক্লিকে চুপচাপ একটা খালি উচ্চারণ — এতে মোবাইলে পরের উচ্চারণগুলো চালু হয়
  function unlock() {
    if (unlocked || !synth) return; unlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'zh-CN'; synth.speak(u); } catch (e) {}
  }
  ['pointerdown', 'touchend', 'keydown'].forEach(e => addEventListener(e, unlock, { once: true, capture: true }));
  window.VOICE = {
    speak, unlock,
    supported: () => !!synth,
    zhVoice: () => { load(); const v = pick('zh-CN'); return v ? v.name + ' (' + v.lang + ')' : null; },
    enVoice: () => { load(); const v = pick('en-US'); return v ? v.name : null; },
    count: () => { load(); return voices.length; }
  };
})();
