/*
 * nav.js — ওপরের মেনু নতুন করে সাজানো।
 * আগে ১৭টা লিংক এক লাইনে ছিল, ফোনে ডানে-বামে টানতে হতো।
 * এখন ৫টা দলের বোতাম এক সারিতে; চাপলে নিচে একটা প্যানেল খোলে, সেখান থেকে একটা বেছে নাও।
 * আসল <a> লিংকগুলোই প্যানেলে সরানো হয়, তাই app.js-এর রাউটিং আর হাইলাইট আগের মতোই কাজ করে।
 */
(function () {
  const nav = document.getElementById('nav'); if (!nav) return;
  const L = (bn, en) => (window.HSK_LANG === 'en' ? en : bn);
  const GROUPS = [
    { id: 'home', ic: '🏠', bn: 'হোম', en: 'Home', items: ['home'] },
    { id: 'type', ic: '⌨️', bn: 'টাইপিং', en: 'Typing', items: ['pinyin', 'english', 'write'] },
    { id: 'prac', ic: '🎯', bn: 'অনুশীলন', en: 'Practice', items: ['coach', 'plan', 'exam', 'review', 'quiz', 'sentence', 'mock'] },
    { id: 'learn', ic: '📚', bn: 'শেখো', en: 'Learn', items: ['scan', 'voice', 'sounds', 'words', 'topics', 'mindmap', 'grammar', 'radicals', 'hsk3'] },
    { id: 'know', ic: '🏮', bn: 'জানো', en: 'Explore', items: ['daily', 'hanzi', 'stories', 'china', 'methods'] }
  ];
  const INFO = { // আইকন আর এক লাইনের বর্ণনা
    coach: ['🧠', 'আজ কী করবে — কোচ সাজিয়ে দেবে', 'What to do today — your coach'], scan: ['📷', 'ক্যামেরায় চীনা লেখা পড়ো', 'Read Chinese with the camera'], voice: ['🎤', 'বলো — লেখা হবে, অনুবাদও', 'Speak — typed and translated'],
    plan: ['📅', 'রোজ নতুন শব্দ: দেখো, টাইপ, পরীক্ষা', 'New words daily: look, type, test'], daily: ['☀️', 'সকাল থেকে রাত — রোজকার কথোপকথন', 'Everyday talk, morning to night'],
    home: ['🏠', 'আজকের লক্ষ্য, অগ্রগতি', 'Today’s goal and progress'], pinyin: ['拼', 'অক্ষর দেখে পিনইন টাইপ', 'Type pinyin for characters'], english: ['Aa', 'বাংলা দেখে ইংরেজি টাইপ', 'Type English from Bangla'], write: ['✍️', 'আঙুল দিয়ে অক্ষর লেখো', 'Write characters by hand'],
    exam: ['考', 'HSK ২.০ ও ৩.০ পূর্ণ পরীক্ষা, তিন ধাপে', 'Full HSK 2.0 & 3.0 exams, 3 levels'], review: ['🔁', 'ভুলে যাওয়ার আগেই রিভিশন', 'Spaced-repetition review'], quiz: ['❓', 'অর্থ, অক্ষর, উচ্চারণ', 'Meaning, character, sound'], sentence: ['句', 'শ্রুতিলিখন, বাক্য সাজাও', 'Dictation and word order'], mock: ['📝', 'সময় ধরে ৩০ প্রশ্ন', '30 timed questions'],
    sounds: ['🔊', 'সব সিলেবল আর চার টোন', 'All syllables and tones'], words: ['📖', 'খোঁজো, শব্দ-পরিবার', 'Search and word families'], topics: ['🗂️', 'পরিবার, খাবার, পশুপাখি… বিষয় ধরে', 'Family, food, animals… by topic'], grammar: ['语', '৭৪টি পয়েন্ট বাংলায়', '74 points explained'], radicals: ['部', 'অক্ষরের মূল অংশ', 'Building blocks of characters'], hsk3: ['3.0', 'নতুন ৯ লেভেলের তালিকা', 'New 9-level word list'],
    mindmap: ['🧠', 'শব্দ-অক্ষর-গ্রামারের ম্যাপ, লুকিয়ে মনে করো', 'Maps of words and grammar, hide and recall'],
    hanzi: ['甲', 'অক্ষরের জন্মকথা, মনে রাখার কৌশল', 'Where characters came from'], stories: ['📚', 'লেভেল অনুযায়ী গল্প', 'Graded stories'], china: ['🇨🇳', 'বাস্তব কথোপকথন', 'Real-life dialogues'], methods: ['🧠', 'বিশ্বের শেখার কৌশল', 'Study methods']
  };
  // নতুন “অক্ষরের ইতিহাস” লিংক যোগ করো (না থাকলে)
  [['hanzi', 'অক্ষরের ইতিহাস', 'Character history'], ['exam', 'HSK পরীক্ষা', 'HSK exam']].forEach(([id, bn, en]) => { if (!nav.querySelector(`a[href="#${id}"]`)) { const a = document.createElement('a'); a.href = '#' + id; a.textContent = L(bn, en); a.setAttribute('data-keep-bn', ''); nav.appendChild(a); } });
  const links = {}; nav.querySelectorAll('a[href^="#"]').forEach(a => links[a.getAttribute('href').slice(1)] = a);
  const row = document.createElement('div'); row.className = 'ngRow'; row.setAttribute('role', 'menubar');
  const panel = document.createElement('div'); panel.className = 'ngPanel'; panel.hidden = true;
  nav.innerHTML = ''; nav.classList.add('ng'); nav.append(row, panel);
  let open = null;
  GROUPS.forEach(g => {
    const b = document.createElement('button'); b.className = 'ngBtn'; b.dataset.g = g.id; b.setAttribute('aria-haspopup', g.items.length > 1 ? 'true' : 'false'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('data-keep-bn', '');
    b.innerHTML = `<span class="ngIc">${g.ic}</span><span class="ngTx">${L(g.bn, g.en)}</span>${g.items.length > 1 ? '<i class="ngCaret">▾</i>' : ''}`;
    row.appendChild(b);
    // লুকানো ধারক: লিংকগুলো এখানে থাকে, প্যানেল খুললে দেখানো হয়
    g.box = document.createElement('div'); g.box.className = 'ngList';
    g.items.forEach(id => { const a = links[id]; if (!a) return; const [ic, bn, en] = INFO[id] || ['•', '', ''];
      const label = a.textContent; a.innerHTML = ''; a.className = 'ngItem';
      a.insertAdjacentHTML('beforeend', `<span class="ngIIc zh">${ic}</span><span class="ngIT"><b>${label}</b><small data-keep-bn>${L(bn, en)}</small></span>`); g.box.appendChild(a); });
    b.addEventListener('click', e => {
      e.stopPropagation();
      if (g.items.length === 1) { close(); location.hash = g.items[0]; return; }
      if (open === g) return close();
      show(g);
    });
  });
  function show(g) {
    open = g; panel.innerHTML = ''; panel.appendChild(g.box); panel.hidden = false;
    row.querySelectorAll('.ngBtn').forEach(b => { const on = b.dataset.g === g.id; b.classList.toggle('open', on); b.setAttribute('aria-expanded', on ? 'true' : 'false'); });
    requestAnimationFrame(() => panel.classList.add('in'));
    try { window.FX && FX.play('tick'); } catch (e) {}
  }
  function close() { open = null; panel.classList.remove('in'); panel.hidden = true; row.querySelectorAll('.ngBtn').forEach(b => { b.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); }); }
  panel.addEventListener('click', e => { if (e.target.closest('a')) setTimeout(close, 60); });
  document.addEventListener('click', e => { if (open && !nav.contains(e.target)) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  function mark() {
    const v = location.hash.slice(1) || 'home';
    GROUPS.forEach(g => { const b = row.querySelector(`[data-g="${g.id}"]`); const on = g.items.includes(v); b.classList.toggle('on', on);
      const a = on && links[v]; b.title = a ? a.querySelector('b').textContent : ''; });
  }
  addEventListener('hashchange', () => setTimeout(mark, 0)); mark();
  window.NAV = { close, mark };
})();
