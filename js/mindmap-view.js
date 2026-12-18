/*
 * mindmap-view.js — মাইন্ড ম্যাপ (#mindmap)
 *  ইঞ্জিন js/mindmap.js (খেলাঘর অ্যাপেও একই)। এখানে চীনা শেখার জন্য তৈরি টেমপ্লেট:
 *  - বিষয় থেকে শব্দের ম্যাপ (data/topics.js), লেভেল অনুযায়ী শাখা
 *  - একটা অক্ষর থেকে শব্দ-পরিবার (学 → 学生, 学习, 大学…)
 *  - লেভেলের গ্রামার এক পাতায়
 *  - নিজের পরিচয়, মূল অংশ (radical), HSK প্রস্তুতি
 *  শাখায় চীনা লেখা থাকলে 🔊 চাপলে উচ্চারণ শোনা যায়। ম্যাপ এই ব্রাউজারেই সেভ থাকে।
 */
(function () {
  const $ = s => document.querySelector(s);
  const A = () => window.APP;
  const EN = () => window.HSK_LANG === 'en';
  const L = (bn, en) => (EN() ? en : bn);
  const N = n => (EN() ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  const ZH = /[\u3400-\u9fff]+/g;
  const LVN = l => (A().LVS && A().LVS[l]) || N(l);
  const mean = w => String((EN() ? w[4] : w[5] || w[4]) || '').split(/[;；]/)[0].trim();
  const wn = w => `${w[1]} ${w[2]} · ${mean(w)}`;
  let mm = null;

  const STATIC = [
    { id: 'intro', ic: '🙋', bn: 'নিজের পরিচয় (自我介绍)', en: 'Introducing yourself (自我介绍)', sub: ['HSK ১–২ · কথা বলা', 'HSK 1–2 · speaking'], o: `🙋 自我介绍 | 🙋 自我介绍 (self-introduction)
  নাম | Name
    我叫…… wǒ jiào | 我叫…… wǒ jiào (my name is)
  দেশ | Country
    我是孟加拉国人 | 我是孟加拉国人 (I’m from Bangladesh)
  পড়াশোনা/কাজ | Study/work
    我是学生 | 我是学生 (I’m a student)
    我在北京学习 | 我在北京学习 (I study in Beijing)
  পরিবার | Family
    我家有……口人 | 我家有……口人 (my family has … people)
  শখ | Hobbies
    我喜欢…… | 我喜欢…… (I like …)
  শেষে | Ending
    认识你很高兴 | 认识你很高兴 (nice to meet you)` },
    { id: 'radicals', ic: '🧩', bn: 'মূল অংশ (部首) দিয়ে অক্ষর', en: 'Characters by radical (部首)', sub: ['অক্ষর মনে রাখার কৌশল', 'A trick for remembering characters'], o: `🧩 部首 | 🧩 部首 (radicals)
  氵 পানি | 氵 water
    河 hé নদী | 河 hé river
    海 hǎi সমুদ্র | 海 hǎi sea
    洗 xǐ ধোয়া | 洗 xǐ wash
    汉 hàn চীনা (হান) | 汉 hàn Chinese (Han)
  口 মুখ | 口 mouth
    吃 chī খাওয়া | 吃 chī eat
    喝 hē পান করা | 喝 hē drink
    叫 jiào ডাকা | 叫 jiào call
    吗 ma প্রশ্নবোধক | 吗 ma question word
  木 গাছ | 木 tree
    树 shù গাছ | 树 shù tree
    林 lín বন | 林 lín woods
    桌 zhuō টেবিল | 桌 zhuō table
  女 নারী | 女 woman
    妈 mā মা | 妈 mā mum
    姐 jiě বড় বোন | 姐 jiě older sister
    好 hǎo ভালো | 好 hǎo good
  亻 মানুষ | 亻 person
    你 nǐ তুমি | 你 nǐ you
    他 tā সে | 他 tā he
    住 zhù থাকা | 住 zhù live` },
    { id: 'hskprep', ic: '🎯', bn: 'HSK পরীক্ষার প্রস্তুতি', en: 'HSK exam preparation', sub: ['পরিকল্পনা', 'A plan'], o: `🎯 HSK | 🎯 HSK
  শব্দ | Vocabulary
    রোজ নতুন শব্দ (পরিকল্পনা) | New words daily (Plan)
    রিভিউ (SRS) | Review (SRS)
  শোনা 听力 | Listening 听力
    গল্প ও কথোপকথন শোনো | Listen to stories and dialogues
    শ্যাডোয়িং | Shadowing
  পড়া 阅读 | Reading 阅读
    অক্ষর চেনা | Recognise characters
    গ্রামার প্যাটার্ন | Grammar patterns
  লেখা 书写 | Writing 书写
    পিনইন টাইপিং | Pinyin typing
    বাক্য সাজাও | Sentence ordering
  পরীক্ষা | Exam
    মক টেস্ট | Mock test
    সময় ধরে অনুশীলন | Timed practice` }
  ];

  function topicMap(id) {
    const t = (window.HSK_TOPICS || []).find(x => x.id === id); if (!t) return null;
    const by = A().byH(), ws = t.w.split(/\s+/).map(h => by[h]).filter(Boolean); if (!ws.length) return null;
    const lv = {}; ws.forEach(w => (lv[w[0]] = lv[w[0]] || []).push(w));
    const ks = Object.keys(lv).sort((a, b) => a - b);
    return { t: `${t.zh} ${L(t.bn, t.en)}`, e: t.ic, k: ks.map((l, i) => ({ t: `HSK ${LVN(+l)} (${N(lv[l].length)})`, f: i > 1 ? 1 : 0, k: lv[l].slice(0, 24).map(w => ({ t: wn(w), k: [] })) })) };
  }
  function charMap(ch) {
    ch = String(ch || '').trim(); const c = (ch.match(ZH) || [''])[0][0]; if (!c) return null;
    const W = A().words(), has = W.filter(w => w[1].includes(c) && w[1] !== c); const self = W.find(w => w[1] === c);
    if (!has.length && !self) return null;
    const start = has.filter(w => w[1][0] === c), other = has.filter(w => w[1][0] !== c);
    const k = [];
    if (start.length) k.push({ t: L(`শুরুতে ${c} (${N(start.length)})`, `${c} at the start (${start.length})`), k: start.sort((a, b) => a[0] - b[0]).slice(0, 20).map(w => ({ t: wn(w), k: [] })) });
    if (other.length) k.push({ t: L(`মাঝে/শেষে ${c} (${N(other.length)})`, `${c} in the middle/end (${other.length})`), k: other.sort((a, b) => a[0] - b[0]).slice(0, 20).map(w => ({ t: wn(w), k: [] })) });
    k.push({ t: L('মনে রাখার ছবি', 'Memory picture'), e: '💡', k: [{ t: L('অক্ষরটা কিসের মতো দেখতে? এখানে লেখো', 'What does it look like? Write it here'), k: [] }] });
    return { t: self ? `${c} ${self[2]} · ${mean(self)}` : c, k };
  }
  function grammarMap(l) {
    const G = (window.HSK_GRAMMAR || []).filter(g => g.l === +l); if (!G.length) return null;
    const clean = s => String(s || '').replace(/\//g, '');
    return { t: L(`HSK ${N(l)} গ্রামার`, `HSK ${l} grammar`), e: '语', k: G.slice(0, 30).map((g, i) => ({ t: EN() ? g.t : `${g.t} — ${g.bn}`, f: i > 3 ? 1 : 0, k: [g.p ? { t: g.p, k: [] } : null, g.eg && g.eg[0] ? { t: `${clean(g.eg[0][0])} (${clean(g.eg[0][1])})`, k: [] } : null].filter(Boolean) })) };
  }

  function guideHTML() {
    return L(`<h3>🀄 চীনা শেখায় মাইন্ড ম্যাপ</h3><ul>
<li><b>একটা অক্ষর মাঝখানে</b> — যেমন 学: শাখায় 学生, 学习, 大学… একই অক্ষরের শব্দ একসাথে মনে থাকে। (“➕ নতুন → অক্ষর থেকে শব্দ-পরিবার”)</li>
<li><b>বিষয় ধরে</b> — খাবার মাঝখানে, শাখায় ফল, সবজি, পানীয়, রান্না… (“বিষয় থেকে শব্দ”)। তারপর নিজের দরকারি শব্দ যোগ করো।</li>
<li><b>মূল অংশ (部首)</b> — 氵 থাকলে প্রায়ই পানির সাথে সম্পর্ক, 口 থাকলে মুখের কাজ। অক্ষরকে টুকরোয় ভেঙে মনে রাখা সহজ।</li>
<li><b>গ্রামার</b> — এক লেভেলের সব প্যাটার্ন এক পাতায়; প্রতিটায় নিজের একটা উদাহরণ বাক্য লেখো।</li>
<li><b>কথা বলার প্রস্তুতি</b> — “নিজের পরিচয়” বা যেকোনো বিষয়ে কী কী বলবে তার ম্যাপ; তারপর ম্যাপ দেখে জোরে বলো।</li>
<li><b>🙈 মনে করো</b> — চীনা শব্দের শাখা লুকিয়ে অর্থ থেকে শব্দ মনে করো, তারপর 🔊 চেপে উচ্চারণ মিলাও।</li></ul>`,
    `<h3>🀄 Mind maps for learning Chinese</h3><ul>
<li><b>One character in the middle</b> — e.g. 学: branches 学生, 学习, 大学… words sharing a character stick together. (“➕ New → Word family from a character”)</li>
<li><b>By topic</b> — food in the middle, branches for fruit, vegetables, drinks, cooking… (“Words from a topic”). Then add the words you need.</li>
<li><b>Radicals (部首)</b> — 氵 often relates to water, 口 to the mouth. Breaking characters into parts makes them easier to remember.</li>
<li><b>Grammar</b> — all of a level’s patterns on one page; add your own example sentence to each.</li>
<li><b>Speaking practice</b> — map what you’ll say about yourself or any topic, then say it aloud looking at the map.</li>
<li><b>🙈 Recall</b> — hide the Chinese branches, recall the word from its meaning, then tap 🔊 to check the pronunciation.</li></ul>`);
  }

  function show() {
    const v = $('#v-mindmap'); if (!v) return;
    if (mm) { mm.refresh(); return; }
    v.innerHTML = `<h1>${L('মাইন্ড ম্যাপ', 'Mind map')} <span class="zh" style="color:var(--red)">思维导图</span></h1>
      <p class="sub">${L('শব্দ, অক্ষর আর গ্রামার এক পাতায় সাজাও — তারপর শাখা লুকিয়ে নিজেকে পরীক্ষা করো।', 'Arrange words, characters and grammar on one page — then hide branches and test yourself.')}</p><div id="mmHost"></div>`;
    const lang = EN() ? 'en' : 'bn';
    const tpl = [
      { id: 'topic', ic: '🗂️', bn: 'বিষয় থেকে শব্দ', en: 'Words from a topic', sub: ['খাবার, পরিবার, যানবাহন…', 'Food, family, transport…'], first: true,
        ask: { bn: 'কোন বিষয়?', en: 'Which topic?', opts: () => (window.HSK_TOPICS || []).map(t => [t.id, `${t.ic} ${L(t.bn, t.en)} ${t.zh}`]) }, make: v => topicMap(v || 'food') },
      { id: 'char', ic: '字', bn: 'অক্ষর থেকে শব্দ-পরিবার', en: 'Word family from a character', sub: ['যেমন 学, 人, 大', 'e.g. 学, 人, 大'],
        ask: { bn: 'একটা চীনা অক্ষর লেখো', en: 'Type one Chinese character', ph: '学', no: 'এই অক্ষরের কোনো শব্দ তালিকায় নেই — অন্য অক্ষর লেখো।', noEn: 'No words with this character in the list — try another.' }, make: charMap },
      { id: 'grammar', ic: '语', bn: 'লেভেলের গ্রামার', en: 'Grammar of a level', sub: ['এক পাতায় সব প্যাটার্ন', 'All patterns on one page'],
        ask: { bn: 'কোন লেভেল?', en: 'Which level?', opts: () => [1, 2, 3, 4, 5, 6].filter(l => (window.HSK_GRAMMAR || []).some(g => g.l === l)).map(l => [l, 'HSK ' + N(l)]) }, make: grammarMap }
    ].concat(STATIC.map(tp => ({ ...tp, make: () => window.MindMap.parse(tp.o, lang) })));
    tpl[0].make = v => topicMap(v || 'food') || topicMap(((window.HSK_TOPICS || [])[0] || {}).id);
    mm = window.MindMap($('#mmHost'), {
      t: L, lang, num: N, templates: tpl, guideHTML: guideHTML(),
      store: { get: (k, d) => { try { const x = localStorage.getItem('hsk_' + k); return x ? JSON.parse(x) : d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem('hsk_' + k, JSON.stringify(v)); } catch (e) { /* জায়গা নেই */ } } },
      say: s => { const z = (String(s).match(ZH) || []).join(''); if (z) A().speak(z); }
    });
  }
  window.MORE_VIEWS = Object.assign(window.MORE_VIEWS || {}, { mindmap: show });
})();
