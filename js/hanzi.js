/*
 * hanzi.js — অক্ষরের ইতিহাস (汉字的历史)
 *  ১) চীনের রাজবংশ আর লিপির বিবর্তন — সময়রেখা
 *  ২) ছবি থেকে অক্ষর — ২৬টা অক্ষর: আসল জিনিস → প্রাচীন রূপ (খেলাঘরের আঁকা, আনুমানিক) → আজকের অক্ষর
 *  ৩) অক্ষর গঠনের ছয় নিয়ম (六书) — শব্দ-পরিবার বানানোর খেলা
 *  ৪) শব্দের গল্প — 电脑 = বিদ্যুৎ + মস্তিষ্ক → কম্পিউটার
 *  ৫) মনে রাখার কৌশল — নিজের গল্প লিখে রাখা যায়
 * সব লেখা এই প্রকল্পের নিজের। প্রাচীন রূপের ছবিগুলো হাতে আঁকা আনুমানিক রূপ; আসল নমুনা দেখতে উইকশনারির লিংক দেওয়া আছে।
 */
(function () {
  const L = (bn, en) => (window.HSK_LANG === 'en' ? en : bn);
  const N = n => (window.HSK_LANG === 'en' ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  const say = t => { try { window.VOICE && VOICE.speak(t, 'zh-CN', .8); } catch (e) {} };
  const fx = n => { try { window.FX && FX.play(n); } catch (e) {} };

  // ---------- ১) রাজবংশ ও লিপি ----------
  const DYN = [
    { zh: '夏', bn: 'শিয়া', en: 'Xia', y: L('আনু. খ্রিস্টপূর্ব ২০৭০–১৬০০', 'c. 2070–1600 BCE'), col: '#868e96', script: L('লেখার নিশ্চিত প্রমাণ পাওয়া যায়নি', 'No confirmed writing found'),
      t: L('প্রাচীন বইয়ে চীনের প্রথম রাজবংশ বলা হয়, কিন্তু এর অস্তিত্ব নিয়ে প্রত্নতাত্ত্বিকদের মধ্যে বিতর্ক আছে। কিংবদন্তি বলে, আরও আগে হলুদ সম্রাটের (黄帝) সভাসদ <b>ছাংজিয়ে (仓颉)</b> পাখি আর পশুর পায়ের ছাপ দেখে অক্ষর আবিষ্কার করেন — তাঁর নাকি চারটা চোখ ছিল! এটা গল্প; আসলে অক্ষর ধীরে ধীরে অনেক মানুষের হাতে গড়ে উঠেছে।', 'Old texts call it China’s first dynasty, but archaeologists debate whether it existed. Legend says <b>Cangjie (仓颉)</b>, historian to the Yellow Emperor, invented characters after studying birds’ and animals’ footprints — and had four eyes! In reality characters developed gradually through many hands.') },
    { zh: '商', bn: 'শাং', en: 'Shang', y: L('আনু. খ্রিস্টপূর্ব ১৬০০–১০৪৬', 'c. 1600–1046 BCE'), col: '#a0522d', script: '甲骨文 ' + L('ওরাকল হাড়ের লিপি', 'oracle bone script'),
      t: L('জানা সবচেয়ে পুরোনো চীনা লেখা। রাজারা গরুর কাঁধের হাড় আর কচ্ছপের খোলে প্রশ্ন খোদাই করে আগুনে গরম করতেন, ফাটল দেখে ভবিষ্যৎ বলতেন। এই লেখাগুলো আনুমানিক খ্রিস্টপূর্ব ১২৫০–১০৫০ সালের। ১৮৯৯ সালে পণ্ডিত ওয়াং ইরোং ম্যালেরিয়ার ওষুধ হিসেবে কেনা “ড্রাগনের হাড়”-এ লেখা দেখে এগুলো চিনতে পারেন! প্রায় ৫,০০০ আলাদা অক্ষর পাওয়া গেছে, যার একটা অংশই এখনো পড়া গেছে।', 'The oldest known Chinese writing. Kings carved questions on ox shoulder-blades and turtle shells, heated them and read the cracks. The inscriptions date from about 1250–1050 BCE. In 1899 the scholar Wang Yirong recognised writing on “dragon bones” bought as malaria medicine! About 5,000 distinct characters are known; only part are deciphered.') },
    { zh: '周', bn: 'চৌ', en: 'Zhou', y: L('খ্রিস্টপূর্ব ১০৪৬–২৫৬', '1046–256 BCE'), col: '#b8860b', script: '金文 ' + L('ব্রোঞ্জের লিপি', 'bronze script'),
      t: L('ব্রোঞ্জের পাত্রে ছাঁচে ঢালা লেখা — অক্ষর একটু গোলগাল আর মোটা। কনফুসিয়াস (খ্রিস্টপূর্ব ৫৫১–৪৭৯) এই যুগের। শেষ দিকে “যুদ্ধরত রাজ্যের যুগে” প্রতিটা রাজ্য একই অক্ষর একটু আলাদাভাবে লিখত — এক রাজ্যের মানুষ আরেক রাজ্যের লেখা পড়তে অসুবিধায় পড়ত।', 'Writing cast into bronze vessels — rounder, thicker characters. Confucius (551–479 BCE) lived in this era. Later, in the Warring States period, each state wrote characters differently, which made reading across states hard.') },
    { zh: '秦', bn: 'ছিন', en: 'Qin', y: L('খ্রিস্টপূর্ব ২২১–২০৬', '221–206 BCE'), col: '#2b2b2b', script: '小篆 ' + L('ছোট সিল লিপি', 'small seal script'),
      t: L('প্রথম সম্রাট ছিন শি হুয়াং চীন একত্র করলেন। তাঁর মন্ত্রী <b>লি সি (李斯)</b> সব রাজ্যের ভিন্ন ভিন্ন রূপ বাদ দিয়ে একটা মানক লিপি চালু করেন — ছোট সিল লিপি। একই সময়ে ওজন, মাপ আর মুদ্রাও এক করা হয়। “চীন” (China) নামটা অনেকের মতে এই 秦 (Qin) থেকে।', 'The First Emperor, Qin Shi Huang, unified China. His minister <b>Li Si (李斯)</b> removed the regional variants and imposed one standard — small seal script. Weights, measures and coins were standardised too. Many think the name “China” comes from Qin.') },
    { zh: '汉', bn: 'হান', en: 'Han', y: L('খ্রিস্টপূর্ব ২০৬ – ২২০ খ্রিস্টাব্দ', '206 BCE – 220 CE'), col: '#c8281e', script: '隶书 ' + L('কেরানির লিপি', 'clerical script'),
      t: L('সরকারি কেরানিদের দ্রুত লিখতে হতো, তাই বাঁকা রেখা সোজা আর চ্যাপ্টা হলো — কেরানির লিপি। এখান থেকেই অক্ষর দেখতে আজকের মতো হতে শুরু করে। প্রায় ১০০ সালে শু শেন (许慎) “শুওয়েন জিয়েজি” (说文解字) অভিধান লেখেন — অক্ষর কীভাবে গঠিত তা ব্যাখ্যা করা প্রথম বড় বই। ১০৫ সালে ছাই লুন কাগজ তৈরির পদ্ধতি উন্নত করেন। চীনা অক্ষরকে আজও বলা হয় 汉字 (হানজি = হান-লিপি)।', 'Clerks had to write fast, so curves became straight, flat strokes — clerical script. Characters began to look modern. Around 100 CE Xu Shen (许慎) compiled the Shuowen Jiezi (说文解字), the first great dictionary explaining how characters are built. In 105 CE Cai Lun improved paper-making. Characters are still called 汉字, “Han characters”.') },
    { zh: '魏晋', bn: 'ওয়েই-জিন', en: 'Wei–Jin', y: L('২২০–৫৮৯ খ্রিস্টাব্দ', '220–589 CE'), col: '#5f3dc4', script: '楷书 ' + L('নিয়মিত লিপি', 'regular script'),
      t: L('নিয়মিত লিপি (কাইশু) পরিণত হয় — আজ ছাপা বইয়ে আর স্কুলে যে অক্ষর শেখো, সেটা এরই উত্তরসূরি। ক্যালিগ্রাফার ওয়াং শিচি (王羲之, ৩০৩–৩৬১) “ক্যালিগ্রাফির সাধক” নামে বিখ্যাত।', 'Regular script (kaishu) matured — the ancestor of the characters in today’s books and classrooms. Calligrapher Wang Xizhi (王羲之, 303–361) became known as the “Sage of Calligraphy”.') },
    { zh: '唐', bn: 'থাং', en: 'Tang', y: L('৬১৮–৯০৭', '618–907'), col: '#e67700', script: '楷书 ' + L('নিয়মিত লিপির স্বর্ণযুগ', 'golden age of regular script'),
      t: L('কবিতা আর ক্যালিগ্রাফির সোনালি যুগ। কাঠের ব্লকে ছাপা শুরু হয় — ৮৬৮ সালের “ডায়মন্ড সূত্র” সাল লেখা সবচেয়ে পুরোনো ছাপা বইগুলোর একটা। চীনা অক্ষর জাপান, কোরিয়া, ভিয়েতনামেও ছড়িয়ে পড়ে।', 'A golden age of poetry and calligraphy. Woodblock printing spread — the Diamond Sutra of 868 is among the oldest dated printed books. Characters spread to Japan, Korea and Vietnam.') },
    { zh: '宋', bn: 'সোং', en: 'Song', y: L('৯৬০–১২৭৯', '960–1279'), col: '#0b7285', script: L('ছাপার অক্ষর (宋体)', 'print style (宋体)'),
      t: L('১০৪০-এর দশকে বি শেং (毕昇) মাটির টুকরোয় আলাদা আলাদা অক্ষর বানিয়ে সাজিয়ে ছাপার (চলমান টাইপ) পদ্ধতি বের করেন — শেন কুয়ো তাঁর বইয়ে এর বর্ণনা দিয়েছেন। ছাপার সুবিধার জন্য যে সোজা-সোজা অক্ষরশৈলী তৈরি হয়, তার নাম আজও 宋体 (সোং-শৈলী) — কম্পিউটারের অনেক চীনা ফন্ট এর থেকে এসেছে।', 'In the 1040s Bi Sheng (毕昇) invented movable type from clay pieces, as recorded by Shen Kuo. The straight print style that grew from printing is still called 宋体 (Song style) — many computer fonts descend from it.') },
    { zh: '元明清', bn: 'ইউয়েন-মিং-ছিং', en: 'Yuan–Ming–Qing', y: L('১২৭১–১৯১২', '1271–1912'), col: '#2f9e44', script: L('নিয়মিত লিপি, বড় অভিধান', 'regular script, great dictionaries'),
      t: L('মিং যুগে ইয়োংলে বিশ্বকোষ (১৪০৮) তৈরি হয়। ছিং যুগে ১৭১৬ সালে “খাংশি অভিধান” (康熙字典) — প্রায় ৪৭,০০০ অক্ষর! তবে দৈনন্দিন লেখায় কয়েক হাজার অক্ষরই যথেষ্ট।', 'The Ming produced the Yongle Encyclopedia (1408). In 1716 the Qing published the Kangxi Dictionary (康熙字典) with about 47,000 characters — though daily writing uses only a few thousand.') },
    { zh: '民国', bn: 'প্রজাতন্ত্র', en: 'Republic', y: L('১৯১২–১৯৪৯', '1912–1949'), col: '#1c7ed6', script: L('ঐতিহ্যবাহী অক্ষর + চুইন', 'traditional characters + Zhuyin'),
      t: L('সম্রাটের শাসন শেষ। উচ্চারণ লেখার জন্য “চুইন” (ㄅㄆㄇㄈ) চিহ্ন চালু হয় — তাইওয়ানে আজও শিশুরা এটা দিয়ে শেখে। ১৯১৯ সালের “৪ঠা মে আন্দোলন”-এর পর পুরোনো সাহিত্যের ভাষার বদলে মুখের ভাষায় (白话) লেখা চালু হয়।', 'Imperial rule ended. Zhuyin symbols (ㄅㄆㄇㄈ) were introduced to write sounds — Taiwanese children still learn with them. After the May Fourth Movement of 1919, people began writing in everyday spoken language (白话).') },
    { zh: '新中国', bn: 'গণপ্রজাতন্ত্রী চীন', en: 'PRC', y: L('১৯৪৯ – আজ', '1949 – today'), col: '#e03131', script: '简体字 ' + L('সরলীকৃত অক্ষর + পিনইন', 'simplified characters + pinyin'),
      t: L('বেশি মানুষকে সাক্ষর করতে ১৯৫৬ সাল থেকে অনেক অক্ষর সরল করা হয় (馬 → 马, 龍 → 龙)। ১৯৫৮ সালে <b>হানইউ পিনইন</b> চালু হয় — যে পিনইন দিয়ে তুমি এই অ্যাপে টাইপ করো! মূল চীন, সিঙ্গাপুর সরলীকৃত লেখে; তাইওয়ান, হংকং, ম্যাকাও ঐতিহ্যবাহী অক্ষর রাখে। প্রায় ৩,৫০০টা প্রচলিত অক্ষর জানলে আজকের লেখার ৯৯%-এর বেশি পড়া যায়।', 'From 1956 many characters were simplified to boost literacy (馬 → 马, 龍 → 龙). In 1958 <b>Hanyu Pinyin</b> was introduced — the pinyin you type in this app! Mainland China and Singapore use simplified; Taiwan, Hong Kong and Macau keep traditional. About 3,500 common characters cover over 99% of modern text.') }
  ];

  // ---------- ২) ছবি থেকে অক্ষর ----------
  // d: ১০০×১০০ বাক্সে প্রাচীন (ওরাকল/ব্রোঞ্জ ধাঁচের) রূপের আনুমানিক রেখাচিত্র — হাতে আঁকা, হুবহু নয়
  const PIC = [
    ['人', '🧍', 'মানুষ', 'person', 'M48 12 L42 52 L26 90 M42 42 L66 62', 'পাশ থেকে দেখা একজন মানুষ — মাথা নিচু, হাত সামনে।', 'A person seen from the side, arm reaching forward.', ['人口', '大人', '中国人']],
    ['日', '☀️', 'সূর্য, দিন', 'sun, day', 'M50 14 A36 36 0 1 1 49.9 14 Z M40 50 H60', 'গোল সূর্য, মাঝে একটা দাগ। পরে গোল আকৃতি চৌকো হয়ে গেছে (তুলি দিয়ে চৌকো লেখা সহজ)।', 'A round sun with a mark inside; the circle became square because squares are easier with a brush.', ['日本', '生日', '今日']],
    ['月', '🌙', 'চাঁদ, মাস', 'moon, month', 'M62 10 C18 26 18 76 62 92 C42 72 40 32 62 10 Z M40 44 L52 50', 'বাঁকা চাঁদ। চাঁদ ঘুরে আসতে এক মাস লাগে, তাই 月 মানে মাসও।', 'A crescent moon. It takes a month to cycle, so 月 also means month.', ['一月', '月亮', '明月']],
    ['山', '⛰️', 'পাহাড়', 'mountain', 'M6 86 H94 M10 86 L22 52 L34 86 M38 86 L50 16 L62 86 M66 86 L78 52 L90 86', 'তিনটা চূড়া — মাঝেরটা সবচেয়ে উঁচু।', 'Three peaks, the middle one tallest.', ['山水', '火山', '爬山']],
    ['水', '💧', 'পানি', 'water', 'M50 8 C38 30 62 52 50 92 M28 24 L38 34 M26 50 L36 58 M72 26 L62 36 M74 54 L64 62', 'মাঝে বয়ে চলা নদী, দুই পাশে পানির ফোঁটা।', 'A flowing stream with drops on both sides.', ['喝水', '水果', '口水']],
    ['火', '🔥', 'আগুন', 'fire', 'M50 12 C40 38 62 50 50 86 M24 42 C30 58 36 70 46 86 M76 42 C70 58 64 70 54 86 M18 88 H82', 'জ্বলন্ত শিখা — মাঝের শিখা বড়, দুই পাশে ছোট।', 'Flames: a tall middle flame with two side flames.', ['火车', '火山', '大火']],
    ['木', '🌳', 'গাছ, কাঠ', 'tree, wood', 'M50 8 V92 M20 28 L50 50 L80 28 M24 86 L50 64 L76 86', 'ওপরে ডালপালা, নিচে শিকড়, মাঝে কাণ্ড।', 'Branches above, roots below, trunk in the middle.', ['木头', '树木', '木马']],
    ['口', '👄', 'মুখ', 'mouth', 'M20 34 Q50 14 80 34 L74 76 Q50 86 26 76 Z', 'খোলা মুখ। অনেক অক্ষরে 口 থাকলে কথা, খাওয়া বা শব্দের সাথে সম্পর্ক।', 'An open mouth; in many characters it signals speaking, eating or sounds.', ['人口', '出口', '口语']],
    ['目', '👁️', 'চোখ', 'eye', 'M10 50 Q50 14 90 50 Q50 86 10 50 Z M38 50 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0', 'একটা চোখ — পরে খাড়া করে লেখা হয়, তাই আজ 目 লম্বাটে।', 'An eye; later turned upright, so 目 is now tall.', ['目的', '题目', '节目']],
    ['耳', '👂', 'কান', 'ear', 'M40 14 C82 14 82 62 56 70 C44 76 46 88 56 90 M40 14 V74 M40 40 C56 40 58 56 48 58', 'কানের বাঁকা আকৃতি।', 'The curve of an ear.', ['耳朵', '耳机']],
    ['手', '✋', 'হাত', 'hand', 'M50 92 V40 M50 40 L30 14 M50 40 L44 8 M50 40 L58 8 M50 40 L72 16 M50 58 L30 52', 'পাঁচ আঙুলের হাত।', 'A hand with five fingers.', ['手机', '洗手', '手表']],
    ['女', '👩', 'মেয়ে, নারী', 'woman', 'M46 14 C34 40 30 56 56 90 M28 40 L72 56 M62 28 C56 60 42 76 24 88', 'হাত ভাঁজ করে হাঁটু গেড়ে বসা একজন নারী।', 'A kneeling woman with folded arms.', ['女儿', '女人', '妈妈']],
    ['子', '👶', 'শিশু', 'child', 'M36 18 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M50 32 V92 M24 48 L50 54 L76 42', 'বড় মাথা আর দুই হাত নাড়ানো একটা শিশু।', 'A baby with a big head waving its arms.', ['孩子', '儿子', '好']],
    ['马', '🐎', 'ঘোড়া', 'horse', 'M28 14 H62 M44 14 V68 M28 30 H58 M28 46 H58 M44 68 L72 80 M30 68 L26 92 M40 68 L38 92 M56 68 L56 92 M62 14 L72 22', 'খাড়া করে আঁকা ঘোড়া — কেশর, পা, লেজ। ঐতিহ্যবাহী রূপ 馬-তে নিচে চারটা পা-বিন্দু এখনো দেখা যায়।', 'A horse drawn vertically: mane, legs, tail. The traditional form 馬 still shows four leg-dots.', ['马上', '妈妈', '骑马'], '馬'],
    ['鱼', '🐟', 'মাছ', 'fish', 'M50 8 L40 22 H60 Z M50 22 C26 40 26 64 50 80 C74 64 74 40 50 22 M50 80 L36 94 M50 80 L64 94 M38 44 H62 M38 58 H62', 'মাথা, আঁশওয়ালা শরীর আর লেজ।', 'Head, scaly body and tail.', ['鱼', '金鱼', '钓鱼'], '魚'],
    ['鸟', '🐦', 'পাখি', 'bird', 'M30 20 C44 10 60 14 60 24 L72 28 L60 32 C66 56 56 70 34 76 M34 76 L30 92 M46 72 L46 92 M38 40 C46 50 50 50 56 46', 'ঠোঁট, ডানা আর পা-ওয়ালা পাখি।', 'A bird with beak, wing and legs.', ['小鸟', '鸟儿'], '鳥'],
    ['雨', '🌧️', 'বৃষ্টি', 'rain', 'M10 20 H90 M20 20 V40 M80 20 V40 M30 42 v8 M50 42 v8 M70 42 v8 M30 62 v8 M50 62 v8 M70 62 v8 M30 82 v8 M50 82 v8 M70 82 v8', 'ওপরে আকাশ/মেঘ, নিচে পড়ছে বৃষ্টির ফোঁটা।', 'The sky above with raindrops falling.', ['下雨', '雨伞', '大雨']],
    ['门', '🚪', 'দরজা', 'door', 'M20 14 V90 M80 14 V90 M20 14 H42 V90 M80 14 H58 V90 M27 34 H37 M63 34 H73', 'দুই পাল্লার দরজা। ঐতিহ্যবাহী 門-এ দুই পাল্লা স্পষ্ট।', 'A double door; clear in the traditional 門.', ['开门', '门口'], '門'],
    ['田', '🌾', 'ধানক্ষেত', 'field', 'M14 14 H86 V86 H14 Z M50 14 V86 M14 50 H86', 'আল দিয়ে ভাগ করা চারকোনা ক্ষেত — বাংলার ধানক্ষেতের মতোই!', 'A field divided by ridges — just like paddy fields in Bangladesh!', ['田', '男']],
    ['大', '🙆', 'বড়', 'big', 'M42 12 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M50 20 V56 M14 36 H86 M50 56 L26 90 M50 56 L74 90', 'দুই হাত ছড়িয়ে দাঁড়ানো মানুষ — “এত্ত বড়!”', 'A person with arms spread wide — “this big!”', ['大学', '大人', '太']],
    ['上', '⬆️', 'ওপরে', 'up', 'M10 72 Q50 62 90 72 M36 40 H64', 'নিচে একটা লম্বা দাগ (ভিত্তি), ওপরে ছোট দাগ — “ওপরে” বোঝানোর চিহ্ন (指事)।', 'A long base line with a short mark above: a sign meaning “up”.', ['上学', '马上', '上午']],
    ['下', '⬇️', 'নিচে', 'down', 'M10 30 Q50 40 90 30 M36 62 H64', 'ওপরে ভিত্তি, নিচে ছোট দাগ — “নিচে”।', 'A base line with a mark below: “down”.', ['下雨', '下午', '下面']],
    ['车', '🛞', 'গাড়ি', 'vehicle', 'M20 18 V82 M80 18 V82 M20 50 H80 M38 50 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 M12 18 H28 M72 18 H88 M12 82 H28 M72 82 H88', 'ওপর থেকে দেখা রথ — দুই চাকা আর মাঝে অক্ষদণ্ড।', 'A chariot from above: two wheels and an axle.', ['火车', '汽车', '自行车'], '車'],
    ['牛', '🐂', 'গরু', 'ox, cow', 'M50 30 V92 M20 14 C20 34 34 40 50 40 C66 40 80 34 80 14 M30 62 H70', 'শিং-ওয়ালা গরুর মাথা সামনে থেকে।', 'An ox head with horns, seen from the front.', ['牛奶', '牛肉']],
    ['羊', '🐑', 'ছাগল, ভেড়া', 'sheep', 'M50 34 V92 M24 14 C20 30 34 40 50 34 C66 40 80 30 76 14 M30 56 H70 M36 74 H64', 'নিচের দিকে বাঁকা শিং-ওয়ালা ভেড়ার মাথা।', 'A sheep’s head with curling horns.', ['羊肉', '美']],
    ['心', '❤️', 'হৃদয়, মন', 'heart', 'M50 86 C10 60 16 24 36 24 C46 24 50 34 50 44 C50 34 54 24 64 24 C84 24 90 60 50 86 Z M50 44 V70', 'হৃৎপিণ্ডের ছবি। প্রাচীন চীনে ভাবা হতো চিন্তা হয় হৃদয়ে, তাই 心 মানে মনও।', 'A heart. Ancient Chinese thought we think with the heart, so 心 also means mind.', ['开心', '小心', '心情']]
  ];
  // যুক্ত-অর্থের অক্ষর (会意) — টুকরো জুড়ে নতুন অর্থ
  const COMBO = [
    ['休', ['亻', '木'], 'মানুষ + গাছ', 'person + tree', 'গাছে হেলান দিয়ে মানুষ বিশ্রাম নিচ্ছে → বিশ্রাম', 'A person leaning on a tree → rest', 'xiū'],
    ['明', ['日', '月'], 'সূর্য + চাঁদ', 'sun + moon', 'সূর্য আর চাঁদ দুটোই আলো দেয় → উজ্জ্বল', 'Sun and moon both shine → bright', 'míng'],
    ['林', ['木', '木'], 'গাছ + গাছ', 'tree + tree', 'দুটো গাছ → বন', 'Two trees → woods', 'lín'],
    ['森', ['木', '林'], 'গাছ × ৩', 'tree × 3', 'তিনটা গাছ → ঘন জঙ্গল (সুন্দরবনের মতো!)', 'Three trees → dense forest', 'sēn'],
    ['好', ['女', '子'], 'মা + শিশু', 'woman + child', 'মা শিশুকে কোলে নিয়েছেন → ভালো', 'A mother holding her child → good', 'hǎo'],
    ['男', ['田', '力'], 'ক্ষেত + শক্তি', 'field + strength', 'যে ক্ষেতে শক্তি খাটায় → পুরুষ (প্রাচীন সমাজের ধারণা)', 'Strength in the field → man (an ancient idea)', 'nán'],
    ['安', ['宀', '女'], 'ছাদ + নারী', 'roof + woman', 'ঘরের ছাদের নিচে নিরাপদে → শান্তি, নিরাপদ', 'Safe under a roof → peace, safe', 'ān'],
    ['看', ['手', '目'], 'হাত + চোখ', 'hand + eye', 'চোখের ওপর হাত রেখে দূরে তাকানো → দেখা', 'Hand over the eyes to look far → look', 'kàn'],
    ['从', ['人', '人'], 'মানুষ + মানুষ', 'person + person', 'একজনের পেছনে আরেকজন → অনুসরণ, থেকে', 'One person following another → follow, from', 'cóng'],
    ['众', ['人', '从'], 'মানুষ × ৩', 'person × 3', 'তিনজন মানুষ → ভিড়, জনতা', 'Three people → crowd', 'zhòng'],
    ['尖', ['小', '大'], 'ছোট + বড়', 'small + big', 'ওপরে ছোট, নিচে বড় → সূচালো', 'Small on top of big → pointed', 'jiān'],
    ['家', ['宀', '豕'], 'ছাদ + শূকর', 'roof + pig', 'প্রাচীন চীনে ঘরে পশু পালন হতো → বাড়ি, পরিবার', 'Animals kept under the roof in ancient homes → home, family', 'jiā']
  ];

  // ---------- ৩) ছয় নিয়ম ----------
  const SIX = [
    ['象形', 'xiàngxíng', 'ছবি-অক্ষর', 'Pictographs', 'জিনিসের ছবি থেকে: 日 月 山 水 木', 'Drawn from things: 日 月 山 水 木'],
    ['指事', 'zhǐshì', 'চিহ্ন-অক্ষর', 'Indicatives', 'বিমূর্ত ধারণার চিহ্ন: 上 下 一 二 本 (গাছের গোড়ায় দাগ = মূল)', 'Signs for abstract ideas: 上 下 一 二 本 (mark at tree root = origin)'],
    ['会意', 'huìyì', 'যুক্ত-অর্থ', 'Compound ideographs', 'দুই অর্থ মিলে নতুন অর্থ: 休 明 林 好', 'Two meanings combine: 休 明 林 好'],
    ['形声', 'xíngshēng', 'অর্থ + ধ্বনি', 'Phono-semantic', 'এক অংশ অর্থ, এক অংশ উচ্চারণ: 妈 = 女 (নারী) + 马 (mǎ)। শুওয়েন জিয়েজিতে প্রায় ৮০%, আজকের অক্ষরে আরও বেশি — সবচেয়ে বড় দল!', 'One part meaning, one part sound: 妈 = 女 (woman) + 马 (mǎ). About 80% in the Shuowen Jiezi and even more today — the biggest group!'],
    ['转注', 'zhuǎnzhù', 'পরস্পর-ব্যাখ্যা', 'Derivative cognates', 'একই উৎসের কাছাকাছি অক্ষর: 老 (বৃদ্ধ) আর 考', 'Related characters of one origin: 老 and 考'],
    ['假借', 'jiǎjiè', 'ধার করা', 'Phonetic loans', 'একই রকম শব্দের জন্য অক্ষর ধার: 来 ছিল গমের ছবি, এখন মানে “আসা”', 'Borrowed for a similar-sounding word: 来 was a wheat plant, now means “come”']
  ];
  const FAM = [
    { ph: '青', py: 'qīng', bn: 'সবুজ-নীল', en: 'green-blue', items: [['氵', '清', 'qīng', 'পরিষ্কার (পানি)', 'clear (water)'], ['日', '晴', 'qíng', 'রোদেলা (সূর্য)', 'sunny (sun)'], ['讠', '请', 'qǐng', 'অনুরোধ (কথা)', 'please (speech)'], ['忄', '情', 'qíng', 'অনুভূতি (মন)', 'feeling (heart)'], ['目', '睛', 'jīng', 'চোখের মণি (চোখ)', 'eyeball (eye)'], ['米', '精', 'jīng', 'বাছাই করা (চাল)', 'refined (rice)']] },
    { ph: '马', py: 'mǎ', bn: 'ঘোড়া', en: 'horse', items: [['女', '妈', 'mā', 'মা (নারী)', 'mum (woman)'], ['口', '吗', 'ma', 'প্রশ্নসূচক (মুখ)', 'question particle (mouth)'], ['石', '码', 'mǎ', 'সংকেত, নম্বর (পাথর)', 'code, number (stone)'], ['虫', '蚂', 'mǎ', 'পিঁপড়া (পোকা)', 'ant (insect)']] },
    { ph: '包', py: 'bāo', bn: 'মোড়ানো', en: 'wrap', items: [['饣', '饱', 'bǎo', 'পেট ভরা (খাবার)', 'full (food)'], ['扌', '抱', 'bào', 'জড়িয়ে ধরা (হাত)', 'hug (hand)'], ['足', '跑', 'pǎo', 'দৌড়ানো (পা)', 'run (foot)'], ['火', '炮', 'pào', 'কামান (আগুন)', 'cannon (fire)']] }
  ];

  // ---------- ৪) শব্দের গল্প ----------
  // [শব্দ, [[অক্ষর, বাংলা, ইংরেজি]...], আক্ষরিক বাংলা, আক্ষরিক ইংরেজি, আসল বাংলা, আসল ইংরেজি]
  const WS = [
    ['电脑', [['电', 'বিদ্যুৎ', 'electric'], ['脑', 'মস্তিষ্ক', 'brain']], 'বিদ্যুতের মস্তিষ্ক', 'electric brain', 'কম্পিউটার 💻', 'computer 💻'],
    ['手机', [['手', 'হাত', 'hand'], ['机', 'যন্ত্র', 'machine']], 'হাতের যন্ত্র', 'hand machine', 'মোবাইল ফোন 📱', 'mobile phone 📱'],
    ['火车', [['火', 'আগুন', 'fire'], ['车', 'গাড়ি', 'vehicle']], 'আগুনের গাড়ি (কয়লার ইঞ্জিন!)', 'fire vehicle (coal engine!)', 'ট্রেন 🚆', 'train 🚆'],
    ['飞机', [['飞', 'ওড়া', 'fly'], ['机', 'যন্ত্র', 'machine']], 'ওড়ার যন্ত্র', 'flying machine', 'বিমান ✈️', 'aeroplane ✈️'],
    ['电话', [['电', 'বিদ্যুৎ', 'electric'], ['话', 'কথা', 'speech']], 'বিদ্যুতের কথা', 'electric speech', 'টেলিফোন ☎️', 'telephone ☎️'],
    ['电视', [['电', 'বিদ্যুৎ', 'electric'], ['视', 'দেখা', 'view']], 'বিদ্যুতের দেখা', 'electric view', 'টেলিভিশন 📺', 'television 📺'],
    ['电影', [['电', 'বিদ্যুৎ', 'electric'], ['影', 'ছায়া', 'shadow']], 'বিদ্যুতের ছায়া', 'electric shadow', 'সিনেমা 🎬', 'film 🎬'],
    ['冰箱', [['冰', 'বরফ', 'ice'], ['箱', 'বাক্স', 'box']], 'বরফের বাক্স', 'ice box', 'ফ্রিজ 🧊', 'fridge 🧊'],
    ['熊猫', [['熊', 'ভালুক', 'bear'], ['猫', 'বিড়াল', 'cat']], 'ভালুক-বিড়াল', 'bear cat', 'পান্ডা 🐼', 'panda 🐼'],
    ['自行车', [['自', 'নিজে', 'self'], ['行', 'চলা', 'move'], ['车', 'গাড়ি', 'vehicle']], 'নিজে-চলা গাড়ি', 'self-moving vehicle', 'সাইকেল 🚲', 'bicycle 🚲'],
    ['汽车', [['汽', 'বাষ্প', 'steam'], ['车', 'গাড়ি', 'vehicle']], 'বাষ্পের গাড়ি', 'steam vehicle', 'মোটরগাড়ি 🚗', 'car 🚗'],
    ['火山', [['火', 'আগুন', 'fire'], ['山', 'পাহাড়', 'mountain']], 'আগুনের পাহাড়', 'fire mountain', 'আগ্নেয়গিরি 🌋', 'volcano 🌋'],
    ['大学', [['大', 'বড়', 'big'], ['学', 'পড়াশোনা', 'study']], 'বড় পড়াশোনা', 'big study', 'বিশ্ববিদ্যালয় 🎓', 'university 🎓'],
    ['中国', [['中', 'মাঝ', 'middle'], ['国', 'দেশ', 'country']], 'মাঝের দেশ', 'middle country', 'চীন 🇨🇳', 'China 🇨🇳'],
    ['东西', [['东', 'পূর্ব', 'east'], ['西', 'পশ্চিম', 'west']], 'পূর্ব-পশ্চিম', 'east-west', 'জিনিস 📦 (পূর্ব থেকে পশ্চিম, সবকিছু!)', 'thing 📦 (everything from east to west!)'],
    ['开心', [['开', 'খোলা', 'open'], ['心', 'হৃদয়', 'heart']], 'হৃদয় খোলা', 'open heart', 'খুশি 😊', 'happy 😊'],
    ['小心', [['小', 'ছোট', 'small'], ['心', 'হৃদয়', 'heart']], 'ছোট (সাবধানী) মন', 'small heart', 'সাবধান ⚠️', 'be careful ⚠️'],
    ['马上', [['马', 'ঘোড়া', 'horse'], ['上', 'ওপরে', 'on']], 'ঘোড়ার পিঠে', 'on horseback', 'এক্ষুনি ⚡ (ঘোড়ায় চড়ে দ্রুত!)', 'right away ⚡'],
    ['人口', [['人', 'মানুষ', 'person'], ['口', 'মুখ', 'mouth']], 'মানুষের মুখ (কতজনকে খাওয়াতে হবে)', 'people’s mouths (to feed)', 'জনসংখ্যা 👥', 'population 👥'],
    ['出口', [['出', 'বের হওয়া', 'go out'], ['口', 'মুখ', 'mouth']], 'বের হওয়ার মুখ', 'going-out mouth', 'বহির্গমন পথ 🚪 / রপ্তানি', 'exit 🚪 / export'],
    ['生气', [['生', 'জন্মানো', 'produce'], ['气', 'বাতাস', 'air']], 'ভেতরে বাতাস (রাগ) জন্মানো', 'producing air inside', 'রাগ করা 😠', 'get angry 😠'],
    ['医院', [['医', 'চিকিৎসা', 'medicine'], ['院', 'প্রাঙ্গণ', 'courtyard']], 'চিকিৎসার প্রাঙ্গণ', 'medical courtyard', 'হাসপাতাল 🏥', 'hospital 🏥'],
    ['雨伞', [['雨', 'বৃষ্টি', 'rain'], ['伞', 'ছাতা', 'umbrella']], 'বৃষ্টির ছাতা', 'rain umbrella', 'ছাতা ☂️', 'umbrella ☂️'],
    ['黑板', [['黑', 'কালো', 'black'], ['板', 'বোর্ড', 'board']], 'কালো বোর্ড', 'black board', 'ব্ল্যাকবোর্ড 🏫', 'blackboard 🏫'],
    ['足球', [['足', 'পা', 'foot'], ['球', 'বল', 'ball']], 'পায়ের বল', 'foot ball', 'ফুটবল ⚽', 'football ⚽'],
    ['山水', [['山', 'পাহাড়', 'mountain'], ['水', 'পানি', 'water']], 'পাহাড় আর পানি', 'mountains and water', 'প্রাকৃতিক দৃশ্য 🏞️', 'landscape 🏞️'],
    ['白天', [['白', 'সাদা', 'white'], ['天', 'আকাশ/দিন', 'sky/day']], 'সাদা আকাশ', 'white sky', 'দিনের বেলা 🌤️', 'daytime 🌤️'],
    ['学生', [['学', 'শেখা', 'learn'], ['生', 'জন্মানো, মানুষ', 'life, person']], 'শেখার মানুষ', 'learning person', 'ছাত্র-ছাত্রী 🧑‍🎓', 'student 🧑‍🎓']
  ];

  // ---------- ৫) মনে রাখার কৌশল ----------
  const TIPS = [
    ['🖼️', 'ছবি কল্পনা করো', 'Picture it', 'অক্ষর দেখে তার প্রাচীন ছবিটা মনে আনো: 山-এ তিন চূড়া, 木-এ গাছ। “ছবি থেকে অক্ষর” ট্যাবে ২৬টা আছে।', 'See the ancient picture: three peaks in 山, a tree in 木. The “Pictures” tab has 26.'],
    ['🧩', 'টুকরো জোড়ো, গল্প বানাও', 'Split and tell a story', '休 = মানুষ (亻) গাছে (木) হেলান দিয়ে বিশ্রাম। গল্প যত মজার, তত বেশি মনে থাকে।', '休 = a person (亻) resting on a tree (木). The sillier the story, the better it sticks.'],
    ['👪', 'পরিবার ধরে শেখো', 'Learn in families', '青 পরিবার: 清 晴 请 情 — সবগুলোর উচ্চারণ “qing”-এর কাছাকাছি, শুধু বাম পাশের অংশ বদলায়। একটা শিখলে ছয়টা সহজ!', 'The 青 family: 清 晴 请 情 all sound like “qing”; only the left part changes. Learn one, get six!'],
    ['🔑', 'রেডিকেল চেনো', 'Know the radicals', '氵 মানে পানি (河 নদী, 海 সমুদ্র), 扌 মানে হাত (打 মারা, 拿 ধরা), 讠 মানে কথা (说 বলা, 语 ভাষা)। ওপরের মেনু থেকে “শেখো → রেডিকেল” দেখো।', '氵 = water (河 river, 海 sea), 扌 = hand (打 hit, 拿 hold), 讠 = speech (说 say, 语 language). See “Learn → Radicals”.'],
    ['🎨', 'টোনের রং আর হাতের নড়াচড়া', 'Colour and gesture the tones', 'প্রতিটা টোনের নিজের রং আছে এই অ্যাপে। বলার সময় হাত দিয়ে টোনের রেখা আঁকো: ━ ↗ ∨ ↘', 'Each tone has its own colour here. Draw the tone in the air as you say it: ━ ↗ ∨ ↘'],
    ['✍️', 'লিখে লিখে', 'Write it out', 'হাতে লিখলে চোখ, হাত আর মস্তিষ্ক একসাথে কাজ করে। “টাইপিং → লিখে শেখো” চেষ্টা করো।', 'Handwriting links eye, hand and brain. Try “Typing → Write”.'],
    ['🔁', 'ঠিক সময়ে রিভিশন', 'Review at the right time', '১ দিন, ৩ দিন, ৭ দিন পরে আবার দেখো। “অনুশীলন → রিভিউ (SRS)” নিজেই সময় ঠিক করে দেয়।', 'Revisit after 1, 3 and 7 days. “Practice → Review (SRS)” schedules it for you.'],
    ['🏙️', 'বাস্তবের সাথে জোড়ো', 'Connect to real life', 'চারপাশের জিনিস চীনা নামে ভাবো: ফোন ধরলে “手机”, ট্রেনে উঠলে “火车”। “শব্দের গল্প” ট্যাবে ২৮টা উদাহরণ।', 'Name things around you in Chinese: phone = 手机, train = 火车. The “Word stories” tab has 28.']
  ];

  // ---------- ভিউ ----------
  let tab = 'dyn', dynI = 1, picI = 0, famI = 0, wsI = 0, busy = 0;
  const V = () => document.getElementById('v-hanzi');
  function show() {
    const v = V(); if (!v) return;
    const TABS = [['dyn', L('📜 লিপির ইতিহাস', '📜 Script history')], ['pic', L('🖼️ ছবি থেকে অক্ষর', '🖼️ Pictures to characters')], ['six', L('🧩 গঠনের ৬ নিয়ম', '🧩 Six principles')], ['ws', L('🏙️ শব্দের গল্প', '🏙️ Word stories')], ['tips', L('🧠 মনে রাখার কৌশল', '🧠 Memory tricks')]];
    v.innerHTML = `<h1 data-keep-bn>${L('অক্ষরের ইতিহাস', 'History of Chinese characters')} <span class="zh" style="color:var(--red)">汉字</span></h1><p class="sub" data-keep-bn>${L('৩,০০০ বছরেরও বেশি পুরোনো লিপি — হাড়ে খোদাই থেকে তোমার মোবাইলের পর্দা পর্যন্ত। কোন অক্ষর কোথা থেকে এল জানলে মনে রাখা অনেক সহজ।', 'A script over 3,000 years old — from carved bones to your phone screen. Knowing where a character came from makes it far easier to remember.')}</p><div class="hzTabs" data-keep-bn data-nosay>${TABS.map(([k, l]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div><div id="hzBody" data-keep-bn></div>`;
    v.querySelector('.hzTabs').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; tab = b.dataset.t; fx('tick'); show(); };
    ({ dyn, pic, six, ws, tips })[tab](v.querySelector('#hzBody'));
  }
  function dyn(B) {
    B.innerHTML = `<div class="hzDyn" data-nosay>${DYN.map((d, i) => `<button data-i="${i}" class="${i === dynI ? 'on' : ''}" style="--c:${d.col}"><span class="zh">${d.zh}</span><small>${L(d.bn, d.en)}</small></button>`).join('<i>›</i>')}</div><div id="hzDC"></div><p class="keys">${L('ওপরের সারিতে একটা রাজবংশে চাপো — নিচে সেই যুগের লিপি আর ঘটনা আসবে। ডানে-বামে সরিয়ে দেখো।', 'Tap a dynasty in the row above to see its script and events. Swipe sideways.')}</p>`;
    const card = () => {
      const d = DYN[dynI], C = B.querySelector('#hzDC');
      C.innerHTML = `<div class="card hzCard" style="border-top:6px solid ${d.col}"><div class="hzCH"><span class="zh hzBig" style="color:${d.col}">${d.zh}</span><div><b style="font-size:20px">${L(d.bn, d.en)} ${L('রাজবংশ', 'dynasty')}</b><div class="keys">${d.y}</div><div class="hzScript">✍️ ${d.script}</div></div></div><p style="line-height:1.85">${d.t}</p>${hzEvo(dynI)}</div>`;
      C.querySelector('.hzCard').animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 300 });
    };
    B.querySelector('.hzDyn').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; dynI = +b.dataset.i; B.querySelectorAll('.hzDyn button').forEach(x => x.classList.toggle('on', x === b)); b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); fx('pop'); card(); };
    card();
  }
  // একটা অক্ষর (馬) কীভাবে যুগে যুগে বদলেছে — ধাপের পাশে চিহ্ন
  function hzEvo(i) {
    const steps = [[1, '甲骨', L('ওরাকল', 'Oracle')], [2, '金文', L('ব্রোঞ্জ', 'Bronze')], [3, '小篆', L('সিল', 'Seal')], [4, '隶书', L('কেরানি', 'Clerical')], [5, '楷书', L('নিয়মিত', 'Regular')], [10, '简体', L('সরলীকৃত', 'Simplified')]];
    return `<div class="hzSteps">${steps.map(([k, zh, l]) => `<span class="${k <= i || (k === 5 && i >= 5) ? 'on' : ''}"><b class="zh">${zh}</b><small>${l}</small></span>`).join('<i>→</i>')}</div>`;
  }
  function pic(B) {
    const p = PIC[picI];
    B.innerHTML = `<div class="hzPick" data-nosay>${PIC.map((q, i) => `<button data-i="${i}" class="zh ${i === picI ? 'on' : ''}">${q[0]}</button>`).join('')}</div>
      <div class="card hzEvoCard"><div class="hzEvoRow"><div class="hzStage"><div class="hzEmoji">${p[1]}</div><small>${L('আসল জিনিস', 'The real thing')}</small></div><i class="hzArr">➜</i>
      <div class="hzStage"><svg viewBox="0 0 100 100" class="hzOld"><path d="${p[4]}" fill="none" stroke="#8b5a2b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="100" class="hzDraw"/></svg><small>${L('প্রাচীন রূপ (আনুমানিক)', 'Ancient form (approx.)')}</small></div><i class="hzArr">➜</i>
      ${p[9] ? `<div class="hzStage"><div class="zh hzMod hzTrad">${p[9]}</div><small>${L('ঐতিহ্যবাহী', 'Traditional')}</small></div><i class="hzArr">➜</i>` : ''}
      <div class="hzStage"><div class="zh hzMod" data-nosay data-say="${p[0]}">${p[0]}</div><small>${L('আজকের অক্ষর', 'Today')}</small></div></div>
      <p style="font-size:18px"><b class="zh" style="font-size:26px">${p[0]}</b> = <b>${L(p[2], p[3])}</b> · ${L(p[5], p[6])}</p>
      <div class="hzWords" data-nosay>${p[7].map(w => `<button class="btn zh" data-say="${w}">${w}</button>`).join('')}</div>
      <p class="keys">${L('⚠️ মাঝের রেখাচিত্রটা এই অ্যাপের হাতে আঁকা আনুমানিক রূপ, হুবহু প্রাচীন নমুনা নয়। আসল ওরাকল-হাড়, ব্রোঞ্জ আর সিল রূপ দেখতে:', '⚠️ The middle drawing is this app’s approximate sketch, not an exact ancient sample. To see real oracle-bone, bronze and seal forms:')} <a href="https://en.wiktionary.org/wiki/${encodeURIComponent(p[0])}#Glyph_origin" target="_blank" rel="noopener">Wiktionary: ${p[0]}</a></p></div>
      <h3 style="margin-top:22px">${L('🧩 টুকরো জুড়ে নতুন অক্ষর (会意)', '🧩 Combining pieces (会意)')}</h3><div class="hzCombo" data-nosay>${COMBO.map(c => `<button class="card" data-c="${c[0]}"><span class="zh hzC1">${c[1].join('<i>+</i>')}<i>=</i><b>${c[0]}</b></span><small>${L(c[2], c[3])}</small><span class="hzCT">${L(c[4], c[5])}</span><em>${c[6]}</em></button>`).join('')}</div>`;
    B.querySelector('.hzPick').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; picI = +b.dataset.i; fx('pop'); pic(B); setTimeout(() => say(PIC[picI][0]), 900); };
    B.querySelectorAll('[data-say]').forEach(x => x.onclick = () => say(x.dataset.say));
    B.querySelector('.hzCombo').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; b.animate([{ transform: 'scale(.96)' }, { transform: 'scale(1)' }], { duration: 250 }); say(b.dataset.c); };
  }
  function six(B) {
    const f = FAM[famI];
    B.innerHTML = `<div class="card"><p style="line-height:1.8">${L('প্রায় ১০০ সালে শু শেন তাঁর অভিধান “শুওয়েন জিয়েজি”-তে অক্ষরকে ছয় ভাগে ভাগ করেন — ২,০০০ বছর ধরে এই মডেলই চলেছে। আজকের গবেষকরা এগুলোকে কঠোর শ্রেণি না ভেবে “অক্ষর গড়ার নীতি” হিসেবে দেখেন।', 'Around 100 CE Xu Shen sorted characters into six types in his dictionary, the Shuowen Jiezi — a model used for 2,000 years. Today’s scholars treat them as principles of formation rather than strict classes.')}</p></div>
      <div class="hzSix">${SIX.map((s, i) => `<div class="card" style="animation-delay:${i * .06}s"><div class="zh" style="font-size:30px;color:var(--red)">${s[0]}</div><small class="keys">${s[1]}</small><br><b>${L(s[2], s[3])}</b><p>${L(s[4], s[5])}</p></div>`).join('')}</div>
      <h3>${L('🧪 শব্দ-পরিবার বানাও (形声)', '🧪 Build a sound family (形声)')}</h3>
      <div class="seg" id="hzF" data-nosay>${FAM.map((x, i) => `<button data-i="${i}" class="${i === famI ? 'on' : ''}"><span class="zh">${x.ph}</span> ${x.py}</button>`).join('')}</div>
      <div class="card hzFam"><p>${L(`ধ্বনি-অংশ <b class="zh" style="font-size:24px">${f.ph}</b> (${f.py}, “${f.bn}”) — এর পাশে অর্থ-অংশ বসিয়ে দেখো:`, `Sound part <b class="zh" style="font-size:24px">${f.ph}</b> (${f.py}, “${f.en}”) — add a meaning part:`)}</p>
      <div class="hzRads" data-nosay>${f.items.map((it, i) => `<button class="btn zh" data-i="${i}">${it[0]} +</button>`).join('')}</div><div id="hzFO" class="hzFO" data-nosay><span class="keys">${L('ওপরের একটা অংশ বাছো ↑', 'Pick a part above ↑')}</span></div></div>`;
    B.querySelector('#hzF').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; famI = +b.dataset.i; six(B); };
    B.querySelector('.hzRads').onclick = e => {
      const b = e.target.closest('[data-i]'); if (!b) return; const it = f.items[+b.dataset.i], O = B.querySelector('#hzFO'), my = ++busy;
      O.innerHTML = `<span class="zh hzPart a">${it[0]}</span><i>+</i><span class="zh hzPart b">${f.ph}</span>`; fx('pop');
      setTimeout(() => { if (my !== busy) return; O.innerHTML = `<span class="zh hzRes">${it[1]}</span><div><b style="font-size:22px">${it[2]}</b><br>${L(it[3], it[4])}</div>`; fx('magic'); say(it[1]); }, 700);
    };
  }
  function ws(B) {
    B.innerHTML = `<p class="sub">${L('চীনা শব্দ অনেক সময় ছোট ছোট অক্ষরের অর্থ জুড়ে তৈরি — যেন ছবি-ধাঁধা! আগে আন্দাজ করো, তারপর উল্টে দেখো।', 'Chinese words are often built from the meanings of their characters, like picture puzzles! Guess first, then flip.')}</p><div class="hzWS" data-nosay>${WS.map((w, i) => `<button class="card hzW" data-i="${i}"><div class="zh hzWZ">${w[0]}</div><div class="hzWP">${w[1].map(p => `<span><b class="zh">${p[0]}</b>${L(p[1], p[2])}</span>`).join('<i>+</i>')}</div><div class="hzWL">= “${L(w[2], w[3])}”</div><div class="hzWA">→ <b>${L(w[4], w[5])}</b></div></button>`).join('')}</div>`;
    B.querySelector('.hzWS').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; b.classList.toggle('flip'); if (b.classList.contains('flip')) { fx('magic'); say(WS[+b.dataset.i][0]); } else fx('tick'); };
  }
  function tips(B) {
    const notes = (() => { try { return JSON.parse(localStorage.getItem('hsk_myStories') || '{}'); } catch (e) { return {}; } })();
    B.innerHTML = `<div class="hzTips">${TIPS.map((t, i) => `<div class="card" style="animation-delay:${i * .05}s"><div style="font-size:30px">${t[0]}</div><b>${L(t[1], t[2])}</b><p>${L(t[3], t[4])}</p></div>`).join('')}</div>
      <div class="card"><h3 style="margin-top:0">✍️ ${L('নিজের গল্প লিখে রাখো', 'Write your own memory story')}</h3><p class="keys">${L('একটা অক্ষর আর তার জন্য তোমার নিজের মনে রাখার গল্প লেখো। এটা শুধু এই ডিভাইসে থাকে।', 'Write a character and your own memory story. It stays on this device only.')}</p>
      <div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><input id="hzSc" class="zh" maxlength="4" placeholder="休" style="width:90px;font-size:22px;padding:6px;border:1px solid var(--line);border-radius:10px"><input id="hzSt" placeholder="${L('যেমন: মানুষটা গাছে হেলান দিয়ে ঘুমাচ্ছে 😴', 'e.g. The person naps against a tree 😴')}" style="flex:1;min-width:200px;padding:8px;border:1px solid var(--line);border-radius:10px"><button class="btn" id="hzSave" style="background:var(--ink);color:var(--bg)">${L('রাখো', 'Save')}</button></div>
      <div id="hzMy" data-nosay style="margin-top:10px">${Object.entries(notes).map(([c, s]) => `<div class="hzMy"><b class="zh" data-say="${c}">${c}</b><span>${s.replace(/</g, '&lt;')}</span><button data-del="${c}" aria-label="delete">✕</button></div>`).join('') || `<span class="keys">${L('এখনো কোনো গল্প নেই।', 'No stories yet.')}</span>`}</div></div>`;
    B.querySelector('#hzSave').onclick = () => { const c = B.querySelector('#hzSc').value.trim(), s = B.querySelector('#hzSt').value.trim(); if (!c || !s) return; notes[c] = s; try { localStorage.setItem('hsk_myStories', JSON.stringify(notes)); } catch (e) {} fx('magic'); tips(B); };
    B.querySelector('#hzMy').onclick = e => { const d = e.target.closest('[data-del]'); if (d) { delete notes[d.dataset.del]; try { localStorage.setItem('hsk_myStories', JSON.stringify(notes)); } catch (er) {} tips(B); return; } const s = e.target.closest('[data-say]'); if (s) say(s.dataset.say); };
  }
  window.MORE_VIEWS = Object.assign(window.MORE_VIEWS || {}, { hanzi: show });
})();
