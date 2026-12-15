{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bnNum=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const LV=['','১','২','৩','৪','৫','৬','৭–৯'];
const LVS=()=>window.HSK_LEVELS||[1,2,3,4,5,6];
let W=[],S=[],byH={};
// ---------- storage ----------
const store={get(k,d){try{const v=localStorage.getItem('hsk_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('hsk_'+k,JSON.stringify(v))}catch(e){}}};
let srs=store.get('srs',{}), days=store.get('days',{}), notes=store.get('notes',{}), stars=store.get('stars',{}), opt=store.get('opt',{});
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNum=s=>Math.floor(new Date(s+'T00:00:00').getTime()/864e5);
const tday=()=>{const t=today();return days[t]||(days[t]={sec:0,xp:0,ok:0,bad:0,nw:0})};
function save(){store.set('srs',srs);store.set('days',days);store.set('notes',notes);store.set('stars',stars);store.set('opt',opt)}
// ---------- active time ----------
let lastAct=Date.now();
['keydown','click','touchstart'].forEach(e=>addEventListener(e,()=>lastAct=Date.now(),{passive:true}));
setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-lastAct<60000){tday().sec+=10;save();header()}},10000);
// ---------- SRS (SM-2) ----------
function grade(h,q){
  const c=srs[h]||{n:0,i:0,e:2.5,d:0,w:0,s:0};const td=dayNum(today());
  if(!srs[h]){tday().nw++}
  c.s++;
  if(q<3){c.n=0;c.i=1;c.w++}else{c.n++;c.i=c.n===1?1:c.n===2?3:Math.round(c.i*c.e*(q===3?.8:q===5?1.3:1))}
  c.e=Math.max(1.3,c.e+(0.1-(5-q)*(0.08+(5-q)*0.02)));
  c.d=td+c.i;srs[h]=c;
  const T=tday();if(q>=3){T.ok++;T.xp+=q===5?6:4}else T.bad++;
  save();header();
}
const nextI=(h,q)=>{const c=srs[h]||{n:0,i:0,e:2.5};if(q<3)return 1;const n=c.n+1;return n===1?1:n===2?3:Math.round(c.i*c.e*(q===3?.8:q===5?1.3:1))};
const isDue=h=>srs[h]&&srs[h].d<=dayNum(today());
const state=h=>!srs[h]?0:srs[h].i>=21?2:1;
// ---------- pinyin helpers ----------
const strip=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/u:/g,'v').replace(/ü/g,'v').replace(/[^a-z0-9v]/g,'');
const toneOf=s=>{const m=s.normalize('NFD').match(/[\u0304\u0301\u030c\u0300]/);return m?{'\u0304':1,'\u0301':2,'\u030c':3,'\u0300':4}[m[0]]:5};
function sylls(p){return p.split(/[\s,·'’-]+/).filter(Boolean)}
function colorPy(p){return sylls(p).map(s=>`<span class="t${toneOf(s)}">${esc(s)}</span>`).join(' ')}
function maskPy(p,mode){if(mode==2)return colorPy(p);if(mode==0)return '<span class="mask">'+sylls(p).map(s=>'_'.repeat(strip(s).length)).join(' ')+'</span>';
  return '<span class="mask">'+sylls(p).map(s=>{const t=strip(s);return t[0]+'·'.repeat(Math.max(0,t.length-1))}).join(' ')+'</span>'}
function pyMatch(input,w,tone){
  if(tone){const a=strip(input).replace(/u/g,'v'),t=strip(w[3]);return a===t.replace(/u/g,'v')||a===t.replace(/5/g,'').replace(/u/g,'v')}
  const a=strip(input),t=strip(w[2]);return a===t||a.replace(/v/g,'u')===t.replace(/v/g,'u')
}
const ENM=window.HSK_LANG==='en',MN=w=>ENM?w[4]:(w[5]||w[4]);
const enAlts=w=>w[4].split(';').map(s=>s.trim().replace(/[?!.]/g,'').replace(/^to /,'').replace(/\b(sb|sth)\b/g,'').replace(/\s+/g,' ').trim().toLowerCase()).filter(s=>s&&s.length<=28&&/^[a-z' -]+$/.test(s));
const enMain=w=>enAlts(w)[0]||'';
// ---------- audio ----------
function speak(text,lang,onend){try{return window.VOICE&&VOICE.speak(text,lang||'zh-CN',+(opt.rate||.85),onend)}catch(e){return false}}
function beep(ok,quiet){try{if(window.FX)FX.react(ok,{sound:opt.sfx!==false,voice:opt.voice!==false,quiet:!!quiet})}catch(e){}}
// ---------- header & home ----------
function streak(){let n=0,d=new Date();if(!(days[today()]&&(days[today()].ok+days[today()].bad)))d.setDate(d.getDate()-1);
  for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(days[k]&&(days[k].ok+days[k].bad)>0){n++;d.setDate(d.getDate()-1)}else break}return n}
const totalXP=()=>Object.values(days).reduce((a,d)=>a+(d.xp||0),0);
const level=()=>Math.floor(Math.sqrt(totalXP()/60))+1;
function header(){$('#hStreak').textContent=bnNum(streak());$('#hMin').textContent=bnNum(Math.round(tday().sec/60));$('#hLv').textContent=bnNum(level())}
function home(){
  const L=Object.keys(srs).length,M=W.filter(w=>state(w[1])===2).length,T=tday();
  $('#kLearned').textContent=bnNum(L);$('#kMastered').textContent=bnNum(M);$('#kXP').textContent=bnNum(totalXP());
  $('#kAcc').textContent=T.ok+T.bad?bnNum(Math.round(100*T.ok/(T.ok+T.bad)))+'%':'–';
  $('#dueN').textContent=bnNum(W.filter(w=>isDue(w[1])).length);
  $('#lvBars').innerHTML=LVS().map(l=>{const ws=W.filter(w=>w[0]===l),m=ws.filter(w=>state(w[1])===2).length,s=ws.filter(w=>state(w[1])===1).length;
    return `<div class="lv"><span>HSK ${LV[l]}</span><div class="tr"><i style="width:${100*m/ws.length}%;background:var(--ok)"></i><i style="width:${100*s/ws.length}%;background:var(--gold)"></i></div><small>${bnNum(m+s)}/${bnNum(ws.length)}</small></div>`}).join('');
  try{window.COACH&&COACH.home()}catch(e){}
  try{const P=window.PLAN&&PLAN.summary();if(P&&P.of){$('#homePlan').innerHTML=`<a class="homePlan ${P.doneToday?'ok':''}" href="#plan"><span class="zh">每日</span><b>${P.doneToday?'আজকের শব্দ-লক্ষ্য পূরণ ✓':'আজকের লক্ষ্য: দিন '+bnNum(P.day)+' — '+bnNum(P.n)+'টা নতুন শব্দ'}</b><small>HSK ${window.HSK_VER===3?'৩.০':'২.০'} · লেভেল ${LV[P.l]} · ${bnNum(Math.min(P.day,P.of))}/${bnNum(P.of)} দিন</small><i>→</i></a>`}}catch(e){}
  const g=+(opt.goal||20);$('#goalSel').value=g;$('#goalBar').style.width=Math.min(100,100*(T.ok)/g)+'%';$('#goalTxt').textContent=bnNum(T.ok)+' / '+bnNum(g)+' সঠিক উত্তর';
  const cells=[];for(let i=29;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const n=days[k]?days[k].ok+days[k].bad:0;
    cells.push(`<i title="${k}: ${n}" style="${n?`background:var(--red);opacity:${Math.min(1,.25+n/60)}`:''}"></i>`)}$('#heat').innerHTML=cells.join('');header()}
$('#goalSel').onchange=e=>{opt.goal=+e.target.value;save();home()};
// ---------- level selects ----------
function fillLevels(sel,all){sel.innerHTML=(all?'<option value="0">সব লেভেল</option>':'')+LVS().map(l=>`<option value="${l}">HSK ${LV[l]}</option>`).join('')}
// ---------- typing ----------
let T={mode:'zh',list:[],i:0,miss:[],ok:0,bad:0,tries:0,start:0,done:false,show:1};
const LESSON=20;
function lessonsFor(l){const ws=W.filter(w=>w[0]===l);const n=Math.ceil(ws.length/LESSON);
  return ['<option value="smart">স্মার্ট: বাকি রিভিউ + নতুন</option>'].concat(Array.from({length:n},(_,i)=>{const sl=ws.slice(i*LESSON,i*LESSON+LESSON),d=sl.filter(w=>srs[w[1]]).length;return `<option value="${i}">পাঠ ${bnNum(i+1)} (${esc(sl[0][1])}…) ${d===sl.length?'✓':d?bnNum(d)+'/'+bnNum(sl.length):''}</option>`})).join('')}
function typeSetup(mode){
  T.mode=mode;const zh=mode==='zh';
  $('#tTitle').textContent=zh?'চাইনিজ টাইপিং':'ইংলিশ টাইপিং';
  $('#tSub').textContent=zh?'অক্ষর দেখে পিনইন টাইপ করো। টোন চিহ্ন লাগবে না; ü-এর জায়গায় v লিখতে পারো।':'বাংলা অর্থ ও চীনা শব্দ দেখে (বা শুনে) ইংরেজি শব্দটি লেখো। একাধিক সঠিক উত্তর গ্রহণ করা হয়।';
  $('#toneWrap').style.display=zh?'flex':'none';
  const l=+(opt['tl_'+mode]||1);$('#tLevel').value=l;$('#tLesson').innerHTML=lessonsFor(l);$('#tLesson').value=opt['ts_'+mode+l]??'smart';
  T.show=+(opt.show??1);$$('#tShow button').forEach(b=>b.classList.toggle('on',+b.dataset.v===T.show));
  startTyping();
}
function startTyping(){
  const l=+$('#tLevel').value,ls=$('#tLesson').value;let ws=W.filter(w=>w[0]===l);
  if(T.mode==='en')ws=ws.filter(w=>enMain(w));
  let list;
  if(ls==='smart'){const due=ws.filter(w=>isDue(w[1])),nw=ws.filter(w=>!srs[w[1]]).slice(0,10);list=due.slice(0,15).concat(nw);if(!list.length)list=ws.slice(0,LESSON)}
  else list=W.filter(w=>w[0]===l).slice(+ls*LESSON,+ls*LESSON+LESSON).filter(w=>T.mode==='zh'||enMain(w));
  if($('#optShuf').checked||ls==='smart')list=list.slice().sort(()=>Math.random()-.5);
  Object.assign(T,{list,i:0,miss:[],ok:0,bad:0,tries:0,start:Date.now(),done:false});if(window.FX)FX.reset();renderTyping();
}
function renderTyping(){
  const w=T.list[T.i];$('#tIn').className='';$('#tIn').value='';$('#tFb').textContent='';$('#tFb').className='fb';T.tries=0;T.hint=0;
  $('#tBar').style.width=(100*T.i/Math.max(1,T.list.length))+'%';$('#tPos').textContent=bnNum(Math.min(T.i+1,T.list.length))+' / '+bnNum(T.list.length);
  $('#sOk').textContent=bnNum(T.ok);$('#sBad').textContent=bnNum(T.bad);
  const mins=(Date.now()-T.start)/60000;$('#sSpd').textContent=T.ok&&mins>.1?bnNum(Math.round(T.ok/mins))+' শব্দ/মিনিট':'–';
  $('#tMiss').innerHTML=T.miss.length?T.miss.map(m=>`<span class="zh" style="font-size:18px">${esc(m[1])}</span> ${esc(T.mode==='zh'?m[2]:enMain(m))}`).join('<br>'):'এখনো কোনো ভুল নেই';
  if(!w){T.done=true;const qt=T.list.length&&window.FX?FX.finish({sound:opt.sfx!==false}):null;$('#tStage').innerHTML=`<div style="grid-column:1/-1;text-align:center;padding:20px"><div class="zh" style="font-size:56px;color:var(--red)">完成!</div><p class="bn">পাঠ শেষ! সঠিক ${bnNum(T.ok)}, ভুল ${bnNum(T.bad)}</p>${qt?`<div class="ex" style="display:inline-block;text-align:left;margin:6px 0 12px"><div class="zh" style="font-size:22px">${esc(qt[0])}</div><div class="en">${esc(qt[1])}</div><div>${esc(qt[2])}</div></div>`:''}<p class="en">${T.miss.length?'ভুল শব্দগুলো কাল রিভিউতে আবার আসবে।':'দারুণ, একটিও ভুল নেই!'}</p><button class="btn pri" id="tAgain">পরের পাঠ</button> <button class="btn" id="tRetry">ভুলগুলো আবার</button></div>`;
    $('#tAgain').onclick=()=>{const s=$('#tLesson');if(s.value!=='smart'&&s.selectedIndex<s.options.length-1)s.selectedIndex++;opt['ts_'+T.mode+$('#tLevel').value]=s.value;save();startTyping();$('#tIn').focus()};
    $('#tRetry').onclick=()=>{if(!T.miss.length)return;Object.assign(T,{list:T.miss.slice(),i:0,miss:[],ok:0,bad:0,done:false});renderTyping();$('#tIn').focus()};home();return}
  const long=[...w[1]].length>2,chars=[...w[1]].map(c=>`<span class="zh">${esc(c)}</span>`).join('');
  if(T.mode==='zh'){
    $('#tStage').innerHTML=`<div class="tzg ${long?'long':''}">${chars}</div><div><div class="py" id="tPy">${maskPy(w[2],T.show)}</div>${ENM?'':`<div class="bn">${esc(w[5])}</div>`}<div class="en">${esc(w[4])}</div>${notes[w[1]]?`<div class="keys">📝 ${esc(notes[w[1]])}</div>`:''}</div>`;
    if(opt.auto!==false)speak(w[1]);
  }else{
    const m=enMain(w);const shown=T.show==2?m:T.show==1?m[0]+m.slice(1).replace(/[a-z]/g,'·'):m.replace(/[a-z]/g,'_');
    $('#tStage').innerHTML=`<div class="tzg ${long?'long':''}">${chars}</div><div>${ENM?'':`<div class="bn" style="font-size:26px">${esc(w[5])}</div>`}<div class="py" style="font-size:18px">${colorPy(w[2])}</div><div class="bigword" id="tPy" style="letter-spacing:2px;color:var(--mute)">${esc(shown)}</div></div>`;
    if(opt.auto!==false)speak(m,'en-US');
  }
}
function submitTyping(){
  if(T.done)return;const w=T.list[T.i];if(!w)return;const v=$('#tIn').value.trim();
  if($('#tIn').classList.contains('ok')||T.revealed){T.revealed=false;T.i++;renderTyping();return}
  if(!v)return;
  const right=T.mode==='zh'?pyMatch(v,w,$('#tTone').checked):enAlts(w).includes(v.toLowerCase().replace(/^to /,'').replace(/\s+/g,' '));
  if(right){$('#tIn').className='ok';beep(true);T.ok++;grade(w[1],T.tries?3:T.hint?4:5);
    $('#tPy').innerHTML=T.mode==='zh'?colorPy(w[2]):esc(enMain(w));$('#tFb').className='fb ok';$('#tFb').textContent=['চমৎকার!','ঠিক আছে!','দারুণ!','একদম ঠিক!'][Math.random()*4|0]+(T.tries?' (দ্বিতীয় চেষ্টায়)':'');
    if(T.mode==='zh'&&opt.auto!==false)speak(w[1]);
    clearTimeout(T.tm);T.tm=setTimeout(()=>{if($('#tIn').classList.contains('ok')&&T.list[T.i]===w){T.i++;renderTyping()}},900)}
  else{T.tries++;$('#tIn').className='';void $('#tIn').offsetWidth;$('#tIn').className='bad';beep(false);
    if(T.tries>=2)reveal(w);else{$('#tFb').className='fb bad';$('#tFb').textContent='আবার চেষ্টা করো ('+(T.mode==='zh'?'প্রথম অক্ষর: '+strip(w[2])[0]:'অক্ষর সংখ্যা: '+bnNum(enMain(w).length))+')'}}
}
function reveal(w){T.bad++;if(!T.miss.includes(w))T.miss.push(w);grade(w[1],0);T.revealed=true;
  $('#tPy').innerHTML=T.mode==='zh'?colorPy(w[2]):esc(enMain(w));$('#tFb').className='fb bad';$('#tFb').innerHTML='সঠিক উত্তর: <b>'+esc(T.mode==='zh'?w[2]+'  ('+strip(w[2])+')':enAlts(w).join(' / '))+'</b> — Enter চাপো';speak(T.mode==='zh'?w[1]:enMain(w),T.mode==='zh'?'zh-CN':'en-US')}
$('#tForm').onsubmit=e=>{e.preventDefault();submitTyping()};
$('#tLevel').onchange=()=>{const l=$('#tLevel').value;opt['tl_'+T.mode]=l;save();$('#tLesson').innerHTML=lessonsFor(+l);$('#tLesson').value=opt['ts_'+T.mode+l]??'smart';startTyping()};
$('#tLesson').onchange=()=>{opt['ts_'+T.mode+$('#tLevel').value]=$('#tLesson').value;save();startTyping()};
$('#tShow').onclick=e=>{const b=e.target.closest('button');if(!b)return;T.show=+b.dataset.v;opt.show=T.show;save();$$('#tShow button').forEach(x=>x.classList.toggle('on',x===b));if(!T.done)renderTyping()};
$('#tSpeak').onclick=()=>{const w=T.list[T.i];if(w)T.mode==='zh'?speak(w[1]):speak(enMain(w),'en-US')};
$('#tHint').onclick=()=>{const w=T.list[T.i];if(!w)return;T.hint=(T.hint||0)+1;const a=T.mode==='zh'?strip(w[2]):enMain(w);$('#tFb').className='fb';$('#tFb').textContent='ইঙ্গিত: '+a.slice(0,Math.min(a.length-1,T.hint+1))+'…';$('#tIn').focus()};
$('#tSkip').onclick=()=>{const w=T.list[T.i];if(w&&!T.revealed&&!$('#tIn').classList.contains('ok'))reveal(w);$('#tIn').focus()};
$('#tInfo').onclick=()=>{const w=T.list[T.i];if(w)openWord(w[1])};
['optAuto','optSfx','optShuf','optVoice'].forEach(id=>{const k={optAuto:'auto',optSfx:'sfx',optShuf:'shuf',optVoice:'voice'}[id];if(opt[k]!==undefined)$('#'+id).checked=opt[k];$('#'+id).onchange=e=>{opt[k]=e.target.checked;save()}});
const vol=$('#optVol');vol.value=opt.vol??90;if(window.FX)FX.setVolume(vol.value/100);vol.oninput=()=>{opt.vol=+vol.value;save();if(window.FX)FX.setVolume(vol.value/100)};vol.onchange=()=>window.FX&&FX.play('good');
function voiceStatus(){const el=$('#vStat');if(!el)return;if(!window.VOICE||!VOICE.supported()){el.innerHTML='<b style="color:var(--red)">এই ব্রাউজারে উচ্চারণ (Text-to-Speech) নেই।</b> Chrome বা Safari-তে খোলো।';return}
  const zh=VOICE.zhVoice(),en=VOICE.enVoice();
  el.innerHTML=(zh?'চীনা ভয়েস: <b style="color:var(--ok)">'+esc(zh)+'</b>':'<b style="color:var(--red)">চীনা ভয়েস পাওয়া যায়নি।</b> Android: Settings → Google Text-to-speech → ভাষা ইনস্টল → Chinese (Mandarin)। iPhone: Settings → Accessibility → Spoken Content → Voices → Chinese। কম্পিউটারে Chrome/Edge-এ সাধারণত থাকে।')+'<br>ইংরেজি ভয়েস: '+(en?esc(en):'নেই')}
setTimeout(voiceStatus,600);setTimeout(voiceStatus,2500);
$('#sndBtn').onclick=()=>{if(window.FX)FX.react(true,{sound:true,voice:false});setTimeout(()=>speak('你好，加油！'),700);setTimeout(voiceStatus,1200);if(window.VOICE&&!VOICE.zhVoice())setTimeout(()=>{location.hash='pinyin';setTimeout(()=>$('#vStat').scrollIntoView({block:'center'}),300)},1500)};
$('#vTest').onclick=()=>{speak('你好，加油！');setTimeout(voiceStatus,300)};
$$('[data-fx]').forEach(b=>b.onclick=()=>window.FX&&FX.test(b.dataset.fx));
$('#optRate').value=opt.rate||'.85';$('#optRate').onchange=e=>{opt.rate=e.target.value;save()};
addEventListener('keydown',e=>{
  const v=location.hash.slice(1);
  if((v==='pinyin'||v==='english')&&e.ctrlKey&&(e.key==='j'||e.key==='k')){e.preventDefault();(e.key==='j'?$('#tSpeak'):$('#tHint')).click()}
  if((v==='pinyin'||v==='english')&&e.key==='Enter'&&T.done&&document.activeElement===$('#tIn')){e.preventDefault();$('#tAgain')&&$('#tAgain').click()}
  if(v==='review'&&!e.ctrlKey&&document.activeElement.tagName!=='SELECT'){if(e.key===' '){e.preventDefault();flip()}else if(R.flipped&&'1234'.includes(e.key))rate([0,3,4,5][+e.key-1])}
  if(v==='quiz'&&'1234'.includes(e.key)){const b=$$('#qBox .opt')[+e.key-1];if(b)b.click()}
});
// ---------- review ----------
let R={q:[],flipped:false,dir:'zh'};
function startReview(){const src=$('#rSrc').value;let q;
  if(src==='due')q=W.filter(w=>isDue(w[1]));else if(src==='bad')q=W.filter(w=>srs[w[1]]&&(srs[w[1]].w>0||srs[w[1]].e<2.2));else q=W.filter(w=>stars[w[1]]);
  R.q=q.sort(()=>Math.random()-.5);R.flipped=false;showCard()}
function showCard(){const w=R.q[0];$('#rRate').hidden=true;R.flipped=false;
  $('#rLeft').textContent='বাকি: '+bnNum(R.q.length);
  if(!w){$('#rCard').innerHTML=`<div><div class="zh" style="font-size:52px;color:var(--ok)">好!</div><p class="bn">এই মুহূর্তে রিভিউ করার মতো কিছু নেই।</p><p class="en">নতুন শব্দ শিখতে টাইপিং-এ যাও, বা উপরে “শুধু ভুল/কঠিন শব্দ” বেছে নাও।</p></div>`;return}
  $('#rCard').innerHTML=R.dir==='zh'?`<div><div class="zh" style="font-size:clamp(56px,14vw,96px);font-weight:600">${esc(w[1])}</div><p class="keys">চাপ দিয়ে বা Space দিয়ে উল্টাও</p></div>`
    :`<div>${ENM?'':`<div class="bn" style="font-size:30px">${esc(w[5])}</div>`}<div class="en"${ENM?' style="font-size:26px"':''}>${esc(w[4])}</div><p class="keys">চাইনিজ শব্দটা মনে করো, তারপর উল্টাও</p></div>`;
  if(R.dir==='zh'&&opt.auto!==false)speak(w[1])}
function flip(){const w=R.q[0];if(!w||R.flipped)return;R.flipped=true;
  $('#rCard').innerHTML=`<div><div class="zh" style="font-size:clamp(48px,12vw,80px);font-weight:600">${esc(w[1])}</div><div class="py">${colorPy(w[2])}</div>${ENM?'':`<div class="bn">${esc(w[5])}</div>`}<div class="en">${esc(w[4])}</div>${notes[w[1]]?`<p class="keys">📝 ${esc(notes[w[1]])}</p>`:''}</div>`;
  [3,4,5].forEach(q=>$('#rI'+q).textContent=bnNum(nextI(w[1],q))+' দিন পর');$('#rRate').hidden=false;speak(w[1])}
function rate(q){const w=R.q.shift();if(!w)return;grade(w[1],q);if(q<3)R.q.splice(Math.min(R.q.length,4),0,w);beep(q>=3,true);showCard()}
$('#rCard').onclick=flip;$('#rRate').onclick=e=>{const b=e.target.closest('button');if(b)rate(+b.dataset.q)};
$('#rDir').onclick=e=>{const b=e.target.closest('button');if(!b)return;R.dir=b.dataset.v;$$('#rDir button').forEach(x=>x.classList.toggle('on',x===b));showCard()};
$('#rSrc').onchange=startReview;$('#rSpeak').onclick=()=>{if(R.q[0])speak(R.q[0][1])};
// ---------- quiz ----------
let Q={};
function startQuiz(){const l=+$('#qLevel').value;let pool=W.filter(w=>w[0]===l);const seen=pool.filter(w=>srs[w[1]]);
  if($('#qPool').value==='seen'&&seen.length>=4)pool=seen;
  const qs=pool.slice().sort(()=>Math.random()-.5).slice(0,10).map(w=>{const t=Math.random()*3|0;
    const others=W.filter(x=>x[0]===l&&x[1]!==w[1]&&MN(x)!==MN(w)).sort(()=>Math.random()-.5).slice(0,3);return{w,t,opts:[w,...others].sort(()=>Math.random()-.5)}});
  Q={qs,i:0,score:0};renderQ()}
function renderQ(){const q=Q.qs[Q.i];if(!q){$('#qBox').innerHTML=`<div class="empty"><div class="zh" style="font-size:48px;color:var(--red)">${bnNum(Q.score)}/${bnNum(Q.qs.length)}</div><p>${Q.score>=8?'অসাধারণ!':Q.score>=5?'ভালো হয়েছে, ভুলগুলো রিভিউতে আসবে।':'চিন্তা নেই — টাইপিং দিয়ে আরেকবার শব্দগুলো ঝালিয়ে নাও।'}</p><button class="btn pri" id="qAgain">আবার</button></div>`;$('#qAgain').onclick=startQuiz;return}
  const w=q.w,ask=q.t===0?`<div class="zh" style="font-size:64px">${esc(w[1])}</div><p class="en">এর বাংলা অর্থ কোনটি?</p>`:q.t===1?`<div class="bn" style="font-size:28px">${esc(MN(w))}</div><p class="en">কোন চাইনিজ শব্দ?</p>`:`<button class="btn pri" id="qPlay" style="font-size:22px;min-height:64px;padding:0 30px">🔊 শোনো</button><p class="en">শুনে সঠিক শব্দটি বেছে নাও</p>`;
  $('#qBox').innerHTML=`<div class="meta"><span>প্রশ্ন ${bnNum(Q.i+1)}/${bnNum(Q.qs.length)}</span><span>স্কোর ${bnNum(Q.score)}</span></div><div style="text-align:center;margin-top:10px">${ask}</div><div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}"><kbd>${i+1}</kbd> ${q.t===0?esc(MN(o)):`<span class="zh" style="font-size:24px">${esc(o[1])}</span>${q.t===2?' <span class="en">'+esc(MN(o))+'</span>':''}`}</button>`).join('')}</div><div class="fb" id="qFb"></div>`;
  if(q.t===2){speak(w[1]);$('#qPlay').onclick=()=>speak(w[1])}
  $$('#qBox .opt').forEach(b=>b.onclick=()=>{if(q.answered)return;q.answered=true;const o=q.opts[+b.dataset.i],ok=o===w;
    $$('#qBox .opt').forEach((x,i)=>{if(q.opts[i]===w)x.classList.add('ok')});if(!ok)b.classList.add('bad');
    if(ok)Q.score++;beep(ok);grade(w[1],ok?4:0);
    $('#qFb').innerHTML=`<span class="zh">${esc(w[1])}</span> ${colorPy(w[2]).replace(/<span/g,'<span style="font-weight:600"')} — ${esc(MN(w))}`;
    if(q.t!==2)speak(w[1]);setTimeout(()=>{Q.i++;renderQ()},ok?1100:2200)})}
$('#qStart').onclick=startQuiz;
// ---------- sentences ----------
let SS={mode:'dict',lang:'zh',i:0,list:[]};
function startSent(){const l=+$('#sLevel').value;SS.list=S.filter(s=>!l||s[0]===l||(l===7&&s[0]===6)).sort(()=>Math.random()-.5);SS.i=0;renderSent()}
const sText=s=>SS.lang==='zh'?s[1].join(''):s[3].join(' ');
function sentHead(s){return `<div class="meta"><span>বাক্য ${bnNum(SS.i+1)}/${bnNum(SS.list.length)} · HSK ${LV[s[0]]}</span><button class="btn sm" id="sPlay">🔊 শোনো</button></div>`}
function renderSent(){const s=SS.list[SS.i];if(!s){$('#sBox').innerHTML='<div class="empty">এই লেভেলে বাক্য নেই</div>';return}
  const L=SS.lang,say=()=>speak(sText(s),L==='zh'?'zh-CN':'en-US');let h=sentHead(s);
  if(SS.mode==='dict'){
    h+=`<p class="bn" style="margin-top:14px">${esc(ENM?(L==='zh'?s[3].join(' '):''):s[4])}</p><p class="keys">${L==='zh'?'বাক্যটা শুনে পুরো পিনইন টাইপ করো (টোন ছাড়া, স্পেস লাগবে না)':'বাক্যটা শুনে পুরো ইংরেজি বাক্য টাইপ করো'}</p>
    <form class="answer" id="sF"><input type="text" id="sIn" autocomplete="off" spellcheck="false" autocapitalize="off"><button class="btn pri">জমা</button></form><div class="fb" id="sFb"></div>`;
  }else if(SS.mode==='order'){
    const parts=(L==='zh'?s[1].map((c,i)=>({c,p:s[2][i],i})):s[3].map((c,i)=>({c,i}))).sort(()=>Math.random()-.5);
    h+=`<p class="bn" style="margin-top:14px">${esc(ENM?(L==='zh'?s[3].join(' '):''):s[4])}</p><p class="keys">খণ্ডগুলো সঠিক ক্রমে চাপো</p><div class="chips" id="sOut"></div><div class="chips" id="sPool" style="border-style:solid">${parts.map(o=>`<button class="chip ${L==='zh'?'zh':''}" data-i="${o.i}">${o.p!==undefined?`<small>${esc(o.p)}</small>`:''}${esc(o.c)}</button>`).join('')}</div><div class="bar" style="margin-top:10px"><button class="btn sm" id="sUndo">শেষটা সরাও</button></div><div class="fb" id="sFb"></div>`;
  }else{
    const arr=L==='zh'?s[1]:s[3];const cand=arr.map((c,i)=>i).filter(i=>arr[i].replace(/[，,。.?？!]/g,'').length>(L==='zh'?1:2));SS.b=cand.length?cand[Math.random()*cand.length|0]:0;
    h+=`<div class="sent ${L==='zh'?'zh':''}" style="margin-top:14px">${arr.map((c,i)=>i===SS.b?'<span class="blank">?</span>':esc(c)).join(L==='zh'?'':' ')}</div>${L==='zh'?`<div class="py" style="font-size:16px;color:var(--mute)">${s[2].map((p,i)=>i===SS.b?'____':esc(p)).join(' ')}</div>`:''}<p class="bn">${esc(s[4])}</p>
    <p class="keys">${L==='zh'?'হারানো অংশের পিনইন টাইপ করো':'হারানো শব্দগুলো টাইপ করো'}</p><form class="answer" id="sF"><input type="text" id="sIn" autocomplete="off" spellcheck="false" autocapitalize="off"><button class="btn pri">জমা</button></form><div class="fb" id="sFb"></div>`;
  }
  h+=`<div class="bar" style="margin-top:12px"><button class="btn sm" id="sShow">উত্তর দেখাও</button><button class="btn sm" id="sNext">পরের বাক্য →</button></div><div id="sAns"></div>`;
  $('#sBox').innerHTML=h;$('#sPlay').onclick=say;say();
  const full=()=>`<div class="ex"><div class="zh" style="font-size:22px">${esc(s[1].join(''))}</div><div class="py" style="font-size:16px">${s[2].map(colorPy).join(' ')}</div><div>${esc(s[3].join(' '))}</div><div class="bn" style="font-size:16px">${esc(s[4])}</div><div class="keys">খণ্ড: ${s[1].map(esc).join(' / ')}</div></div>`;
  const done=ok=>{$('#sFb').className='fb '+(ok?'ok':'bad');$('#sFb').textContent=ok?'সঠিক! দারুণ।':'পুরোপুরি মেলেনি — নিচে দেখো।';beep(ok);$('#sAns').innerHTML=full();const T0=tday();ok?(T0.ok++,T0.xp+=8):T0.bad++;save();header();say()};
  $('#sShow').onclick=()=>{$('#sAns').innerHTML=full()};$('#sNext').onclick=()=>{SS.i=(SS.i+1)%SS.list.length;renderSent()};
  if(SS.mode==='order'){const out=[];const check=()=>{if(out.length===(L==='zh'?s[1]:s[3]).length)done(out.every((v,i)=>v===i))};
    $('#sPool').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;out.push(+b.dataset.i);b.classList.add('used');const cl=b.cloneNode(true);cl.classList.remove('used');$('#sOut').appendChild(cl);check()};
    $('#sUndo').onclick=()=>{const i=out.pop();if(i===undefined)return;$('#sOut').lastElementChild.remove();$(`#sPool .chip[data-i="${i}"]`).classList.remove('used');$('#sFb').textContent=''};
  }else{$('#sIn').focus();$('#sF').onsubmit=e=>{e.preventDefault();const v=$('#sIn').value;if(!v.trim())return;let ok;
    const norm=x=>x.toLowerCase().replace(/[^a-z' ]/g,'').replace(/\s+/g,' ').trim();
    if(SS.mode==='dict')ok=L==='zh'?strip(v)===strip(s[2].join('')):norm(v)===norm(s[3].join(' '));
    else ok=L==='zh'?strip(v)===strip(s[2][SS.b]):norm(v)===norm(s[3][SS.b]);
    done(ok)}}
}
function segInit(id,key){$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;SS[key]=b.dataset.v;$$(id+' button').forEach(x=>x.classList.toggle('on',x===b));renderSent()}}
segInit('#sMode','mode');segInit('#sLang','lang');$('#sLevel').onchange=startSent;
// ---------- dictionary ----------
let D={n:60,res:[]};
function searchWords(){const q=$('#wQ').value.trim().toLowerCase(),l=+$('#wLevel').value,f=$('#wFilt').value,qs=strip(q);
  D.res=W.filter(w=>(!l||w[0]===l)&&(!f||(f==='new'&&!srs[w[1]])||(f==='learn'&&srs[w[1]])||(f==='bad'&&srs[w[1]]&&srs[w[1]].w)||(f==='star'&&stars[w[1]]))
    &&(!q||w[1].includes(q)||w[5].includes(q)||w[4].toLowerCase().includes(q)||(qs&&strip(w[2]).startsWith(qs))));
  D.n=60;renderWords()}
function renderWords(){$('#wCount').textContent=bnNum(D.res.length)+'টি শব্দ';
  $('#wBody').innerHTML=D.res.slice(0,D.n).map(w=>{const c=srs[w[1]];return `<tr data-h="${esc(w[1])}"><td class="zh"><span class="dot ${c&&c.w&&c.i<3?'bad':c?'s'+state(w[1]):''}"></span>${esc(w[1])}${stars[w[1]]?' ★':''}</td><td class="py" style="font-size:16px">${colorPy(w[2])}</td><td>${esc(MN(w))}</td><td class="hide en">${esc(w[4])}</td><td><span class="lvtag">${LV[w[0]]}</span></td></tr>`}).join('')||'<tr><td colspan="5" class="empty">কিছু পাওয়া যায়নি</td></tr>';
  $('#wMore').style.display=D.res.length>D.n?'':'none'}
let st;$('#wQ').oninput=()=>{clearTimeout(st);st=setTimeout(searchWords,150)};$('#wLevel').onchange=searchWords;$('#wFilt').onchange=searchWords;
$('#wMore').onclick=()=>{D.n+=120;renderWords()};
$('#wBody').onclick=e=>{const r=e.target.closest('tr[data-h]');if(r)openWord(r.dataset.h)};
function openWord(h){const w=byH[h];if(!w)return;const c=srs[h];
  const fam=W.filter(x=>x[1]!==h&&[...h].some(ch=>x[1].includes(ch))).sort((a,b)=>a[0]-b[0]).slice(0,24);
  const ex=S.filter(s=>s[1].join('').includes(h)).slice(0,3);
  const chars=[...h].map(ch=>{const one=byH[ch];return one&&h.length>1?`<span class="lvtag" style="font-size:14px">${esc(ch)} = ${esc(one[5])}</span>`:''}).filter(Boolean).join(' ');
  $('#dlgBody').innerHTML=`<div class="meta"><span class="lvtag">HSK ${LV[w[0]]}</span><button class="btn sm" id="dX">বন্ধ ✕</button></div>
  <div class="stage" style="margin-top:10px"><div class="tzg ${[...h].length>2?'long':''}">${[...h].map(ch=>`<span class="zh">${esc(ch)}</span>`).join('')}</div><div><div class="py">${colorPy(w[2])}</div>${ENM?'':`<div class="bn">${esc(w[5])}</div>`}<div class="en">${esc(w[4])}</div><div class="keys">মূল অংশ (radical): <span class="zh">${esc(w[6])}</span> · টোন নম্বর: ${esc(w[3])}</div></div></div>
  <div class="bar" style="margin-top:12px"><button class="btn sm" id="dSay">🔊 শোনো</button><button class="btn sm" id="dStar">${stars[h]?'★ তারকা সরাও':'☆ তারকা দাও'}</button><span class="keys" style="margin:0">${c?`রিভিউ: ${c.d<=dayNum(today())?'আজ':bnNum(c.d-dayNum(today()))+' দিন পর'} · দেখা ${bnNum(c.s)} বার · ভুল ${bnNum(c.w)} বার`:'এখনো শেখা হয়নি'}</span></div>
  ${chars?`<h2 style="font-size:17px">প্রতিটি অক্ষর</h2><div class="fam">${chars}</div>`:''}
  <h2 style="font-size:17px">মনে রাখার কৌশল (নিজের ভাষায়)</h2><textarea id="dNote" rows="2" style="width:100%" placeholder="যেমন: 休 = 人 + 木 → মানুষ গাছের নিচে বিশ্রাম নিচ্ছে">${esc(notes[h]||'')}</textarea>
  ${ex.length?`<h2 style="font-size:17px">উদাহরণ বাক্য</h2>${ex.map(s=>`<div class="ex"><div class="zh" style="font-size:19px">${esc(s[1].join(''))}</div><div class="en">${esc(s[2].join(' '))}</div><div>${esc(s[4])}</div></div>`).join('')}`:''}
  ${fam.length?`<h2 style="font-size:17px">শব্দ-পরিবার (একই অক্ষর আছে)</h2><div class="fam">${fam.map(x=>`<button data-h="${esc(x[1])}"><span class="zh">${esc(x[1])}</span> <small>${esc(x[5])}</small></button>`).join('')}</div>`:''}`;
  const d=$('#dlg');if(!d.open)d.showModal();speak(h);
  $('#dX').onclick=()=>d.close();$('#dSay').onclick=()=>speak(h);
  $('#dStar').onclick=()=>{stars[h]?delete stars[h]:stars[h]=1;save();openWord(h);renderWords()};
  $('#dNote').oninput=e=>{const v=e.target.value.trim();v?notes[h]=v:delete notes[h];save()};
  $$('#dlgBody .fam button[data-h]').forEach(b=>b.onclick=()=>openWord(b.dataset.h))}
$('#dlg').onclick=e=>{if(e.target===$('#dlg'))$('#dlg').close()};
// ---------- router ----------
function route(){let v=location.hash.slice(1)||'home';const LV2=['sounds','grammar','stories','methods'],EX=window.EXTRA?EXTRA.views:[],MV=Object.keys(window.MORE_VIEWS||{});if(!['home','pinyin','english','review','quiz','sentence','words',...LV2,...EX,...MV].includes(v))v='home';
  $$('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+v));
  $$('.view').forEach(s=>s.classList.remove('on'));
  const id=v==='pinyin'||v==='english'?'v-type':'v-'+v;$('#'+id).classList.add('on');
  if(!W.length)return;
  if(v==='home')home();
  if(v==='pinyin'||v==='english'){typeSetup(v==='pinyin'?'zh':'en');setTimeout(()=>$('#tIn').focus(),50)}
  if(v==='review')startReview();
  if(v==='quiz'&&!Q.qs)$('#qBox').innerHTML='<div class="empty">“নতুন কুইজ” চাপো</div>';
  if(v==='sentence'&&!SS.list.length)startSent();
  if(v==='words'&&!D.res.length)searchWords();
  if(LV2.includes(v)&&window.LEARN)LEARN.show(v);
  if(EX.includes(v))EXTRA.show(v);
  if(MV.includes(v))MORE_VIEWS[v]();
  scrollTo(0,0)}
addEventListener('hashchange',route);
window.APP={openWord:h=>openWord(h),speak:(t,l,cb)=>speak(t,l,cb),grade:(h,q)=>grade(h,q),srs:()=>srs,save:()=>save(),opt:()=>opt,react:(ok,q)=>beep(ok,q),bnNum,esc,colorPy,strip,LV,LVS,words:()=>W,byH:()=>byH,tday:()=>tday(),header:()=>header(),dayNum:()=>dayNum(today()),today:()=>today(),days:()=>days,notes:()=>notes};
fillLevels($('#tLevel'));fillLevels($('#qLevel'));fillLevels($('#sLevel'),1);fillLevels($('#wLevel'),1);
route();
if(window.HSK_WORDS&&window.HSK_SENTENCES){W=window.HSK_WORDS;S=window.HSK_SENTENCES;W.forEach(x=>byH[x[1]]=x);$('#totalW').textContent=bnNum(W.length);if(window.HSK_VER===3){const h=$('#v-home h1');if(h)h.innerHTML='নতুন HSK ৩.০-এর প্রতিটি শব্দ — পিনইন ও বাংলা অর্থসহ<span id="totalW" hidden></span>'}route()}
else $('main').insertAdjacentHTML('afterbegin','<div class="card" style="border-color:var(--red)">শব্দ তালিকা লোড হয়নি — data/words.js ও data/sentences.js ফাইল আছে কি না দেখো।</div>');
}
