/*
 * version.js — HSK 2.0 আর নতুন HSK 3.0, দুই শব্দতালিকার মধ্যে বদল।
 *  - বাছাই localStorage-এ (hsk_ver) থাকে, ডিভাইসের বাইরে যায় না।
 *  - 3.0 বাছলে data/hsk3.js লোড হয়, আর পুরো অ্যাপ (টাইপিং, রিভিউ, কুইজ, পরীক্ষা, দৈনিক প্ল্যান…) সেই তালিকায় চলে।
 *  - SRS অগ্রগতি অক্ষর ধরে রাখা হয়, তাই দুই তালিকায় একই শব্দের অগ্রগতি একসাথে থাকে।
 * এই ফাইল data/words.js-এর ঠিক পরে আর app.js-এর আগে লোড হতে হবে।
 */
(function () {
  var want = 2;
  try { want = localStorage.getItem('hsk_ver') === '3' ? 3 : 2; } catch (e) {}
  // আসল সংস্করণ version-swap.js ঠিক করে (3.0 তালিকা সত্যিই লোড হলে তবেই 3)
  window.HSK_VER = 2; window.HSK_LEVELS = [1, 2, 3, 4, 5, 6];
  window.HSK_LVN = function (l) { var b = ['', '১', '২', '৩', '৪', '৫', '৬', '৭–৯']; return window.HSK_LANG === 'en' ? (l === 7 ? '7–9' : String(l)) : b[l]; };
  window.HSK_SETVER = function (n) { try { localStorage.setItem('hsk_ver', String(n)); } catch (e) {} location.reload(); };
  if (want === 3) {
    var ver = (document.querySelector('meta[name="app-version"]') || {}).content || '', D = 'data/hsk3' + '.js', S = 'js/version-swap' + '.js';
    document.write('<script src="' + D + '?v=' + ver + '"><\/script><script src="' + S + '?v=' + ver + '"><\/script>');
  }
  // হেডারে সংস্করণ-চিপ
  function chip() {
    var v = window.HSK_VER;
    var pill = document.querySelector('header .pill'); if (!pill || document.getElementById('verBtn')) return;
    var L = function (bn, en) { return window.HSK_LANG === 'en' ? en : bn; };
    var b = document.createElement('button'); b.id = 'verBtn'; b.className = 'verBtn v' + v; b.setAttribute('data-keep-bn', '');
    b.title = L('শব্দতালিকা বদলাও: HSK 2.0 বা নতুন HSK 3.0', 'Switch word list: HSK 2.0 or the new HSK 3.0');
    b.innerHTML = '<span>HSK</span><b>' + (v === 3 ? '3.0' : '2.0') + '</b>';
    pill.insertBefore(b, pill.firstChild);
    b.onclick = function () {
      var d = document.getElementById('verDlg');
      if (!d) {
        d = document.createElement('dialog'); d.id = 'verDlg'; d.className = 'verDlg';
        d.innerHTML = '<h2 style="margin:0 0 6px">' + L('কোন শব্দতালিকায় শিখবে?', 'Which word list?') + '</h2>' +
          '<p class="sub">' + L('পুরো অ্যাপ — টাইপিং, রিভিউ, কুইজ, পরীক্ষা, দৈনিক প্ল্যান — এই তালিকা ধরে চলবে। তোমার অগ্রগতি মুছবে না।', 'The whole app — typing, review, quiz, exams, daily plan — follows this list. Your progress is kept.') + '</p>' +
          '<div class="verOpts">' +
          '<button data-v="2" class="' + (v === 2 ? 'on' : '') + '"><b>HSK 2.0</b><span>' + L('৬ লেভেল · প্রায় ৫০০০ শব্দ · ২০১০ সাল থেকে চলা পরিচিত পরীক্ষা', '6 levels · ~5000 words · the familiar test since 2010') + '</span></button>' +
          '<button data-v="3" class="' + (v === 3 ? 'on' : '') + '"><b>HSK 3.0 ✨</b><span>' + L('নতুন মান (GF0025-2021) · ৯ ধাপ · লেভেল ১–৬-এ ৫৩৬৫টি শব্দ, বাংলা অর্থসহ; ৭–৯-এ আরও ৫৬০৬টি', 'New standard (GF0025-2021) · 9 bands · 5365 words in levels 1–6 with Bangla; 5606 more in 7–9') + '</span></button></div>' +
          '<button class="btn" id="verX" style="margin-top:12px">' + L('বন্ধ', 'Close') + '</button>';
        document.body.appendChild(d);
        d.onclick = function (e) { var o = e.target.closest('[data-v]'); if (o) { if (+o.dataset.v !== v) window.HSK_SETVER(+o.dataset.v); else d.close(); } else if (e.target === d || e.target.id === 'verX') d.close(); };
      }
      d.showModal();
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chip); else chip();
})();
