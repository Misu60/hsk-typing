# HSK টাইপিং — বাংলায় চাইনিজ শেখো · HSK Typing — Learn Chinese (for Bangla speakers)

[![Live demo](https://img.shields.io/badge/Live%20demo-misu60.github.io%2Fhsk--typing-c92a2a)](https://misu60.github.io/hsk-typing/)
[![Release](https://img.shields.io/github/v/release/Misu60/hsk-typing?label=version)](https://github.com/Misu60/hsk-typing/releases)
[![License: PolyForm Noncommercial](https://img.shields.io/badge/license-PolyForm%20Noncommercial-e8590c)](LICENSE)
![Words](https://img.shields.io/badge/HSK%201–6-4%2C991%20words-e8590c)

**[English](#-english)** · **[বাংলা](#-বাংলা)**

<p align="center">
  <img src="store/screenshots/bn/1.png" width="23%" alt="Home">
  <img src="store/screenshots/bn/2.png" width="23%" alt="Chinese typing">
  <img src="store/screenshots/bn/7.png" width="23%" alt="Pinyin and tone chart">
  <img src="store/screenshots/bn/8.png" width="23%" alt="Grammar">
</p>

---

## 🇬🇧 English

**HSK Typing** is a free, ad-free, source-available web app (noncommercial licence) for learning Mandarin Chinese, made for **Bangla (Bengali) speakers**. It covers **every word of HSK levels 1–6** (HSK 2.0 and the new HSK 3.0). Every word comes with tone-coloured **pinyin**, a **Bangla meaning** and an **English meaning**. You learn by typing, listening and spaced repetition. The interface is in Bangla; the word data is trilingual (Chinese, Bangla, English).

👉 **Try it:** https://misu60.github.io/hsk-typing/. No sign-up needed, and progress is saved in your browser.

### 🗂️ New: words by topic & search everything
- **Words by topic** (`#topics`): about 1,900 HSK 1–6 words sorted by hand into 25 topics — family, jobs, body & health, food, animals, nature, weather, tools, home, clothes, transport, places, countries, school, tech, money, sports & arts, colours, numbers, time, feelings, society, directions, everyday verbs and little grammar words. Search inside a topic, filter by level, play all, hide pinyin or meaning to test yourself, ⓘ for details.
- **Search** (🔍 at the top, or `/`): sections, topics, words (character, pinyin without tones, Bangla or English), grammar points, stories and daily scenes — tap a result to jump straight there.

### 📌 New: sticky notes & full version history
- **Sticky notes**: tap 📌 (bottom right) → new note. Write the important thing, drag it anywhere; notes stay in front on every page. Change colour, minimise, resize; stored only on this device.
- The version label at the bottom fades away 3 seconds after start (no accidental taps).
- **Full version history**: every version is kept in [Releases](../../releases) with what changed, newest always on top; full list in [CHANGELOG.md](CHANGELOG.md).

### 🧠 New: smart coach, camera scan, voice typing, stronger security
- **Smart coach** (`#coach`): lines up today’s work from your own progress — unfinished target from yesterday first (it resumes exactly where you stopped), then today’s target, due reviews and a quick drill of words you keep forgetting. Suggests a better words-per-day from your test results and a reminder time from when you usually study. **Daily reminders** (notification in the Android app; on the web a notification while open plus an “Add to calendar” .ics). A **language helper** answers “water in Chinese?”, “学习 meaning?” by typing or voice. Rule-based and fully on-device — no external AI.
- **Camera scan** (`#scan`): point the camera at Chinese text (or pick a photo); it is read with OCR on your device, split into words with pinyin and Bangla meanings, and the ticked words go to **My words** (HSK words also enter today’s review).
- **Voice typing** (`#voice`): tap the mic and speak Chinese, Bangla or English; text appears and is translated instantly (offline dictionary; optional online full-sentence translation).
- **Security**: strict Content-Security-Policy, frame-busting, storage validation against prototype pollution, OCR isolated in a sandboxed frame, hardened Android build, CodeQL + Dependabot. See [SECURITY.md](SECURITY.md).

### 🟢 New: live “people online now” count
The green chip in the header shows how many people anywhere in the world have the app open right now. Only a random one-time ID and the continent are sent to a public MQTT server; tap the chip to turn it off. See the [privacy policy](privacy.html).

### ✨ New in v1.8: HSK 2.0 ⇄ HSK 3.0, daily targets, a day in Chinese
- **Switch the whole app between HSK 2.0 and the new HSK 3.0** (GF0025-2021) with the chip in the header. Typing, review, quiz, exams and the daily plan all follow the chosen list; progress is shared. HSK 3.0 levels 1–6 (5,365 words) now all have Bangla meanings and the official pinyin; levels 7–9 (5,606 words) have English meanings.
- **HSK 3.0 exams** for levels 1–6 and 7–9, with the same three difficulty steps.
- **Daily target** (`#plan`): pick a level and words per day; each day is ① look & listen → ② type → ③ mini test (with review of earlier days). 70% completes the day; results feed the SRS. A day map, streak and finish date.
- **A day in Chinese** (`#daily`): 17 original everyday conversations from waking up to bedtime (metro, taxi, office, class, canteen, restaurant, supermarket, market bargaining, directions, bank, doctor, parcels, haircut…) plus survival phrases. Play all, shadowing, and role-play where you speak the “我” lines.
- **Refreshed look**: softer cards, gradient accents, and an app-style bottom navigation bar on phones.

### 📲 Install it like an app
Open the website in any browser and tap the **📲 Install app** button (bottom right). Chrome, Edge, Samsung Internet and Opera install in one tap; for iPhone/iPad, Firefox, Mac Safari and in-app browsers (WeChat, Facebook) the app shows step-by-step instructions. Once installed it opens full-screen from the home screen, works offline, and long-pressing the icon gives shortcuts.

### 📝 New: Full HSK 1–6 exams in three difficulty levels
Mock exams follow the real HSK 2.0 structure — listening, reading, and (HSK 3–6) writing; each section out of 100, pass 120/200 or 180/300. Choose **Easy** (40% of the questions, extra time, unlimited replays, pinyin), **Intermediate** (70%, audio twice) or **Hard** (full question count, less than real time, audio once, no pinyin, look-alike options, 20% next-level words). Question types include word and sentence listening, true/false, dialogues, fill-in-the-blank, spot the correct sentence, sentence and passage ordering and character choice. You get a score report, a review of every answer with audio, and a history of attempts. Questions are generated fresh from the app’s word and sentence bank (official papers are copyrighted).

### 🏮 New: History of Chinese characters & a cleaner menu
- **Script history:** tap a dynasty (Xia → Shang → Zhou → Qin → Han → … → PRC) to see that era’s script — oracle bone, bronze, small seal (Li Si’s standard), clerical, regular, simplified — and key events (Cangjie legend, Shuowen Jiezi, movable type, Kangxi Dictionary, pinyin 1958).
- **Pictures to characters:** 26 pictographs shown as the real thing → an animated ancient-style sketch (the app’s own approximation, with a Wiktionary link to real ancient forms) → today’s character, plus 12 compound characters (休 = person + tree).
- **Six principles (六书)** with a sound-family builder (青 → 清 晴 请 情 睛 精).
- **Word stories:** 28 words decoded from their parts (电脑 = electric + brain → computer).
- **Memory tricks** and a place to save your own memory stories.
- **New menu:** five group buttons (Home · Typing · Practice · Learn · Explore); tap one and a drop-down list appears beneath.

### 🔊 Real human pronunciation (new)
- **7,496 HSK words** and **all 1,679 syllables in every tone** are recorded by native speakers, not robot voices — they play even on phones without a Chinese text-to-speech voice. Recordings: [audio-cmn](https://github.com/hugolpz/audio-cmn) (CC BY-SA), cleaned and loudness-boosted for phone speakers.
- Words without a recording are built from syllables with **tone-change rules** (3+3 → 2+3, 一, 不).
- **Tap any Chinese character anywhere** → a pronunciation card: big character, colour-coded pinyin, an **animated tone curve** (Chao’s 5-level pitch), 🐢 slow mode, syllable-by-syllable playback.
- The 🔊 button now toggles mute with a clear “sound on” chime.

### Features
| Mode | What it does |
|---|---|
| Chinese typing | See the character, type the pinyin (tone marks optional, or tone numbers like `ni3hao3`) |
| English typing | See or hear the Bangla meaning, type the English word |
| SRS review | Words come back just before you forget them (SM-2 algorithm) |
| Quiz | Character → meaning, Bangla → character, listening |
| Sentence practice | Dictation, word-order puzzles, fill in the blanks |
| Vocabulary | Search, word families, example sentences, your own mnemonics |
| Pinyin & tones | Full chart of 398 syllables in 4 tones with audio, a Bangla pronunciation guide for the 21 initials and 36 finals, tone-change rules, a tone listening game |
| Grammar | 74 HSK 1–6 grammar points with Bangla explanations and examples |
| Stories & dialogues | One dialogue and one story per level, line-by-line audio, shadowing |
| Learning methods | 18 techniques (SRS, Leitner, memory palace, Feynman, Pomodoro, shadowing…), a Pomodoro timer, a Leitner box |
| **HSK 3.0** | The new 2021 standard: ~11,000 words in levels 1–6 and 7–9. Shows which words were already in HSK 2.0 and which are new, with search and a quick quiz (Bangla meaning where available, otherwise English) |
| **Radicals** | 70+ common radicals (部首) with meanings. Tap one to see every HSK word that contains it |
| **Life in China** | 8 practical dialogues for students in China — university registration, canteen (halal), bank, hospital, taxi/DiDi, SIM card, dorm repairs, subway — with audio, shadowing and tips |
| **Mock test** | Timed 30-question practice in three parts: listening, reading and sentence order, with a pass mark and a review of missed words |
| **Write characters** | Trace characters with a finger or mouse over a guide and get a match score, plus stroke-order rules |

Every correct answer gets a cheerful sound and a smiling panda (“很好！”). Mistakes get gentle encouragement (“加油！”). All sounds are synthesised in code.

### Highlights
- 🌐 **English interface.** Tap **EN** at the top to switch menus, buttons and instructions to English. Word meanings, grammar notes and story translations stay in Bangla — they are the app’s core content.
- 📴 **Offline & installable.** It is a PWA you can install on PC, Android and iPhone. A single-file `hsk-typing-offline.html` opens anywhere.
- 🔒 **No ads, no accounts, no tracking** (only an anonymous, optional live-count signal; camera, mic and online translation only when you tap them) ([privacy policy](privacy.html)).
- 🧩 **No build step.** Plain HTML, CSS and JavaScript.
- 🚀 **Automatic versioning.** Every push to `main` creates a GitHub Release and an Android APK build.

Pronunciation uses your device’s text-to-speech. On Android, install the Google Chinese (中文) voice under *Settings → Text-to-speech*.

### Project structure
```
index.html          page layout
css/style.css       colours, fonts, layout
js/app.js           typing modes, SRS, statistics
js/learn.js         pinyin chart, grammar, stories, methods
js/fx.js            sounds, panda, encouragement & proverbs
js/voice.js         text-to-speech
data/words.js       4,991 words: [level, hanzi, pinyin, tone-numbers, English, Bangla, radical]
data/sentences.js   example sentences
data/grammar.js     grammar points
data/stories.js     stories & dialogues
data/pinyin.js      pinyin chart & pronunciation guide
data/hsk3.js        HSK 3.0 word list (loaded on demand)
data/china-life.js  life-in-China dialogues
js/extra.js         HSK 3.0, radicals, life in China, mock test, handwriting
js/i18n.js          English interface (Bangla → English phrases)
```

### Contributing
Corrections to Bangla meanings, new example sentences, grammar notes, stories and new features are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md). Commit messages starting with `feat:` bump the minor version; other commits bump the patch version.

### Licence & credits
- Code, Bangla meanings, grammar notes and stories: © 2026 Md Mahfuzur Rahman, [PolyForm Noncommercial 1.0.0](LICENSE) — free for noncommercial use; selling it or earning from it (ads, subscriptions, paid apps) needs the owner’s written permission. Versions up to v1.10.5 were released under MIT. See [NOTICE.md](NOTICE.md)
- HSK 2.0 word list, pinyin and English meanings: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT, © Yanis Zafirópulos)
- Example characters in the pinyin chart: [pinyin-data](https://github.com/mozillazg/pinyin-data) (MIT, © mozillazg)
- Method inspiration: learning sentences in chunks (juhuile.com)

---

## 🇧🇩 বাংলা

HSK ১ থেকে ৬ পর্যন্ত **প্রতিটি শব্দ** টাইপ করে শেখার একটি ফ্রি, বিজ্ঞাপনমুক্ত (সোর্স কোড উন্মুক্ত, অবাণিজ্যিক লাইসেন্স) ওয়েবসাইট। প্রতিটি শব্দের সাথে আছে **পিনইন** (টোন অনুযায়ী রঙ করা), **বাংলা অর্থ** ও **ইংরেজি অর্থ**।

👉 **সরাসরি খোলো:** https://misu60.github.io/hsk-typing/

### 🗂️ নতুন: বিষয়ভিত্তিক শব্দ আর সব কিছু খোঁজা
- **বিষয়ভিত্তিক শব্দ** (`#topics`): HSK ১–৬-এর প্রায় ১,৯০০ শব্দ হাতে বাছাই করে ২৫টা বিষয়ে — পরিবার, পেশা, শরীর ও স্বাস্থ্য, খাবার, পশুপাখি, প্রকৃতি, আবহাওয়া, যন্ত্রপাতি, ঘরবাড়ি, পোশাক, যানবাহন, জায়গা, দেশ ও ভাষা, পড়াশোনা, প্রযুক্তি, টাকা-কেনাকাটা, খেলা ও শিল্প, রং, সংখ্যা, সময়, অনুভূতি, সমাজ, দিক, রোজকার ক্রিয়া আর ছোট দরকারি শব্দ। বিষয়ের ভেতরে খোঁজা, লেভেল বাছাই, সব শোনো, পিনইন বা অর্থ লুকিয়ে নিজেকে যাচাই, ⓘ চাপলে বিস্তারিত।
- **খোঁজা** (ওপরে 🔍, বা `/`): অ্যাপের অংশ, বিষয়, শব্দ (অক্ষর, টোন ছাড়া পিনইন, বাংলা বা ইংরেজি), গ্রামার পয়েন্ট, গল্প আর সারাদিনের কথার দৃশ্য — চাপলে সরাসরি সেখানে।

### 📌 নতুন: স্টিকি নোট ও সব ভার্সনের ইতিহাস
- **স্টিকি নোট**: ডানদিকের নিচের 📌 বোতাম → নতুন নোট। দেওয়ালে কাগজ আটকানোর মতো জরুরি কথা লিখে টেনে যেকোনো জায়গায় রাখো; নোট সবসময় সামনে থাকে, সব পাতায় দেখা যায়। রং বদলানো, গুটিয়ে রাখা, কোণ টেনে বড়-ছোট করা যায়; শুধু এই ডিভাইসে জমা থাকে।
- নিচের ভার্সন-লেখা চালুর ৩ সেকেন্ড পরে নিজে থেকে মিলিয়ে যায় (ভুল করে চাপ লাগে না)।
- **সব ভার্সনের ইতিহাস**: প্রতিটা ভার্সন [Releases](../../releases)-এ কী বদলেছে সেই নোটসহ সংরক্ষিত, সবচেয়ে নতুনটা সবসময় ওপরে; পুরো তালিকা [CHANGELOG.md](CHANGELOG.md)-এ।

### 🧠 নতুন: স্মার্ট কোচ, ক্যামেরা স্ক্যান, ভয়েস টাইপিং, আরও শক্ত নিরাপত্তা
- **স্মার্ট কোচ** (`#coach`): তোমার নিজের অগ্রগতি দেখে আজকের কাজ সাজায় — আগে গতকালের অসম্পূর্ণ লক্ষ্য (ঠিক যেখানে থেমেছিলে সেখান থেকে), তারপর আজকের লক্ষ্য, বাকি রিভিউ আর বারবার ভুল হওয়া শব্দের ঝটপট অনুশীলন। পরীক্ষার ফল দেখে দিনে কটা শব্দ নেওয়া উচিত আর কখন পড়ো দেখে রিমাইন্ডারের সময়ও বলে দেয়। **রোজকার রিমাইন্ডার** (অ্যান্ড্রয়েড অ্যাপে নোটিফিকেশন; ওয়েবে অ্যাপ খোলা থাকলে নোটিফিকেশন আর “ক্যালেন্ডারে যোগ করো”)। **ভাষা-সহায়ক**: “পানি চীনা ভাষায় কী?”, “学习 মানে কী?” — লিখে বা বলে। সব হিসাব ফোনের ভেতরে, নিয়ম-ভিত্তিক; বাইরের কোনো AI নয়।
- **ক্যামেরা স্ক্যান** (`#scan`): চীনা লেখার দিকে ক্যামেরা ধরো (বা ছবি বাছো) — ফোনের ভেতরেই লেখা পড়ে (OCR), শব্দে ভাগ করে পিনইন আর বাংলা অর্থ দেখায়; টিক দেওয়া শব্দ **আমার শব্দ**-এ জমা হয় (HSK শব্দ হলে আজকের রিভিউতেও ওঠে)।
- **ভয়েস টাইপিং** (`#voice`): মাইকে চাপ দিয়ে চীনা, বাংলা বা ইংরেজিতে বলো — লেখা ওঠে আর সাথে সাথে অনুবাদ (অফলাইন অভিধান; চাইলে অনলাইনে পুরো বাক্য)।
- **নিরাপত্তা**: কঠোর Content-Security-Policy, ফ্রেমে ভরা ঠেকানো, জমা ডেটা যাচাই (prototype pollution ঠেকানো), OCR আলাদা sandbox ফ্রেমে, শক্ত অ্যান্ড্রয়েড বিল্ড, CodeQL ও Dependabot। বিস্তারিত [SECURITY.md](SECURITY.md)।

### 🟢 নতুন: এখন কতজন লাইভ
ওপরের সবুজ চিপে দেখায় পৃথিবীর যেকোনো জায়গা থেকে এই মুহূর্তে কতজন অ্যাপটা খুলে রেখেছে। শুধু একটা এলোমেলো একবারের আইডি আর মহাদেশের নাম একটা খোলা MQTT সার্ভারে যায়; চিপে চেপে বন্ধও করা যায়। বিস্তারিত [প্রাইভেসি পলিসিতে](privacy.html)।

### ✨ v1.8-এ নতুন: HSK 2.0 ⇄ HSK 3.0, দৈনিক লক্ষ্য, সারাদিনের কথা
- **ওপরের চিপ চেপে পুরো অ্যাপ HSK 2.0 বা নতুন HSK 3.0-তে** (GF0025-2021) — টাইপিং, রিভিউ, কুইজ, পরীক্ষা, দৈনিক প্ল্যান সব সেই তালিকায় চলে; অগ্রগতি একসাথেই থাকে। HSK 3.0-এর লেভেল ১–৬-এর ৫,৩৬৫টি শব্দের সবগুলোতে এখন বাংলা অর্থ আর সরকারি তালিকার পিনইন; ৭–৯-এর ৫,৬০৬টিতে ইংরেজি অর্থ।
- **HSK 3.0 পরীক্ষা** — লেভেল ১–৬ আর ৭–৯, একই তিন ধাপে।
- **দৈনিক লক্ষ্য** (`#plan`): লেভেল আর দিনে কটা শব্দ বাছো; প্রতিদিন ① দেখো-শোনো → ② টাইপ → ③ ছোট পরীক্ষা (আগের দিনের রিভিশনসহ)। ৭০% পেলে দিন শেষ, ফল SRS-এ যায়। দিনের ছক, টানা দিন আর শেষ হওয়ার তারিখ।
- **সারাদিনের কথা** (`#daily`): ঘুম থেকে ওঠা থেকে ঘুমানো পর্যন্ত ১৭টা নিজস্ব কথোপকথন (মেট্রো, ট্যাক্সি, অফিস, ক্লাস, ক্যান্টিন, রেস্তোরাঁ, সুপারমার্কেট, বাজারে দরদাম, পথ জিজ্ঞেস, ব্যাংক, ডাক্তার, পার্সেল, চুল কাটা…) আর জরুরি ছোট বাক্য। সব শোনো, শ্যাডোয়িং, আর রোল-প্লে — “我”-এর লাইন তুমি বলো।
- **নতুন রূপ**: নরম কার্ড, রঙিন আভা, আর ফোনে অ্যাপের মতো নিচের নেভিগেশন বার।

### 📲 অ্যাপের মতো ইনস্টল করো
যেকোনো ব্রাউজারে ওয়েবসাইট খুলে নিচে ডানে **📲 অ্যাপ হিসেবে ইনস্টল** বোতামে চাপো। Chrome, Edge, Samsung Internet, Opera-তে এক চাপে ইনস্টল হয়; iPhone/iPad, Firefox, Mac Safari আর WeChat-Facebook-এর ভেতরের ব্রাউজারে ধাপে ধাপে নির্দেশনা দেখায়। ইনস্টলের পর হোম স্ক্রিন থেকে পুরো পর্দায় খোলে, নেট ছাড়াও চলে, আর আইকনে চেপে ধরলে শর্টকাট আসে।

### 📝 নতুন: HSK ১–৬ পূর্ণ পরীক্ষা, তিন ধাপে
আসল HSK ২.০-এর গঠনে — শোনা, পড়া আর (HSK ৩–৬-এ) লেখা; প্রতিটা অংশ ১০০, পাস ১২০/২০০ বা ১৮০/৩০০। **সাধারণ** (৪০% প্রশ্ন, বেশি সময়, অডিও যতবার খুশি, পিনইন), **মোটামুটি কঠিন** (৭০%, অডিও দুবার) আর **একেবারে হার্ড** (পুরো প্রশ্নসংখ্যা, আসলের চেয়ে কম সময়, অডিও একবার, পিনইন নেই, কাছাকাছি দেখতে বিকল্প, ২০% পরের লেভেলের শব্দ)। শেষে নম্বরপত্র, প্রতিটা উত্তরের ব্যাখ্যা ও অডিও, আর আগের ফলাফলের তালিকা। প্রশ্ন প্রতিবার অ্যাপের শব্দ ও বাক্য-ভান্ডার থেকে নতুন করে তৈরি হয় (আসল প্রশ্নপত্র কপিরাইটযুক্ত)।

### 🏮 নতুন: অক্ষরের ইতিহাস আর সাজানো মেনু
- **লিপির ইতিহাস:** একটা রাজবংশে চাপো (শিয়া → শাং → চৌ → ছিন → হান → … → গণচীন) — সেই যুগের লিপি (ওরাকল হাড়, ব্রোঞ্জ, লি সি-র ছোট সিল, কেরানি, নিয়মিত, সরলীকৃত) আর বড় ঘটনা (ছাংজিয়ের কিংবদন্তি, শুওয়েন জিয়েজি, চলমান টাইপ, খাংশি অভিধান, ১৯৫৮-র পিনইন)।
- **ছবি থেকে অক্ষর:** ২৬টা অক্ষর — আসল জিনিস → প্রাচীন রূপের অ্যানিমেটেড আনুমানিক রেখাচিত্র (আসল নমুনার জন্য উইকশনারির লিংক) → আজকের অক্ষর। সাথে ১২টা যুক্ত অক্ষর (休 = মানুষ + গাছ)।
- **গঠনের ৬ নিয়ম (六书)** আর শব্দ-পরিবার বানানোর খেলা (青 → 清 晴 请 情 睛 精)।
- **শব্দের গল্প:** ২৮টা শব্দ টুকরো ধরে (电脑 = বিদ্যুৎ + মস্তিষ্ক → কম্পিউটার)।
- **মনে রাখার কৌশল** আর নিজের গল্প লিখে রাখার জায়গা।
- **নতুন মেনু:** ওপরে ৫টা দলের বোতাম (হোম · টাইপিং · অনুশীলন · শেখো · জানো) — চাপলে নিচে ড্রপ-ডাউন তালিকা আসে।

### 🔊 মানুষের কণ্ঠে আসল উচ্চারণ (নতুন)
- **৭,৪৯৬টি HSK শব্দ** আর **চার টোনসহ সব ১,৬৭৯টি সিলেবল** চীনা ভাষাভাষী মানুষের কণ্ঠে রেকর্ড করা — যন্ত্রের কণ্ঠ নয়। ফোনে চীনা ভয়েস না থাকলেও বাজে। উৎস: [audio-cmn](https://github.com/hugolpz/audio-cmn) (CC BY-SA), ফোনের স্পিকারের জন্য জোরালো ও পরিষ্কার করা।
- রেকর্ডিং নেই এমন শব্দ সিলেবল জুড়ে বলা হয়, **টোন-বদলের নিয়ম** মেনে (৩+৩ → ২+৩, 一, 不)।
- **যেকোনো চীনা অক্ষরে ট্যাপ করো** → উচ্চারণ কার্ড: বড় অক্ষর, রঙিন পিনইন, **টোনের রেখার অ্যানিমেশন**, 🐢 ধীরে শোনা, আলাদা করে শোনা।
- 🔊 বোতামে চাপলে সাউন্ড চালু/বন্ধ হয়, চালু হলে “টিং-টিং” শব্দ আর 你好।

### কী কী আছে

| মোড | কী করে |
|---|---|
| চাইনিজ টাইপিং | অক্ষর দেখে পিনইন টাইপ করো (টোন চিহ্ন লাগে না; চাইলে `ni3hao3` ধাঁচে টোন নম্বরসহ) |
| ইংলিশ টাইপিং | বাংলা অর্থ দেখে বা শুনে ইংরেজি শব্দ লেখো |
| SRS রিভিউ | ভুলে যাওয়ার ঠিক আগে শব্দ ফিরে আসে (SM-2 অ্যালগরিদম) |
| কুইজ | অক্ষর → অর্থ, বাংলা → অক্ষর, শুনে চেনা |
| বাক্য অনুশীলন | শ্রুতিলিখন, খণ্ড সাজানো, শূন্যস্থান পূরণ (চাইনিজ ও ইংরেজি) |
| শব্দভাণ্ডার | খোঁজা, শব্দ-পরিবার, উদাহরণ বাক্য, নিজের মনে রাখার কৌশল লেখা |
| পিনইন ও টোন | ৩৯৮টি সিলেবলের পূর্ণ চার্ট (চার টোনে শোনা যায়), ২১ ইনিশিয়াল ও ৩৬ ফাইনালের বাংলা উচ্চারণ নির্দেশিকা, টোনের রেখাচিত্র, টোন পরিবর্তনের নিয়ম, টোন শোনার খেলা |
| গ্রামার | HSK ১–৬-এর ৭৪টি পয়েন্ট: গঠন, বাংলা ব্যাখ্যা, উচ্চারণসহ উদাহরণ, খণ্ড সাজানোর অনুশীলন, ফাইনম্যান নোট |
| গল্প ও কথোপকথন | প্রতি লেভেলে একটি কথোপকথন ও একটি গল্প; লাইন ধরে শোনা, শ্যাডোয়িং, পিনইন/বাংলা লুকানো |
| **HSK ৩.০** | ২০২১-এর নতুন মান: লেভেল ১–৬ ও ৭–৯ মিলিয়ে প্রায় ১১ হাজার শব্দ। কোনগুলো পুরোনো HSK ২.০-তে ছিল আর কোনগুলো নতুন, তা দেখায়; খোঁজা ও ঝটপট কুইজ আছে |
| **রেডিকেল** | ৭০+ প্রধান রেডিকেল (部首) আর তার অর্থ; একটায় চাপলে সেই অংশওয়ালা সব শব্দ দেখায় |
| **চীনে জীবন** | চীনে পড়তে যাওয়া শিক্ষার্থীদের ৮টা দরকারি কথোপকথন — ভর্তি, ক্যান্টিন (হালাল), ব্যাংক, হাসপাতাল, ট্যাক্সি, সিম, হোস্টেল, মেট্রো |
| **মডেল টেস্ট** | সময় ধরে ৩০ প্রশ্ন: শোনা, পড়া, বাক্য সাজানো; শেষে ভুল শব্দের তালিকা |
| **লিখে শেখো** | ছায়ার ওপর আঙুলে অক্ষর লেখো, মিলের শতাংশ দেখো; স্ট্রোকের নিয়ম |
| শেখার কৌশল | বিশ্বের ১৮টি পদ্ধতি (SRS, লাইটনার, স্মৃতির প্রাসাদ, ফাইনম্যান, পোমোডোরো, শ্যাডোয়িং…), পোমোডোরো টাইমার, লাইটনার বাক্স |

**সাউন্ড ও অভিব্যক্তি:** সঠিক উত্তরে উজ্জ্বল ঝনঝন সাউন্ড, হাসিমুখ পান্ডা আর “很好！ খুব ভালো!”। টানা ৫/১০/২০টা সঠিক হলে বিজয়-সুর আর কনফেটি। ভুল হলে নরম সাউন্ড আর উৎসাহ — “加油！ হাল ছেড়ো না!”। পাঠ শেষে একটি চীনা প্রবাদ। সব সাউন্ড কোডে তৈরি (Web Audio), আলাদা অডিও ফাইল লাগে না।

### চালানোর নিয়ম

কোনো ইনস্টল লাগে না। ফোল্ডারটা ডাউনলোড করে `index.html` ব্রাউজারে খুললেই চলবে (ইন্টারনেট ছাড়াও; শুধু ফন্ট অনলাইনে লোড হয়)।

উচ্চারণ শোনার জন্য ব্রাউজারে চীনা ভয়েস থাকা দরকার (Chrome/Edge-এ সাধারণত থাকে)। অগ্রগতি ব্রাউজারের localStorage-এ সেভ থাকে।

### GitHub-এ আপলোড ও ফ্রি ওয়েবসাইট (GitHub Pages)

1. GitHub-এ নতুন রিপোজিটরি বানাও, যেমন `hsk-typing` (Public রাখো)।
2. **Add file → Upload files** চেপে এই ফোল্ডারের সব ফাইল ও ফোল্ডার (`index.html`, `css/`, `js/`, `data/` ইত্যাদি) টেনে ছেড়ে দাও → **Commit changes**।
3. **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**।
4. এক-দুই মিনিট পর সাইট চালু হবে: `https://<তোমার-username>.github.io/hsk-typing/`

অথবা কমান্ড লাইন দিয়ে:
```bash
git init && git add . && git commit -m "HSK typing trainer"
git branch -M main
git remote add origin https://github.com/<username>/hsk-typing.git
git push -u origin main
```

### ফাইল কাঠামো ও কোথায় কী এডিট করবে

```
index.html            পেজের কাঠামো ও লেখা
css/style.css         রং, ফন্ট, লেআউট (উপরের :root অংশে রং বদলাও)
js/app.js             সব মোডের লজিক, SRS, পরিসংখ্যান
js/fx.js              সাউন্ড, পান্ডা অভিব্যক্তি, উৎসাহবাণী ও প্রবাদ  ← বার্তা বদলাতে এখানে
data/words.js         ৪৯৯১টি শব্দ, প্রতি লাইনে একটি  ← বাংলা অর্থ ঠিক করতে এখানে
data/sentences.js     উদাহরণ বাক্য  ← নতুন বাক্য যোগ করতে এখানে
data/grammar.js       গ্রামার পয়েন্ট  ← ব্যাখ্যা/উদাহরণ যোগ করতে এখানে
data/stories.js       গল্প ও কথোপকথন  ← নতুন গল্প যোগ করতে এখানে
data/pinyin.js        পিনইন চার্ট ও উচ্চারণ নির্দেশিকা
js/learn.js           পিনইন, গ্রামার, গল্প, কৌশল সেকশনের লজিক
js/voice.js           উচ্চারণ (ব্রাউজারের Text-to-Speech)
```

**বাংলা অর্থ সংশোধন:** `data/words.js`-এ শব্দটা খুঁজে ৬ নম্বর ঘর বদলাও:
```js
[1,"爱","ài","ai4","love; be fond of; like","ভালোবাসা; পছন্দ করা","爫"],
// লেভেল, শব্দ, পিনইন, টোন-নম্বর, English, বাংলা, radical
```

**নতুন বাক্য:** `data/sentences.js`-এ একই ধাঁচে লাইন যোগ করো। চীনা খণ্ড আর পিনইন খণ্ডের সংখ্যা সমান হতে হবে:
```js
[2,["我","喜欢","喝茶"],["wǒ","xǐhuan","hē chá"],["I","like","drinking tea"],"আমি চা খেতে পছন্দ করি।"],
```

**উৎসাহবাণী:** `js/fx.js`-এর উপরে `GOOD`, `BAD`, `STREAK`, `QUOTES` তালিকায় `[চীনা, পিনইন, বাংলা]` আকারে যোগ করো।



### ফোনে বা কম্পিউটারে ইন্টারনেট ছাড়া খোলা

zip খুলে `index.html` চাপলে অনেক ফোন (Android-এর ফাইল ম্যানেজার → Chrome) শুধু ওই একটা ফাইল পড়ে, পাশের `css/` আর `js/` ফোল্ডার নয় — তখন শুধু সাদা-কালো লেখা দেখায়। তাই সরাসরি খোলার জন্য **`hsk-typing-offline.html`** ফাইলটা খোলো — এতে সব ডিজাইন আর খেলা এক ফাইলের ভেতরে ভরা, যেকোনো জায়গা থেকে খুললেই পুরোটা চলে। প্রতিটি GitHub Release-এও এই ফাইলটা থাকে।

কোড বদলানোর পর নিজে বানাতে চাইলে: `python3 build-offline.py`
(এডিট সবসময় আসল ফাইলগুলোতে করো — `index.html`, `css/`, `js/`, `tools/` — অফলাইন ফাইলটা নিজে থেকে তৈরি হয়।)


### অ্যাপ হিসেবে ইনস্টল ও স্টোরে প্রকাশ

- **পিসি, অ্যান্ড্রয়েড, আইফোন** — তিনটাতেই সাইট খুলে “Install / Add to Home Screen” করলে অ্যাপের মতো চলে (manifest, আইকন, অফলাইন সাপোর্ট আছে)।
- **Google Play / App Store**-এ দেওয়ার ধাপ, খরচ আর সেটিং: [PUBLISHING.md](PUBLISHING.md)। স্টোরের নাম-বিবরণ ও স্ক্রিনশট: `store/` ফোল্ডার।
- Capacitor কনফিগ (`capacitor.config.json`, `package.json`) আর `.github/workflows/android.yml` দিয়ে প্রতিটি রিলিজে নিজে থেকে অ্যান্ড্রয়েড APK/AAB তৈরি হয়।
- গোপনীয়তা: [privacy.html](privacy.html) · আচরণবিধি: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

### ভার্সন ও অটো-আপডেট

- বর্তমান ভার্সন থাকে `version.json`-এ, সব পরিবর্তনের তালিকা `CHANGELOG.md`-এ। অ্যাপের নিচে বাঁ কোণে ভার্সন দেখা যায় (চাপলে “কী নতুন”)।
- `main` ব্রাঞ্চে নতুন কিছু গেলেই GitHub Actions (`.github/workflows/release.yml`) নিজে থেকে:
  1. ভার্সন বাড়ায় — কমিট মেসেজ `feat:` বা `নতুন:` দিয়ে শুরু হলে **মাইনর** (1.3.0 → 1.4.0), `BREAKING` থাকলে **মেজর** (→ 2.0.0), বাকি সব **প্যাচ** (→ 1.3.1)।
  2. `CHANGELOG.md` আর `index.html`-এর ভার্সন আপডেট করে।
  3. `vX.Y.Z` ট্যাগ আর zip সহ GitHub Release বানায়।
- যাঁদের ফোন/কম্পিউটারে অ্যাপ খোলা আছে, তাঁরা “🎉 নতুন ভার্সন এসেছে” বার্তা পাবেন, এক চাপে আপডেট। একবার খুললে ইন্টারনেট ছাড়াও (অফলাইন) চলে।
- কমিট মেসেজে `[skip release]` লিখলে সেই কমিটে নতুন ভার্সন হবে না।

উদাহরণ:
```
git commit -m "feat: স্ট্যাক ও কিউ খেলা যোগ"     # 1.3.0 → 1.4.0
git commit -m "fix: ঘড়ির কাঁটা ঠিক করা"         # 1.4.0 → 1.4.1
```

### অবদান রাখো

ভুল অর্থ, নতুন বাক্য, নতুন ফিচার — সব স্বাগত। Fork → পরিবর্তন → Pull Request। বিস্তারিত: [CONTRIBUTING.md](CONTRIBUTING.md)।

### লাইসেন্স ও কৃতজ্ঞতা

- কোড, বাংলা অর্থ, উদাহরণ বাক্য, ব্যাকরণ ও গল্প: © ২০২৬ মো. মাহফুজুর রহমান, [PolyForm Noncommercial 1.0.0](LICENSE) — নিজে ব্যবহার, পড়ানো, অবাণিজ্যিক পরিবর্তন ও ভাগ করা যাবে; **বিক্রি বা আয় করা (বিজ্ঞাপন, সাবস্ক্রিপশন, পেইড অ্যাপ) মালিকের লিখিত অনুমতি ছাড়া নিষেধ।** v1.10.5 পর্যন্ত ভার্সন MIT-এ প্রকাশিত হয়েছিল। বিস্তারিত: [NOTICE.md](NOTICE.md)।
- HSK 2.0 শব্দতালিকা, পিনইন ও ইংরেজি অর্থ: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT, © Yanis Zafirópulos) — লাইসেন্স: `data/LICENSE-complete-hsk-vocabulary.txt`।
- পিনইন চার্টের উদাহরণ-অক্ষর: [pinyin-data](https://github.com/mozillazg/pinyin-data) (MIT, © mozillazg) — লাইসেন্স: `data/LICENSE-pinyin-data.txt`।
- বাংলা অর্থ, গ্রামার ব্যাখ্যা ও গল্পগুলো হাতে লেখা; কিছু জায়গায় অসম্পূর্ণ বা ভুল থাকতে পারে, সংশোধন পাঠাও।
- পদ্ধতির অনুপ্রেরণা: বাক্যকে খণ্ডে ভেঙে শেখার ধারণা (juhuile.com)।
