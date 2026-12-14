/*
 * version-swap.js — HSK 3.0 বাছা থাকলে HSK_WORDS-কে 3.0 তালিকায় বদলে দেয় (version.js এটা লোড করে)।
 * HSK3_WORDS-এর সারি: [লেভেল, শব্দ, পিনইন, English, বাংলা, পুরোনো লেভেল, radical, সংখ্যা-পিনইন]
 * HSK_WORDS-এর সারি:  [লেভেল, শব্দ, পিনইন, সংখ্যা-পিনইন, English, বাংলা, radical]
 */
(function () {
  if (!window.HSK3_WORDS || !window.HSK_WORDS) return;
  window.HSK_VER = 3; window.HSK_LEVELS = [1, 2, 3, 4, 5, 6, 7];
  window.HSK2_WORDS = window.HSK_WORDS;
  var old = {}; window.HSK2_WORDS.forEach(function (w) { old[w[1]] = w; });
  var seen = {};
  window.HSK_WORDS = window.HSK3_WORDS.filter(function (r) { if (seen[r[1]]) return false; seen[r[1]] = 1; return true; }).map(function (r) {
    var o = old[r[1]];
    return [r[0], r[1], r[2], r[7] || (o && o[3]) || '', r[3], r[4] || r[3], r[6] || (o && o[6]) || ''];
  });
})();
