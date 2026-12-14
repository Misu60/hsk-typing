/*
 * coach.js — স্মার্ট কোচ (#coach) ও হোমের কোচ-কার্ড
 *  ডিভাইসের ভেতরের তথ্য দেখে নিয়ম-ভিত্তিক সিদ্ধান্ত নেয় (কোনো বাইরের AI বা সার্ভার নয়):
 *  - আজ কী কী করা উচিত, কোনটা আগে: গতকালের অসম্পূর্ণ লক্ষ্য → আজকের লক্ষ্য → বাকি রিভিউ → দুর্বল শব্দ।
 *  - তোমার ফল দেখে দিনে কটা শব্দ নেওয়া উচিত সেই পরামর্শ, সাধারণত কখন পড়ো তা দেখে রিমাইন্ডারের সময়।
 *  - রিমাইন্ডার: অ্যান্ড্রয়েড অ্যাপে আসল নোটিফিকেশন; ওয়েবে অ্যাপ খোলা থাকলে নোটিফিকেশন + ফোনের ক্যালেন্ডারে রোজকার রিমাইন্ডার (.ics)।
 *  - ভাষা-সহায়ক: “পানি চীনা ভাষায় কী?”, “学习 মানে কী” — লিখে বা বলে জিজ্ঞেস করো।
 */
(function () {
  const $ = s => document.querySelector(s);
  const A = () => window.APP;
  const EN = () => window.HSK_LANG === 'en';
  const L = (bn, en) => (EN() ? en : bn);
  const N = n => (EN() ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (k, d) => { try { const v = localStorage.getItem('hsk_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem('hsk_' + k, JSON.stringify(v)); } catch (e) {} };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const mean = e => ((EN() ? e.en : e.bn || e.en) || '').split(/[;；]/)[0].trim();
  const LVN = l => (window.HSK_LVN ? HSK_LVN(l) : N(l));

  // কখন পড়ো — ঘণ্টা ধরে গোনা (শুধু এই ডিভাইসে)
  (function track() { const h = new Date().getHours(), hrs = get('hours', Array(24).fill(0)), k = 'hourSeen', last = get(k, '');
    const stamp = new Date().toDateString() + h; if (last !== stamp && Array.isArray(hrs) && hrs.length === 24) { hrs[h] = (+hrs[h] || 0) + 1; put('hours', hrs); put(k, stamp); } })();
  const fmtH = h => { const d = new Date(); d.setHours(h, 0, 0, 0); return d.toLocaleTimeString(EN() ? 'en-GB' : 'bn-BD', { hour: 'numeric', minute: '2-digit' }); };

  // ---------- বিশ্লেষণ ----------
  function analyze() {
    const ap = A(); if (!ap) return { tasks: [], tips: [] };
    const srs = ap.srs(), td = ap.dayNum(), byH = ap.byH(), tasks = [], tips = [];
    const P = window.PLAN ? PLAN.summary() : null;
    const today = ap.today();
    // ১) পরিকল্পনা: আগের দিনের অসম্পূর্ণ কাজ আগে
    if (P && P.of && P.day <= P.of) {
      if (P.part && P.part.date && P.part.date !== today) tasks.push({ ic: '↩️', pri: 1, href: '#plan', t: L(`আগের দিনের লক্ষ্য বাকি: দিন ${N(P.day)}-এর ${N(P.n - (P.part.done || []).length)}টা শব্দ — আজ আগে এটা শেষ করো`, `Unfinished from before: ${P.n - (P.part.done || []).length} words of day ${P.day} — finish this first`), s: L('যেখানে থেমেছিলে ঠিক সেখান থেকে শুরু হবে', 'Resumes exactly where you stopped') });
      else if (!P.doneToday) tasks.push({ ic: '📅', pri: 2, href: '#plan', t: L(`আজকের লক্ষ্য: দিন ${N(P.day)} — ${N(P.n)}টা নতুন শব্দ`, `Today’s target: day ${P.day} — ${P.n} new words`), s: L(`প্রায় ${N(Math.ceil(P.n * 0.8))} মিনিট`, `About ${Math.ceil(P.n * 0.8)} min`) });
    } else if (P && !P.of) tasks.push({ ic: '📅', pri: 3, href: '#plan', t: L('একটা দৈনিক লক্ষ্য ঠিক করো', 'Set a daily target'), s: '' });
    // ২) রিভিউ
    const due = Object.keys(srs).filter(h => srs[h] && srs[h].d <= td && byH[h]);
    if (due.length) tasks.push({ ic: '🔁', pri: 2, href: '#review', t: L(`${N(due.length)}টা শব্দের রিভিউ বাকি`, `${due.length} words due for review`), s: L(`প্রায় ${N(Math.max(1, Math.round(due.length * 0.15)))} মিনিট — ভুলে যাওয়ার আগে ঝালাই`, `About ${Math.max(1, Math.round(due.length * 0.15))} min — refresh before you forget`) });
    // ৩) দুর্বল শব্দ
    const weak = Object.keys(srs).filter(h => byH[h] && srs[h].w >= 2).sort((a, b) => srs[b].w - srs[a].w || srs[a].e - srs[b].e).slice(0, 8);
    if (weak.length >= 3) tasks.push({ ic: '💪', pri: 3, act: 'weak', t: L(`${N(weak.length)}টা শব্দ বারবার ভুল হচ্ছে — ২ মিনিটে ঝালাও`, `${weak.length} words keep slipping — a 2-minute drill`), s: weak.slice(0, 5).join(' ') });
    // ৪) জমা করা শব্দ
    const my = window.LEX ? LEX.my() : [], myNew = my.filter(m => !srs[m.h]).length;
    if (myNew) tasks.push({ ic: '⭐', pri: 4, href: '#scan', t: L(`“আমার শব্দ”-এ ${N(myNew)}টা শব্দ এখনো রিভিউতে নেই`, `${myNew} saved words not reviewed yet`), s: L('স্ক্যান/ভয়েস থেকে জমা করা', 'Saved from scan/voice') });
    if (!tasks.length) tasks.push({ ic: '🎉', pri: 9, href: '#daily', t: L('আজকের সব কাজ শেষ! চাইলে “সারাদিনের কথা” থেকে একটা দৃশ্য শোনো', 'All done today! Maybe listen to a scene from “A day in Chinese”'), s: '' });
    tasks.sort((a, b) => a.pri - b.pri);

    // পরামর্শ
    const days = ap.days(), dk = Object.keys(days).sort(), lastAct = dk.filter(k => days[k].sec > 30).pop();
    if (lastAct && lastAct !== today) { const gap = Math.round((new Date(today) - new Date(lastAct)) / 864e5);
      if (gap >= 3) tips.push({ ic: '👋', t: L(`${N(gap)} দিন পর ফিরলে — স্বাগতম! আজ লক্ষ্য একটু ছোট রাখো, আগে রিভিউ দিয়ে শুরু করো।`, `Welcome back after ${gap} days! Keep today light and start with reviews.`) }); }
    if (P && P.of) { const sc = Object.keys(P.score).map(Number).sort((a, b) => b - a).slice(0, 3);
      if (sc.length === 3) { const avg = sc.reduce((s, i) => s + P.score[i], 0) / 3, tr = sc.reduce((s, i) => s + (P.tries[i] || 1), 0) / 3;
        if (avg >= 95 && tr <= 1 && P.n < 30) { const nn = P.n < 10 ? 10 : P.n < 15 ? 15 : P.n < 20 ? 20 : 30; tips.push({ ic: '🚀', t: L(`শেষ ৩ দিনে গড়ে ${N(Math.round(avg))}% — একবারেই পাস! দিনে ${N(nn)}টা শব্দ নিলে আরও দ্রুত এগোবে।`, `Last 3 days averaged ${Math.round(avg)}% on the first try — try ${nn} words a day.`), act: 'setN', v: nn }); }
        else if ((avg < 80 || tr >= 2) && P.n > 5) { const nn = P.n > 20 ? 15 : P.n > 10 ? 10 : P.n > 8 ? 8 : 5; tips.push({ ic: '🧘', t: L(`শেষ কয়েক দিন পরীক্ষা কঠিন যাচ্ছে (গড় ${N(Math.round(avg))}%)। দিনে ${N(nn)}টা নিলে মনে থাকবে বেশি।`, `Tests have been tough lately (avg ${Math.round(avg)}%). ${nn} words a day will stick better.`), act: 'setN', v: nn }); } } }
    const hrs = get('hours', []), tot = hrs.reduce ? hrs.reduce((a, b) => a + (+b || 0), 0) : 0;
    if (tot >= 5) { const top = hrs.indexOf(Math.max(...hrs)), R = get('remind', {}); if (!R.on) tips.push({ ic: '⏰', t: L(`তুমি সাধারণত ${fmtH(top)}-এর দিকে পড়ো। তখন রোজ মনে করিয়ে দিই?`, `You usually study around ${fmtH(top)}. Want a daily reminder then?`), act: 'remindAt', v: top }); }
    const lv = (ap.LVS ? ap.LVS() : [1, 2, 3, 4, 5, 6]).map(l => { const ws = ap.words().filter(w => w[0] === l), k = ws.filter(w => srs[w[1]] && srs[w[1]].i >= 21).length; return [l, k, ws.length]; });
    const cur = lv.find(x => x[1] < x[2] * 0.9); if (cur && cur[1]) tips.push({ ic: '🏔️', t: L(`HSK ${LVN(cur[0])}-এর ${N(cur[1])}/${N(cur[2])} শব্দ আয়ত্তে (${N(Math.round(100 * cur[1] / cur[2]))}%)। ৯০% হলে পরের লেভেলে যাওয়ার সময়।`, `HSK ${LVN(cur[0])}: ${cur[1]}/${cur[2]} words mastered (${Math.round(100 * cur[1] / cur[2])}%). Move up at 90%.`) });
    return { tasks, tips, weak, due: due.length };
  }

  // ---------- রিমাইন্ডার ----------
  const native = () => { const C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.LocalNotifications; };
  const RID = 1001;
  async function setRemind(on, time) {
    const R = { on: !!on, time: /^\d\d:\d\d$/.test(time || '') ? time : '20:00' }; put('remind', R);
    const [hh, mm] = R.time.split(':').map(Number), LN = native();
    const title = L('HSK টাইপিং: আজকের চীনা শেখা', 'HSK Typing: today’s Chinese'), body = L('আজকের শব্দ-লক্ষ্য আর রিভিউ অপেক্ষা করছে — ১০ মিনিটই যথেষ্ট 加油!', 'Your daily words and reviews are waiting — 10 minutes is enough. 加油!');
    if (LN) { try { await LN.cancel({ notifications: [{ id: RID }] }); if (R.on) { const p = await LN.requestPermissions(); if (p.display !== 'granted') return L('নোটিফিকেশনের অনুমতি পাওয়া যায়নি।', 'Notification permission not granted.');
          await LN.schedule({ notifications: [{ id: RID, title, body, schedule: { on: { hour: hh, minute: mm }, allowWhileIdle: true } }] }); return L(`রোজ ${R.time}-এ মনে করিয়ে দেব ✓`, `Daily reminder set for ${R.time} ✓`); } return L('রিমাইন্ডার বন্ধ।', 'Reminder off.'); } catch (e) { return L('রিমাইন্ডার সেট করা গেল না।', 'Couldn’t set the reminder.'); } }
    if (R.on && 'Notification' in window && Notification.permission === 'default') { try { await Notification.requestPermission(); } catch (e) {} }
    return R.on ? L(`ঠিক আছে — ${R.time}-এ অ্যাপ খোলা থাকলে নোটিফিকেশন দেব, আর পরে খুললে কোচ মনে করিয়ে দেবে। ফোন বন্ধ অবস্থাতেও চাইলে নিচের “ক্যালেন্ডারে যোগ করো” দাও।`, `OK — at ${R.time} you’ll get a notification if the app is open, and the coach will remind you next time you open it. For a reminder even when the app is closed, use “Add to calendar” below.`) : L('রিমাইন্ডার বন্ধ।', 'Reminder off.');
  }
  // অ্যাপ খোলা থাকলে নির্ধারিত সময়ে মনে করানো (ওয়েব)
  setInterval(() => { const R = get('remind', {}); if (!R.on || native()) return; const now = new Date(), [hh, mm] = (R.time || '20:00').split(':').map(Number);
    const key = now.toDateString(); if (get('remindShown', '') === key || now.getHours() * 60 + now.getMinutes() < hh * 60 + mm) return;
    const a = analyze(); if (a.tasks[0] && a.tasks[0].pri >= 9) return; put('remindShown', key);
    const body = a.tasks.slice(0, 2).map(t => t.t).join(' • ');
    try { if ('Notification' in window && Notification.permission === 'granted') { navigator.serviceWorker && navigator.serviceWorker.getRegistration ? navigator.serviceWorker.getRegistration().then(r => r ? r.showNotification('HSK 加油!', { body, icon: 'icons/icon-192.png', tag: 'hsk-remind' }) : new Notification('HSK 加油!', { body })) : new Notification('HSK 加油!', { body }); } } catch (e) {}
    const hc = $('#homeCoach'); if (hc) hc.classList.add('ping');
  }, 60000);
  function ics(time) {
    const [hh, mm] = time.split(':'), d = new Date(), p = n => String(n).padStart(2, '0');
    const dt = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${hh}${mm}00`, uid = 'hsk-' + Date.now() + '@misu60.github.io';
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//HSK Typing//BN', 'BEGIN:VEVENT', 'UID:' + uid, 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART:' + dt, 'DURATION:PT15M', 'RRULE:FREQ=DAILY',
      'SUMMARY:' + L('HSK চীনা শেখা (১৫ মিনিট)', 'HSK Chinese study (15 min)'), 'DESCRIPTION:' + L('আজকের শব্দ-লক্ষ্য আর রিভিউ', 'Daily target and reviews') + ' — https://misu60.github.io/hsk-typing/#coach', 'URL:https://misu60.github.io/hsk-typing/#coach',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:HSK 加油!', 'TRIGGER:-PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = 'hsk-reminder.ics'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  // ---------- দুর্বল শব্দের ঝটপট অনুশীলন ----------
  function drill(box, list) {
    const ap = A(); let i = 0, ok = 0;
    const next = () => { if (i >= list.length) { box.innerHTML = `<div class="plRes pass"><div class="zh plBig">棒!</div><b>${N(ok)}/${N(list.length)}</b><p>${L('দুর্বল শব্দগুলো আবার রিভিউ-তালিকায় ঠিকমতো বসানো হলো।', 'Your weak words are rescheduled in review.')}</p></div>`; return; }
      const w = ap.byH()[list[i]]; if (!w) { i++; return next(); }
      box.innerHTML = `<div class="plType"><div class="meta"><span>${N(i + 1)}/${N(list.length)}</span></div><div class="zh plBig">${esc(w[1])}</div><div id="cdAns" class="cdAns" hidden><div class="py">${ap.colorPy(w[2])}</div><div>${esc(EN() ? w[4] : w[5])}</div></div>
        <div class="bar" style="justify-content:center"><button class="btn pri" id="cdShow">${L('উত্তর দেখো', 'Show')}</button></div></div>`;
      ap.speak(w[1]);
      $('#cdShow').onclick = () => { $('#cdAns').hidden = false; $('#cdShow').parentNode.innerHTML = `<button class="btn" id="cdNo">✗ ${L('মনে ছিল না', 'Forgot')}</button><button class="btn pri" id="cdYes">✓ ${L('মনে ছিল', 'Knew it')}</button>`;
        $('#cdNo').onclick = () => { ap.grade(w[1], 2); i++; next(); }; $('#cdYes').onclick = () => { ap.grade(w[1], 4); ok++; i++; next(); }; };
    };
    next();
  }

  // ---------- ভাষা-সহায়ক ----------
  const FILL_BN = new Set(['চীনা', 'চাইনিজ', 'ভাষায়', 'ভাষাতে', 'ভাষার', 'কী', 'কি', 'কীভাবে', 'কিভাবে', 'বলে', 'বলা', 'হয়', 'বলব', 'বলবো', 'মানে', 'অর্থ', 'শব্দ', 'শব্দটা', 'শব্দটি', 'এর', 'what', 'is', 'the', 'in', 'chinese', 'mean', 'meaning', 'of', 'say', 'how', 'do', 'you', 'to', 'word', 'does']);
  const FILL_ZH = /用中文|中文|怎么说|是什么意思|什么意思|意思|是什么/g;
  function ask(q) {
    const out = $('#chAns'); if (!out || !window.LEX) return; const ap = A();
    q = String(q || '').slice(0, 200).trim(); if (!q) { out.innerHTML = ''; return; }
    let items = [];
    if (LEX.CJK.test(q.replace(FILL_ZH, ''))) { const z = (q.replace(FILL_ZH, ' ').match(/[\u3400-\u9fff]+/g) || []).join(''); items = LEX.segment(z).filter(s => s.h).map(s => s.w || { h: s.h, py: s.py, bn: '', en: '' }); }
    else { const toks = q.replace(FILL_ZH, ' ').replace(/[?？!।,."“”]/g, ' ').split(/\s+/).filter(Boolean), keep = toks.filter(t => !FILL_BN.has(t.toLowerCase()));
      const core = (keep.length ? keep : toks).join(' '); items = LEX.reverse(core, 3); if (!items.length && keep.length > 1) keep.forEach(k => items.push(...LEX.reverse(k, 2))); }
    const seen = new Set(); items = items.filter(e => !seen.has(e.h) && seen.add(e.h)).slice(0, 6);
    if (!items.length) { out.innerHTML = `<p class="keys">${L('এটার মিল পাইনি। একটা শব্দ দিয়ে জিজ্ঞেস করো, যেমন “পানি চীনা ভাষায় কী?” বা “学习 মানে কী?”', 'No match. Ask about one word, e.g. “water in Chinese?” or “学习 meaning?”')}</p>`; return; }
    const srs = ap.srs();
    out.innerHTML = items.map(e => { const ex = LEX.examples(e.h, 1)[0], st = srs[e.h] ? (srs[e.h].i >= 21 ? L('আয়ত্তে ✓', 'mastered ✓') : L('শিখছ', 'learning')) : L('নতুন', 'new');
      const tones = String(e.py || '').normalize('NFD').match(/[\u0304\u0301\u030c\u0300]/g) || [];
      return `<div class="chCard"><div class="chTop"><b class="zh" data-say="${esc(e.h)}">${esc(e.h)}</b><span class="py">${ap.colorPy(e.py || '?')}</span>${e.l ? `<em>HSK ${LVN(e.l)}</em>` : ''}<em>${st}</em></div>
        <div>${esc(mean(e) || L('(অর্থ জানা নেই)', '(meaning unknown)'))}</div>
        ${tones.length ? `<small class="keys">${L('টোন', 'Tones')}: ${tones.map(t => ({ '\u0304': L('১ (সমান উঁচু)', '1 (high level)'), '\u0301': L('২ (ওঠে)', '2 (rising)'), '\u030c': L('৩ (নামে-ওঠে)', '3 (dip)'), '\u0300': L('৪ (নামে)', '4 (falling)') })[t]).join(' · ')}</small>` : ''}
        ${ex ? `<div class="chEx"><span class="zh">${esc(ex.zh)}</span><small>${esc(EN() ? ex.en : ex.bn)}</small></div>` : ''}
        <div class="bar"><button class="btn sm" data-say="${esc(e.h)}">🔊</button>${ap.byH()[e.h] ? `<button class="btn sm" data-open="${esc(e.h)}">${L('বিস্তারিত', 'Details')}</button>` : ''}<button class="btn sm" data-add="${esc(e.h)}">⭐ ${L('জমা করো', 'Save')}</button></div></div>`; }).join('');
    out.querySelectorAll('[data-say]').forEach(b => b.onclick = () => ap.speak(b.dataset.say));
    out.querySelectorAll('[data-open]').forEach(b => b.onclick = () => ap.openWord(b.dataset.open));
    out.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { const e = items.find(x => x.h === b.dataset.add); LEX.addMy([{ h: e.h, py: e.py, bn: e.bn, en: e.en }], 'coach'); b.textContent = '✓'; b.disabled = true; ap.react(true, true); });
  }

  // ---------- পাতা ----------
  function taskHTML(t) { return `<${t.href ? `a href="${t.href}"` : `button data-act="${t.act}"`} class="chTask"><span>${t.ic}</span><div><b>${esc(t.t)}</b>${t.s ? `<small class="${t.act === 'weak' ? 'zh' : ''}">${esc(t.s)}</small>` : ''}</div><i>→</i></${t.href ? 'a' : 'button'}>`; }
  function show() {
    const v = $('#v-coach'); if (!v || !A()) return; const a = analyze(), R = get('remind', { on: false, time: '20:00' });
    const days = A().days(), wk = []; for (let k = 6; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); wk.push([d, Math.round(((days[key] || {}).sec || 0) / 60)]); }
    const mx = Math.max(15, ...wk.map(x => x[1]));
    const hr = new Date().getHours(), hi = hr < 5 ? L('অনেক রাত হলো', 'Late night') : hr < 12 ? L('সুপ্রভাত', 'Good morning') : hr < 17 ? L('শুভ দুপুর', 'Good afternoon') : L('শুভ সন্ধ্যা', 'Good evening');
    v.innerHTML = `<h1>${L('স্মার্ট কোচ', 'Smart coach')} <span class="zh" style="color:var(--red)">学习助手</span></h1>
      <p class="sub">${hi}! ${L('তোমার অগ্রগতি দেখে আজকের কাজ সাজিয়ে দিলাম — ওপর থেকে নিচে করো। সব হিসাব এই ফোনের ভেতরেই হয়।', 'I’ve lined up today’s work from your progress — go top to bottom. Everything is computed on this device.')}</p>
      <h2>${L('আজকের কাজ', 'Today')}</h2><div class="chTasks">${a.tasks.map(taskHTML).join('')}</div><div id="chDrill"></div>
      ${a.tips.length ? `<h2>${L('কোচের পরামর্শ', 'Coach’s tips')}</h2><div class="chTips">${a.tips.map((t, i) => `<div class="chTip"><span>${t.ic}</span><p>${esc(t.t)}</p>${t.act ? `<button class="btn sm pri" data-tip="${i}">${t.act === 'setN' ? L('ঠিক আছে, বদলাও', 'Apply') : L('হ্যাঁ, সেট করো', 'Yes, set it')}</button>` : ''}</div>`).join('')}</div>` : ''}
      <h2>${L('গত ৭ দিন (মিনিট)', 'Last 7 days (minutes)')}</h2>
      <div class="chWeek">${wk.map(([d, m]) => `<div><i style="height:${Math.round(100 * m / mx)}%"></i><b>${N(m)}</b><small>${d.toLocaleDateString(EN() ? 'en-GB' : 'bn-BD', { weekday: 'short' })}</small></div>`).join('')}</div>
      <h2>🗣 ${L('ভাষা-সহায়ক — যা খুশি জিজ্ঞেস করো', 'Language helper — ask anything')}</h2>
      <div class="chAsk"><input id="chQ" maxlength="200" placeholder="${L('যেমন: পানি চীনা ভাষায় কী?  ·  学习 মানে কী?  ·  thank you', 'e.g. water in Chinese?  ·  学习 meaning?  ·  ধন্যবাদ')}">${SR ? `<button class="btn" id="chMic" title="${L('বলে জিজ্ঞেস করো', 'Ask by voice')}">🎤</button>` : ''}<button class="btn pri" id="chGo">${L('খোঁজো', 'Ask')}</button></div>
      <div id="chAns"></div>
      <h2>⏰ ${L('রোজকার রিমাইন্ডার', 'Daily reminder')}</h2>
      <div class="card chRem"><label><input type="checkbox" id="chRon" ${R.on ? 'checked' : ''}> ${L('রোজ মনে করিয়ে দাও', 'Remind me daily')}</label><input type="time" id="chRt" value="${esc(R.time)}">
        ${native() ? '' : `<button class="btn sm" id="chIcs">📆 ${L('ফোনের ক্যালেন্ডারে যোগ করো', 'Add to phone calendar')}</button>`}<p class="keys" id="chRmsg"></p></div>`;
    v.querySelectorAll('[data-act="weak"]').forEach(b => b.onclick = () => { drill($('#chDrill'), a.weak); $('#chDrill').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    v.querySelectorAll('[data-tip]').forEach(b => b.onclick = async () => { const t = a.tips[+b.dataset.tip];
      if (t.act === 'setN' && window.PLAN) { PLAN.setN(t.v); b.textContent = '✓'; b.disabled = true; }
      if (t.act === 'remindAt') { const tm = String(Math.max(0, t.v)).padStart(2, '0') + ':00'; $('#chRt').value = tm; $('#chRon').checked = true; $('#chRmsg').textContent = await setRemind(true, tm); b.textContent = '✓'; b.disabled = true; } });
    const go = () => ask($('#chQ').value); $('#chGo').onclick = go; $('#chQ').onkeydown = e => { if (e.key === 'Enter') go(); };
    if (SR && $('#chMic')) $('#chMic').onclick = () => { try { const r = new SR(); r.lang = /[a-z]/i.test($('#chQ').value) ? 'en-US' : 'bn-BD'; r.interimResults = false; r.onresult = e => { $('#chQ').value = e.results[0][0].transcript.slice(0, 200); go(); }; r.start(); $('#chMic').classList.add('on'); r.onend = () => $('#chMic') && $('#chMic').classList.remove('on'); } catch (e) {} };
    $('#chRon').onchange = async () => { $('#chRmsg').textContent = await setRemind($('#chRon').checked, $('#chRt').value); };
    $('#chRt').onchange = async () => { if ($('#chRon').checked) $('#chRmsg').textContent = await setRemind(true, $('#chRt').value); };
    const ic = $('#chIcs'); if (ic) ic.onclick = () => ics($('#chRt').value || '20:00');
  }
  // হোমের ছোট কোচ-কার্ড
  function home() {
    const box = $('#homeCoach'); if (!box || !A()) return; const a = analyze(), t = a.tasks[0];
    box.innerHTML = `<a class="homeCoach" href="#coach"><span>🧠</span><div><small>${L('স্মার্ট কোচ', 'Smart coach')} · ${a.tasks[0].pri >= 9 ? L('সব শেষ', 'all done') : L(`আজ ${N(a.tasks.length)}টা কাজ`, `${a.tasks.length} things today`)}</small><b>${esc(t.t)}</b></div><i>→</i></a>`;
  }
  window.COACH = { home, analyze, ask };
  window.MORE_VIEWS = Object.assign(window.MORE_VIEWS || {}, { coach: show });
})();
