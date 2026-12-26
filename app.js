/* ابسط طفلك — التطبيق الرئيسي */
(function(){
'use strict';

const CONFIG = {
  APP_NAME: 'ابسط طفلك',
  SUPABASE_URL: 'https://vkwkrmvnfskxltvidrut.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZrd2tybXZuZnNreGx0dmlkcnV0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4OTI2ODAsImV4cCI6MjExMzQ2ODY4MH0.cirxfWT5PLn1pJKi1qkuNTvvVuysiEGvWZn14yx5knU',
  VERSION: '1.0.0'
};

const KEY = 'bulbul.v2';
const DEFAULTS = {
  child: { name: '', age: 4, gender: 'boy' },
  stars: 0, stickers: [],
  games: {}, letters: [], numbers: [], stories: [],
  settings: { sound: true, rate: 0.95, onboarded: false },
  account: null,
  credits: 0, entitlements: [], allAccessUntil: null, isAdmin: false,
  prices: null, payCfg: null,
  _awarded: {}
};
let S = load();

function load(){
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const o = JSON.parse(raw);
    return Object.assign(structuredClone(DEFAULTS), o, {
      child: Object.assign({}, DEFAULTS.child, o.child || {}),
      settings: Object.assign({}, DEFAULTS.settings, o.settings || {})
    });
  } catch(e){ return structuredClone(DEFAULTS); }
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }

const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));
function screen(){ return $('#screen'); }
function h(html){ const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstElementChild; }
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
function toast(msg, ms=1900){ const t=$('#toast'); t.textContent=msg; t.hidden=false; clearTimeout(t._tm); t._tm=setTimeout(()=>{t.hidden=true;}, ms); }
function esc(s){ return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function arNum(n){ return String(n).split('').map(d=>'٠١٢٣٤٥٦٧٨٩'[+d] ?? d).join(''); }

/* ---------- الصوت ---------- */
let ac=null;
function audio(){ if(!ac){ const AC=window.AudioContext||window.webkitAudioContext; if(AC) ac=new AC(); } if(ac&&ac.state==='suspended') ac.resume().catch(()=>{}); return ac; }
function tone(freq,start,dur,type='sine',vol=.13){
  const c=audio(); if(!c) return;
  const o=c.createOscillator(), g=c.createGain();
  o.type=type; o.frequency.value=freq;
  const t0=c.currentTime+start;
  g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(vol,t0+0.02);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0+dur+0.02);
}
const SFX = {
  tap(){ if(!S.settings.sound) return; tone(660,0,.08,'sine',.06); },
  ok(){ if(!S.settings.sound) return; tone(784,0,.11,'sine',.11); tone(1046,.09,.17,'sine',.09); },
  no(){ if(!S.settings.sound) return; tone(260,0,.15,'sine',.08); },
  win(){ if(!S.settings.sound) return; [523,659,784,1046].forEach((f,i)=>tone(f,i*.1,.26,'triangle',.11)); }
};

let voices=[];
function loadVoices(){ if(!('speechSynthesis' in window)) return; voices = window.speechSynthesis.getVoices()||[]; }
if ('speechSynthesis' in window){ loadVoices(); try{ window.speechSynthesis.addEventListener('voiceschanged', loadVoices); }catch(e){} }
function arVoice(){ if(!voices.length) loadVoices(); const ar=voices.filter(v=>/^ar/i.test(v.lang||'')); if(!ar.length) return null; return ar.find(v=>/ar-EG|ar_EG/i.test(v.lang))||ar.find(v=>/ar-SA|ar_SA/i.test(v.lang))||ar[0]; }
let _voiceWarned = false;
function voiceState(){
  if (!('speechSynthesis' in window)) return 'unsupported';
  if (!arVoice()) return 'novoice';
  return 'ok';
}
function audioHelpSheet(){
  const el = h(`<div class="sheet-wrap" id="vhelp">
    <div class="sheet">
      <h3 style="margin:0 0 8px">إزاي أشغّل الصوت؟</h3>
      <div class="note" style="line-height:1.9">
        ١. افتح إعدادات الموبايل.<br>
        ٢. اللغة والإدخال ← تحويل النص لكلام (Text-to-speech).<br>
        ٣. نزّل صوت «العربية» وخلّيه هو الافتراضي.<br>
        ٤. ارجع للتطبيق وجرّب تاني.
      </div>
      <button class="btn wide mt14" data-close="1">تمام</button>
    </div>
  </div>`);
  document.body.appendChild(el);
  el.addEventListener('click', e=>{ if (e.target===el || e.target.dataset.close) el.remove(); });
}
function notifyNoVoice(reason){
  if (_voiceWarned) return;
  _voiceWarned = true;
}
function speak(text, opts={}){
  if (!S.settings.sound && !opts.force) return false;
  const vs = voiceState();
  if (vs !== 'ok'){ notifyNoVoice(vs); return false; }
  try {
    if (!opts.chain) window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text));
    const v = arVoice(); if (v) u.voice = v;
    u.lang = v ? v.lang : 'ar-EG';
    u.rate = opts.rate || S.settings.rate || 0.95;
    u.pitch = opts.pitch || 1.05;
    if (opts.onend) u.onend = opts.onend;
    let started = false;
    u.onstart = ()=>{ started = true; };
    u.onerror = ()=>{ if (!started) notifyNoVoice('error'); };
    window.speechSynthesis.speak(u);
    window.__bulbulSpoke = (window.__bulbulSpoke||0)+1;
    window.__bulbulLastSpoken = String(text);
    return true;
  } catch(e){ return false; }
}
function speakChain(text, next){
  const ok = speak(text, { chain:true, onend: ()=>{ setTimeout(next, 250); } });
  return ok;
}
function stopSpeak(){ try { window.speechSynthesis?.cancel(); } catch(e){} }

/* ---------- المكافآت ---------- */
const STICKERS = ['🐣','🌟','🦋','🐬','🌈','🍓','🚀','🦄','🎈','🐢','🌸','👑'];
function starsToNext(){ const n=S.stickers.length; return n>=STICKERS.length ? null : (n+1)*3; }
function addStar(n=1){
  S.stars += n;
  const unlocked=[]; let need=starsToNext();
  while (need!==null && S.stars>=need && S.stickers.length<STICKERS.length){
    const idx=S.stickers.length; S.stickers.push(STICKERS[idx]); unlocked.push(STICKERS[idx]); need=starsToNext();
  }
  save();
  if (unlocked.length) setTimeout(()=>toast('ستيكر جديد: '+unlocked.join(' '),2600),700);
  return unlocked;
}
function confetti(){
  const box=$('#confetti'); if(!box) return;
  const colors=['#FF7A59','#FFC94A','#2BB3A3','#8B7BD8','#6FCF7A','#FF9EC4'];
  for(let i=0;i<26;i++){
    const p=document.createElement('i');
    p.style.left=Math.random()*100+'vw';
    p.style.background=colors[i%colors.length];
    p.style.animationDuration=(1.1+Math.random()*.9)+'s';
    p.style.animationDelay=(Math.random()*.25)+'s';
    box.appendChild(p); setTimeout(()=>p.remove(),2400);
  }
}
function celebrate(title, sub){
  SFX.win(); confetti();
  return `<div class="celebrate"><div class="big">🎉</div><h2>${esc(title)}</h2><div class="muted">${esc(sub||'')}</div></div>`;
}

/* ---------- الراوتر ---------- */
const routes = {};
let gateOk = false, gateNext = '#/parent';

function setTitle(t, showBack){
  $('#topbar').hidden = false;
  $('#topTitle').textContent = t||'';
  $('#backBtn').hidden = !showBack;
}
function go(hash){ if (location.hash===hash) render(); else location.hash=hash; }
function back(){ if (history.length>1) history.back(); else go('#/'); }
window.addEventListener('hashchange', render);

function parseHash(){
  const raw = location.hash.replace(/^#\/?/,'');
  const i = raw.indexOf('/');
  if (i<0) return {name: raw||'home', rest:''};
  return {name: raw.slice(0,i), rest: raw.slice(i+1)};
}

const ADULT_ROUTES = ['gate','parent','settings','account','admin','store','wallet','buy','pay'];
function render(){
  const {name, rest} = parseHash();
  stopSpeak();
  if (timeUp() && !ADULT_ROUTES.includes(name)){ syncChrome('timeup'); timeUpScreen(); return; }
  const fn = routes[name] || routes.home;
  screen().className = 'screen' + (['game','story','personal-book'].includes(name) ? ' pad0' : '');
  screen().innerHTML='';
  try { fn(rest); } catch(e){ console.error(e); screen().innerHTML = '<div class="card">حصلت مشكلة صغيرة. <button class="btn sm" onclick="location.hash=\'#/\'">الرئيسية</button></div>'; }
  syncChrome(name);
  window.scrollTo(0,0);
}
function syncChrome(name){
  const map={home:'home',rewards:'rewards',gate:'gate',parent:'gate',admin:'gate',store:'gate',account:'gate',wallet:'gate'};
  $$('.tab').forEach(t=>t.classList.toggle('active', t.dataset.go===map[name]));
  $('#bottombar').style.display = ['game','story','personal-book'].includes(name) ? 'none' : 'flex';
  $('#backBtn').hidden = (name==='home');
}

/* ---------- المحتوى ---------- */
const GAMES = [
  {id:'memory', title:'لعبة الذاكرة', emoji:'🃏', sub:'لاقي الأزواج'},
  {id:'count',  title:'نعدّ مع بعض', emoji:'🔢', sub:'كام واحدة؟'},
  {id:'find',   title:'ابحث عن المختلف', emoji:'🔍', sub:'مين مش زي الباقي؟'},
  {id:'action', title:'بلالين وحركة', emoji:'🎈', sub:'فرقع بسرعة'},
  {id:'tapcount', title:'عدّ واضغط', emoji:'👆', sub:'دوس وعدّ'},
  {id:'biggest', title:'مين الأكبر', emoji:'📏', sub:'قارن بينهم'},
  {id:'pattern', title:'كمّل السلسلة', emoji:'➡️', sub:'إيه اللي بعد كده؟'},
  {id:'letter', title:'حرف وصورة', emoji:'🔤', sub:'نبدأ بأي حرف؟', item:'pack:games'},
  {id:'sort',   title:'ألوان وأشكال', emoji:'🎨', sub:'حط كل حاجة مكانها', item:'pack:games'},
  {id:'puzzle', title:'ركّب الصورة', emoji:'🧩', sub:'٤ قطع', item:'pack:games'}
];

const TILES = [
  {id:'stories',  lb:'الحكايات',        ic:'stories',  cls:'t-teal',  go:'#/stories',  item:'pack:stories'},
  {id:'letters',  lb:'الحروف العربية',  ic:'letters',  cls:'t-sun',   go:'#/letters'},
  {id:'numbers',  lb:'الأرقام',         ic:'numbers',  cls:'t-grape', go:'#/numbers',  item:'numbers'},
  {id:'colors',   lb:'الألوان',         ic:'shapes',   cls:'t-coral', go:'#/colors',   item:'colors'},
  {id:'shapes',   lb:'الأشكال',         ic:'shapes',   cls:'t-grass', go:'#/shapes',   item:'shapes'},
  {id:'animals',  lb:'الحيوانات',       ic:'animals',  cls:'t-sky',   go:'#/animals',  item:'animals'},
  {id:'fruits',   lb:'فواكه وخضار',     ic:'fruits',   cls:'t-grass', go:'#/fruits',   item:'fruits'},
  {id:'body',     lb:'جسم الإنسان',     ic:'body',     cls:'t-sky',   go:'#/body',     item:'body'},
  {id:'memory',   lb:'لعبة الذاكرة',    ic:'memory',   cls:'t-coral', go:'#/game/memory'},
  {id:'find',     lb:'الفرق والملاحظة', ic:'find',     cls:'t-sun',   go:'#/game/find', item:'game:find'},
  {id:'puzzle',   lb:'بازل',            ic:'puzzle',   cls:'t-grape', go:'#/game/puzzle', item:'pack:games'},
  {id:'action',   lb:'حركة وسرعة',      ic:'action',   cls:'t-teal',  go:'#/game/action', item:'pack:games'},
  {id:'songs',    lb:'أناشيد وأغاني',   ic:'songs',    cls:'t-sun',   go:'#/songs', item:'pack:songs'},
  {id:'personal', lb:'حكاية باسمك',     ic:'personal', cls:'t-grape', go:'#/personal', item:'pack:personal'},
  {id:'coloring', lb:'كتب التلوين',     ic:'coloring', cls:'t-coral', go:'#/coloring', item:'pack:coloring'},
  {id:'draw',     lb:'رسم حر',          ic:'draw',     cls:'t-teal',  go:'#/draw'},
  {id:'manners',  lb:'آداب وسلوك',      ic:'manners',  cls:'t-grass', go:'#/manners', item:'manners'},
  {id:'wheel',    lb:'عجلة حظ',         ic:'rewards',  cls:'t-grape', go:'#/wheel'},
  {id:'gifts',    lb:'هدايا',           ic:'manners',  cls:'t-coral', go:'#/gifts'},
  {id:'rewards',  lb:'نجومي وجوائزي',   ic:'rewards',  cls:'t-sun',   go:'#/rewards'},
  {id:'store',    lb:'المتجر (للماما)', ic:'store',    cls:'t-sky',   go:'#/store', parent:true}
];

const ORDER = {
  young: ['stories','songs','colors','animals','memory','draw','shapes','numbers','fruits','body','action','find','letters','manners','coloring','puzzle','personal','wheel','gifts','rewards','store'],
  mid:   ['stories','letters','numbers','colors','shapes','animals','memory','find','action','fruits','body','songs','coloring','draw','puzzle','manners','personal','wheel','gifts','rewards','store'],
  old:   ['letters','numbers','puzzle','find','memory','action','manners','body','fruits','stories','coloring','draw','shapes','colors','animals','songs','personal','wheel','gifts','rewards','store']
};
function tilesForAge(age){
  const order = age<=3 ? ORDER.young : (age>=6 ? ORDER.old : ORDER.mid);
  const byId = {}; TILES.forEach(t=>byId[t.id]=t);
  return order.map(id=>byId[id]).filter(Boolean);
}

/* ---------- الرئيسية ---------- */
routes.home = function(){
  const nm = S.child.name || '';
  const list = tilesForAge(S.child.age||4);
  const el = h(`<div>
    <div class="hero">
      <div class="hero-art">${ART.mascot()}</div>
      <div class="hero-txt">
        <div class="hero-hi">أهلاً بيك في ابسط طفلك</div>
        <div class="hero-name">${esc(nm ? 'إزيك يا '+nm+'!' : 'إزيك يا بطل!')}</div>
        <div class="hero-sub">${S.stars ? 'عندك '+arNum(S.stars)+' نجمة ⭐' : 'نلعب ونكسب نجوم؟'}</div>
      </div>
    </div>
    <button class="btn wide" data-go="#/library" data-test="library" style="background:#8B7BD8;box-shadow:0 5px 0 #6F5EC4;margin-bottom:12px">
      📚 المكتبة — كل الحكايات والألعاب
    </button>
    <div class="tiles">
      ${list.map(t=>`<button class="tile ${t.cls}" data-go="${t.go}" data-test="tile-${t.id}">
        <span class="tile-ic">${ART.tile(t.ic)}</span>
        <span class="tile-lb">${esc(t.lb)}</span>
        ${t.item && !window.COMMERCE.hasAccess(t.item) ? `<span class="tile-badge">🔒 ${window.COMMERCE.priceLabel(t.item)}</span>`:''}
      </button>`).join('')}
    </div>
    <div class="note center mt14">كل حاجة في مكانها — كل قسم لوحده، والمتجر ورا بوابة الماما.</div>
  </div>`);
  screen().appendChild(el);
  setTitle('');
  $('#topbar').style.visibility='hidden';
};

/* ---------- الألعاب ---------- */
routes.games = function(){
  screen().appendChild(h(`<div>
    <h2 class="sec">ألعاب</h2>
    <div class="grid2">
      ${GAMES.map(g=>{
        const key = g.id==='memory' ? null : 'game:'+g.id;
        const lock = key && !window.COMMERCE.hasAccess(key);
        return `<button class="gcard ${lock?'locked':''}" data-go="#/game/${g.id}" data-test="game-${g.id}">
          <span class="g-ic">${g.emoji}</span>
          <span class="g-ti">${g.title}</span>
          <span class="g-sub">${lock?'🔒 '+window.COMMERCE.priceLabel('pack:games'):g.sub}</span>
        </button>`;
      }).join('')}
    </div>
    <div class="hint mt14">مفيش خسارة هنا — لو غلطنا بنجرّب تاني.</div>
  </div>`));
  setTitle('ألعاب', true);
};

routes.game = function(id){
  const g = GAMES.find(x=>x.id===id) || GAMES[0];
  const gkey = g.id==='memory' ? null : 'game:'+g.id;
  if (gkey && !window.COMMERCE.hasAccess(gkey)) return lockedScreen('pack:games');
  setTitle(g.title, true);
  const wrap = h(`<div class="screen" style="padding:10px 16px 24px">
    <div class="game-top">
      <span class="round-lb" id="roundLb"></span>
      <div class="progress-pill"><i id="prog"></i></div>
      <button class="icon-btn" data-go="#/games" aria-label="خروج">✕</button>
    </div>
    <div id="gameHost"></div>
  </div>`);
  screen().appendChild(wrap);
  const host = $('#gameHost', wrap);
  const api = {
    total: 6, done: 0,
    setTotal(n){ this.total=n; this.paint(); },
    paint(){
      const p=$('#prog',wrap); if(p) p.style.width = Math.round(this.done/this.total*100)+'%';
      const l=$('#roundLb',wrap); if(l) l.textContent = arNum(Math.min(this.done+1,this.total))+'/'+arNum(this.total);
    },
    round(){ this.done++; this.paint(); },
    finish(){
      S.games[g.id] = (S.games[g.id]||0)+1; addStar(2); save();
      host.innerHTML = celebrate('برافو عليك!', 'خلصت '+g.title+' وكسبت نجمتين ⭐⭐');
      host.appendChild(h(`<div class="center mt20">
        <button class="btn wide" data-act="again">العب تاني</button>
        <button class="btn ghost wide mt8" data-go="#/games">ألعاب تانية</button>
      </div>`));
      $('[data-act="again"]',host).addEventListener('click',()=>render());
    },
    speak, sfx: SFX, state: S, arNum
  };
  api.paint();
  GAME_IMPL[g.id](host, api);
};

/* ---------- الحكايات ---------- */
routes.stories = function(){
  screen().appendChild(h(`<div>
    <h2 class="sec">حكايات</h2>
    <div class="story-list">
      ${STORIES.map(s=>{
        const lock = !window.COMMERCE.hasAccess('story:'+s.id);
        return `<button class="story-card" data-go="#/story/${s.id}" data-test="story-${s.id}">
          <div class="sc-art">${(window.COVERS&&window.COVERS[s.id])?`<img src="${window.COVERS[s.id]}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:18px">`:ART.scene(s.pages[0].s)}</div>
          <div class="sc-ti">${esc(s.title)} ${lock?'🔒 '+window.COMMERCE.priceLabel('story:'+s.id):''}</div>
        </button>`;
      }).join('')}
    </div>
    <div class="hint mt14">دوس على الحكاية، وهنقراها لك بصوت واضح.</div>
  </div>`));
  setTitle('حكايات', true);
};

routes.story = function(id){
  const st = STORIES.find(x=>x.id===id);
  if (!st) return go('#/stories');
  if (!window.COMMERCE.hasAccess('story:'+st.id)) return lockedScreen('story:'+st.id);
  let page=0;
  setTitle(st.title, true);
  const wrap = h(`<div class="screen reader" style="padding:10px 16px 18px">
    <div class="reader-art" id="rArt"></div>
    <div class="dots" id="rDots"></div>
    <div class="reader-text" id="rText"></div>
    <div class="reader-nav">
      <button class="icon-btn" id="prev" aria-label="السابق">→</button>
      <button class="big-play" id="play" aria-label="اسمع">🔊</button>
      <button class="icon-btn" id="next" aria-label="التالي">←</button>
    </div>
  </div>`);
  screen().appendChild(wrap);
  function paint(say){
    const p = st.pages[page];
    const pa = (window.PAGE_ART && window.PAGE_ART[st.id]) || null;
    const cov = (pa && pa[page]) || (window.COVERS && window.COVERS[st.id]) || null;
    $('#rArt',wrap).innerHTML = cov
      ? `<img src="${cov}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:22px">`
      : ART.scene(p.s);
    $('#rText',wrap).textContent = p.t;
    $('#rDots',wrap).innerHTML = st.pages.map((_,i)=>`<i class="${i===page?'on':''}"></i>`).join('');
    if (say && !(window.AUDIO_MAP && window.AUDIO_MAP.stories && window.AUDIO_MAP.stories[st.id])) speak(p.t);
    if (page === st.pages.length-1){
      if (!S.stories.includes(st.id)) S.stories.push(st.id);
      if (!S._awarded['s:'+st.id]){ S._awarded['s:'+st.id]=true; addStar(1); }
      save();
    }
  }
  $('#prev',wrap).addEventListener('click',()=>{ SFX.tap(); if(page>0){page--; paint(true);} });
  $('#next',wrap).addEventListener('click',()=>{ SFX.tap();
    if (page<st.pages.length-1){ page++; paint(true); }
    else { stopSpeak(); confetti(); SFX.win(); toast('خلصت الحكاية! نجمة ⭐'); }
  });
  const playBtn = $('#play',wrap);
  const tmap = (window.AUDIO_MAP && window.AUDIO_MAP.stories && window.AUDIO_MAP.stories[st.id]) || null;
  let au = null;
  function stopAudio(){ if (au){ try{ au.pause(); }catch(e){} } }
  playBtn.addEventListener('click', ()=>{
    SFX.tap();
    if (tmap){
      if (au && !au.paused){ stopAudio(); playBtn.textContent='🔊'; return; }
      if (!au){
        au = new Audio('story-'+st.id+'.mp3');
        window.__lastAudio = au;
        au.preload = 'auto';
        au.addEventListener('timeupdate', ()=>{
          const t = au.currentTime; let idx = 0;
          for (let i=0;i<tmap.length;i++) if (t >= tmap[i]-0.05) idx = i;
          if (idx !== page){ page = idx; paint(false); }
        });
        au.addEventListener('ended', ()=>{ playBtn.textContent='🔊'; });
        au.addEventListener('error', ()=>{ playBtn.textContent='⚠️'; audioHelpSheet(); });
      }
      playBtn.textContent = '⏸';
      try{ au.currentTime = tmap[page] || 0; }catch(e){}
      au.play().catch(()=>{ playBtn.textContent='⚠️'; audioHelpSheet(); });
      return;
    }
    const before = window.__bulbulSpoke||0;
    paint(true);
    playBtn.textContent = '⏳';
    setTimeout(()=>{
      const spoke = (window.__bulbulSpoke||0) > before;
      playBtn.textContent = spoke ? '🔊' : '⚠️';
      if (!spoke){
        $('#rText',wrap).innerHTML = `<div style="font-size:16px;line-height:1.9">${esc(st.pages[page].t)}</div>
          <button class="btn ghost sm mt8" id="vhelpBtn">إزاي أشغّل الصوت؟</button>`;
        const vb = $('#vhelpBtn',wrap); if (vb) vb.addEventListener('click', audioHelpSheet);
      } else setTimeout(()=>{ playBtn.textContent='🔊'; }, 1200);
    }, 1500);
  });
  const _prev = $('#prev',wrap), _next = $('#next',wrap);
  _prev.addEventListener('click', ()=>{ if (au) stopAudio(); playBtn.textContent='🔊'; });
  _next.addEventListener('click', ()=>{ if (au) stopAudio(); playBtn.textContent='🔊'; });
  window.addEventListener('hashchange', ()=>{ if (au) stopAudio(); }, {once:true});
  paint(true);
};

/* ---------- التعلّم ---------- */
routes.letters = function(){
  let i=0;
  screen().appendChild(h(`<div><div id="lwrap"></div></div>`));
  setTitle('الحروف', true);
  function paint(say){
    const L = LETTERS[i];
    if (i >= 3 && !window.COMMERCE.hasAccess('pack:learn') && !window.COMMERCE.hasAccess('letters')){
      $('#lwrap').innerHTML = `<div class="card center"><div style="font-size:44px">🔒</div>
        <div style="font-weight:900;font-size:19px;margin:8px 0">باقي الحروف مقفولة</div>
        <div class="muted">القسم لوحده ${window.COMMERCE.priceLabel('letters')} — أو باقة التعلّم كلها ${window.COMMERCE.priceLabel('pack:learn')}</div>
        <button class="btn wide mt14" data-go="#/store">شوف الباقة</button>
        <button class="btn ghost wide mt8" id="lback">رجوع لأول حرف</button></div>`;
      const lb = $('#lback'); if (lb) lb.onclick = ()=>{ i=0; paint(false); };
      return;
    }
    $('#lwrap').innerHTML = `
      <div class="letter-card">
        <div class="letter-big" data-test="letter">${L.l}</div>
        <div class="letter-word">${esc(L.name)}</div>
        <div class="letter-emoji">${L.emoji}</div>
        <div class="letter-word" style="font-size:26px">${esc(L.word)}</div>
      </div>
      <div class="learn-nav">
        <button class="btn ghost sm" id="lprev">→ السابق</button>
        <button class="btn teal sm" id="lsay">🔊 اسمع</button>
        <button class="btn sm" id="lnext">التالي ←</button>
      </div>
      <div class="dots mt14">${LETTERS.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>`;
    if (!S.letters.includes(L.l)){ S.letters.push(L.l); save(); }
    if (say) speak(L.name+'. '+L.word+'.');
    $('#lprev').onclick=()=>{ SFX.tap(); i=(i-1+LETTERS.length)%LETTERS.length; paint(true); };
    $('#lnext').onclick=()=>{ SFX.tap(); i=(i+1)%LETTERS.length; paint(true); };
    $('#lsay').onclick=()=>{ SFX.tap(); speak(L.name+'. '+L.word+'.'); };
  }
  paint(true);
};

routes.numbers = function(){
  let i=0;
  screen().appendChild(h(`<div><div id="nwrap"></div></div>`));
  setTitle('الأرقام', true);
  function paint(say){
    const N = NUMBERS[i];
    if (i >= 3 && !window.COMMERCE.hasAccess('pack:learn') && !window.COMMERCE.hasAccess('numbers')){
      $('#nwrap').innerHTML = `<div class="card center"><div style="font-size:44px">🔒</div>
        <div style="font-weight:900;font-size:19px;margin:8px 0">باقي الأرقام مقفولة</div>
        <div class="muted">القسم لوحده ${window.COMMERCE.priceLabel('numbers')} — أو باقة التعلّم كلها ${window.COMMERCE.priceLabel('pack:learn')}</div>
        <button class="btn wide mt14" data-go="#/store">شوف الباقة</button>
        <button class="btn ghost wide mt8" id="nback">رجوع لأول رقم</button></div>`;
      const nb = $('#nback'); if (nb) nb.onclick = ()=>{ i=0; paint(false); };
      return;
    }
    $('#nwrap').innerHTML = `
      <div class="letter-card">
        <div class="letter-big" data-test="number">${N.label}</div>
        <div class="letter-word">${esc(N.name)}</div>
        <div class="count-row mt14">${Array.from({length:N.n},()=>`<span class="count-obj">${N.emoji}</span>`).join('')}</div>
      </div>
      <div class="learn-nav">
        <button class="btn ghost sm" id="nprev">→ السابق</button>
        <button class="btn teal sm" id="nsay">🔊 اسمع</button>
        <button class="btn sm" id="nnext">التالي ←</button>
      </div>`;
    if (!S.numbers.includes(N.n)){ S.numbers.push(N.n); save(); }
    if (say) speak(N.name);
    $('#nprev').onclick=()=>{ SFX.tap(); i=(i-1+NUMBERS.length)%NUMBERS.length; paint(true); };
    $('#nnext').onclick=()=>{ SFX.tap(); i=(i+1)%NUMBERS.length; paint(true); };
    $('#nsay').onclick=()=>{ SFX.tap(); speak(N.name); };
  }
  paint(true);
};

routes.colors = function(){
  setTitle('الألوان', true);
  const _cw = h(`<div>
    <div class="grid2">
      ${COLORS.map(c=>`<button class="gcard" data-color="${esc(c.name)}">
        <span style="width:64px;height:64px;border-radius:50%;background:${c.hex};box-shadow:inset 0 0 0 3px rgba(0,0,0,.08)"></span>
        <span class="g-ti">${esc(c.name)}</span></button>`).join('')}
    </div><div class="hint">دوس على اللون تسمع اسمه.</div></div>`);
  screen().appendChild(_cw);
  gateSection(_cw, 'pack:learn', 'colors');
  $$('[data-color]').forEach(b=>b.addEventListener('click',()=>{ SFX.tap(); speak(b.dataset.color); }));
};

function shapeSVG(key, col){
  const c = col||'#FF7A59';
  switch(key){
    case 'circle': return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="${c}"/></svg>`;
    case 'square': return `<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="8" fill="${c}"/></svg>`;
    case 'triangle': return `<svg viewBox="0 0 100 100"><path d="M50 12 L92 86 H8 Z" fill="${c}"/></svg>`;
    case 'star': return `<svg viewBox="0 0 100 100"><polygon points="50,8 61,38 93,38 67,58 77,90 50,70 23,90 33,58 7,38 39,38" fill="${c}"/></svg>`;
    case 'heart': return `<svg viewBox="0 0 100 100"><path d="M50 86 C10 58 14 24 34 20 C44 18 50 26 50 30 C50 26 56 18 66 20 C86 24 90 58 50 86" fill="${c}"/></svg>`;
    case 'rect': return `<svg viewBox="0 0 100 100"><rect x="8" y="28" width="84" height="44" rx="8" fill="${c}"/></svg>`;
    case 'oval': return `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="42" ry="30" fill="${c}"/></svg>`;
  }
  return '';
}
routes.shapes = function(){
  setTitle('الأشكال', true);
  const palette=['#FF7A59','#2BB3A3','#FFC94A','#8B7BD8','#6FCF7A','#3FA5DB','#FF9EC4'];
  const _sw = h(`<div>
    <div class="grid2">
      ${SHAPES.map((s,i)=>`<button class="gcard" data-shape="${esc(s.name)}">
        <span style="width:70px;height:70px">${shapeSVG(s.key, palette[i%palette.length])}</span>
        <span class="g-ti">${esc(s.name)}</span></button>`).join('')}
    </div><div class="hint">دوس على الشكل تسمع اسمه.</div></div>`);
  screen().appendChild(_sw); gateSection(_sw, 'pack:learn', 'shapes');
  $$('[data-shape]').forEach(b=>b.addEventListener('click',()=>{ SFX.tap(); speak(b.dataset.shape); }));
};

routes.animals = function(){
  setTitle('الحيوانات', true);
  const _aw = h(`<div>
    <div class="grid2">
      ${ANIMALS.map(a=>`<button class="gcard" data-animal="${esc(a.name)}" data-sound="${esc(a.sound)}">
        <span class="g-ic">${a.emoji}</span><span class="g-ti">${esc(a.name)}</span>
        <span class="g-sub">${esc(a.sound)}</span></button>`).join('')}
    </div><div class="hint">دوس على الحيوان تسمع اسمه وصوته.</div></div>`);
  screen().appendChild(_aw); gateSection(_aw, 'pack:learn', 'animals');
  $$('[data-animal]').forEach(b=>b.addEventListener('click',()=>{ SFX.tap(); speak(b.dataset.animal+' بتقول '+b.dataset.sound); }));
};

/* ---------- النجوم ---------- */
routes.rewards = function(){
  const next = starsToNext();
  const totalPossible = 28+20+STORIES.length+GAMES.length*3+10;
  const done = S.letters.length + S.numbers.length + S.stories.length + Object.values(S.games).reduce((a,b)=>a+b,0);
  const pct = Math.min(100, Math.round(done/Math.max(1,totalPossible)*100));
  screen().appendChild(h(`<div>
    <div class="card center">
      <div class="star-count"><span>⭐</span><span data-test="stars">${arNum(S.stars)}</span></div>
      <div class="muted">${next===null?'جمعت كل الستيكرات! 🎉':'فاضل '+arNum(Math.max(0,next-S.stars))+' نجمة وتاخد ستيكر جديد'}</div>
      <div class="pbar mt8"><i style="width:${pct}%"></i></div>
      <div class="note mt8">خلصت ${arNum(pct)}٪ من ابسط طفلك</div>
    </div>
    <h2 class="sec">الستيكرات</h2>
    <div class="sticker-grid">
      ${STICKERS.map((s,i)=>`<div class="sticker ${i<S.stickers.length?'':'locked'}">${i<S.stickers.length?s:'❔'}</div>`).join('')}
    </div>
    <h2 class="sec">حاجات خلصتها</h2>
    <div class="card">
      <div class="p-row"><span class="lbl">حكايات</span><span class="val">${arNum(S.stories.length)} من ${arNum(STORIES.length)}</span></div>
      <div class="p-row"><span class="lbl">حروف</span><span class="val">${arNum(S.letters.length)} من ٢٨</span></div>
      <div class="p-row"><span class="lbl">أرقام</span><span class="val">${arNum(S.numbers.length)} من ٢٠</span></div>
      <div class="p-row"><span class="lbl">ألعاب</span><span class="val">${arNum(Object.values(S.games).reduce((a,b)=>a+b,0))} مرة</span></div>
    </div>
  </div>`));
  setTitle('نجومي', true);
};

/* ---------- بوابة الماما ---------- */
let gateAnswer=null, gateTyped='';
routes.gate = function(){
  const a = 5+Math.floor(Math.random()*9), b = 3+Math.floor(Math.random()*9);
  gateAnswer = a+b; gateTyped='';
  const pin = S.settings.gatePin || null;
  setTitle('للماما وبابا', true);
  screen().appendChild(h(`<div class="gate-wrap">
    <div style="font-size:52px">🔒</div>
    <div style="font-weight:900;font-size:20px">ده الجزء بتاع الكبار</div>
    <div class="muted">${pin?'اكتب الرقم السري':'حلّ المسألة عشان تدخل'}</div>
    <div class="gate-q">${pin?'••••':arNum(a)+' + '+arNum(b)+' = ؟'}</div>
    <div class="gate-display" id="gdisp" data-test="gate-display"></div>
    <div class="keypad">
      ${['١','٢','٣','٤','٥','٦','٧','٨','٩','مسح','٠','دخول'].map(k=>`<button class="key" data-k="${k}">${k}</button>`).join('')}
    </div>
  </div>`));
  const disp = $('#gdisp');
  const paint = ()=>{ disp.textContent = gateTyped; };
  $$('.key').forEach(btn=>btn.addEventListener('click',()=>{
    SFX.tap();
    const k=btn.dataset.k;
    if (k==='مسح'){ gateTyped=''; paint(); return; }
    if (k==='دخول'){
      const typed = gateTyped.split('').map(d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).join('');
      const val = parseInt(typed,10);
      const ok = S.settings.gatePin ? (typed === S.settings.gatePin) : (val === gateAnswer);
      if (ok){ SFX.ok(); gateOk=true; const nx=gateNext; gateNext='#/parent'; go(nx); }
      else { SFX.no(); gateTyped=''; paint(); toast('مش صح، جرّب تاني'); }
      return;
    }
    if (gateTyped.length<3) gateTyped+=k;
    paint();
  }));
};

/* ---------- لوحة الوالدين ---------- */
routes.parent = function(){
  if (!gateOk) { gateNext='#/parent'; return go('#/gate'); }
  setTitle('للماما وبابا', true);
  const C = window.COMMERCE;
  screen().appendChild(h(`<div>
    <div class="p-section">
      <h3>الطفل</h3>
      <div class="p-row"><span class="lbl">الاسم</span><span class="val">${esc(S.child.name||'مش متسجل')}</span></div>
      <div class="p-row"><span class="lbl">السن</span><span class="val">${arNum(S.child.age)} سنين</span></div>
      <button class="btn ghost sm mt8" data-act="edit-child">تعديل</button>
    </div>
    <div class="p-section">
      <h3>الصوت</h3>
      <div class="p-row"><span class="lbl">صوت الحكايات</span>
        <button class="switch ${S.settings.sound?'on':''}" data-act="toggle-sound"><i></i></button></div>
      <div class="row mt8">
        <button class="btn ghost sm" data-rate="0.8">بطيء</button>
        <button class="btn ghost sm" data-rate="0.95">عادي</button>
        <button class="btn ghost sm" data-rate="1.1">سريع</button>
      </div>
      <div class="note mt8">${arVoice()?'صوت عربي متاح على الجهاز ✅':'مفيش صوت عربي على الجهاز ده. القراية بتستخدم صوت الجهاز.'}</div>
    </div>
    <div class="p-section">
      <h3>الحساب والمحفظة</h3>
      <div class="p-row"><span class="lbl">الحساب</span><span class="val">${S.account?esc(S.account.email):'مش مسجل'}</span></div>
      <div class="p-row"><span class="lbl">الكريدت</span><span class="val">${arNum(C.credits())}</span></div>
      <div class="p-row"><span class="lbl">ابسط طفلك الكامل</span><span class="val">${S.allAccessUntil&&new Date(S.allAccessUntil)>new Date()?'مفتوح':'لأ'}</span></div>
      <div class="row mt8">
        <button class="btn ghost sm" data-go="#/account">الحساب</button>
        <button class="btn ghost sm" data-go="#/wallet">المحفظة</button>
        <button class="btn sm" data-go="#/store">المتجر</button>
      </div>
    </div>
    <div class="p-section">
      <h3>لوحة التحكم</h3>
      <div class="note">الطلبات المستنية، والأسعار، وأرقام التحصيل — كلها من هنا.</div>
      <button class="btn teal sm mt8" data-go="#/admin" data-test="admin-link">افتح لوحة التحكم</button>
    </div>
    <div class="p-section">
      <div class="affiliate">
        <span class="af-tag">مساحة إعلان — فاضية</span>
        <div style="font-weight:900;margin-top:8px">هدايا وألعاب</div>
        <div class="note">مكان جاهز لمنتجات أو روابط شراء. مش بيتعرض جوه أي شاشة للطفل، ومفيش أي إعلان في التطبيق.</div>
      </div>
    </div>
    <div class="p-section">
      <h3>عن التطبيق</h3>
      <div class="p-row"><span class="lbl">الإصدار</span><span class="val">${CONFIG.VERSION}</span></div>
      <div class="p-row"><span class="lbl">المحتوى</span><span class="val">أصلي بالكامل</span></div>
      <div class="p-row"><span class="lbl">بيانات الطفل</span><span class="val">على الجهاز بس</span></div>
      <button class="btn ghost sm mt8" data-act="reset">امسح بيانات الطفل</button>
      <div class="disclaimer">
        ابسط طفلك تطبيق ألعاب وحكايات للأطفال. مش بيقدّم أي نصيحة طبية أو تشخيص أو جرعات دواء.
        لو عندك أي قلق على صحة طفلك، كلّم طبيبك. الصوت بيستخدم محرك القراءة الموجود في جهازك.
      </div>
    </div>
  </div>`));
  $$('[data-act]').forEach(b=>b.addEventListener('click',()=>{
    const a=b.dataset.act;
    if (a==='toggle-sound'){ S.settings.sound=!S.settings.sound; save(); render(); }
    if (a==='edit-child'){ askChild(true); }
    if (a==='reset'){ if (confirm('هتمسح اسم الطفل والنجوم من الجهاز. متأكد؟')){ localStorage.removeItem(KEY); S=load(); gateOk=false; go('#/'); } }
  }));
  $$('[data-rate]').forEach(b=>b.addEventListener('click',()=>{ S.settings.rate=parseFloat(b.dataset.rate); save(); render(); speak('أهلاً بيك'); }));
};

/* ---------- أول تشغيل ---------- */
function askChild(force){
  setTitle('', false);
  $('#topbar').style.visibility='hidden';
  screen().innerHTML = `
    <div class="center" style="padding-top:18px">
      <div style="width:120px;margin:0 auto">${ART.mascot()}</div>
      <h2 style="font-size:26px;margin:12px 0 4px">أهلاً! أنا ابسط طفلك</h2>
      <div class="muted">${force?'نغيّر الاسم؟':'أنا هحكي لك حكايات وألعب معاك'}</div>
    </div>
    <div class="card mt14">
      <label style="font-weight:800">اسمك إيه؟</label>
      <input class="input" id="kidName" maxlength="14" placeholder="اكتب اسمك هنا" value="${esc(S.child.name||'')}" style="margin-top:8px">
      <div style="font-weight:800;margin:6px 0 4px">عندك كام سنة؟</div>
      <div class="chip-row" id="ages">
        ${[2,3,4,5,6,7].map(a=>`<button class="chip ${S.child.age===a?'on':''}" data-age="${a}">${arNum(a)} سنين</button>`).join('')}
      </div>
      <button class="btn wide mt14" data-act="start" data-test="start">يلا نلعب!</button>
    </div>`;
  let age = S.child.age||4;
  $$('[data-age]').forEach(b=>b.addEventListener('click',()=>{ age=+b.dataset.age; SFX.tap(); $$('[data-age]').forEach(x=>x.classList.toggle('on',x===b)); }));
  $('[data-act="start"]').addEventListener('click',()=>{
    const nm=($('#kidName').value||'').trim();
    S.child.name=nm; S.child.age=age; S.settings.onboarded=true; save();
    SFX.ok(); speak(nm?'أهلاً يا '+nm:'أهلاً بيك');
    location.hash = S.settings.seenAbout ? '#/' : '#/about';
    render();
  });
}

/* ---------- الحساب ---------- */
async function api(path, opts={}){
  if (!S.account || !S.account.token) throw new Error('محتاج تسجيل دخول الأول');
  const r = await fetch(CONFIG.SUPABASE_URL + path, Object.assign({}, opts, {
    headers: Object.assign({
      'apikey': CONFIG.SUPABASE_ANON_KEY,
      'Authorization': 'Bearer ' + S.account.token,
      'Content-Type': 'application/json'
    }, opts.headers||{})
  }));
  const txt = await r.text();
  let j=null; try { j = txt?JSON.parse(txt):null; } catch(e){ j=txt; }
  if (!r.ok) throw new Error((j&&(j.message||j.msg||j.hint))||'حصلت مشكلة');
  return j;
}
async function sbSignUp(email,password){
  const r = await fetch(CONFIG.SUPABASE_URL+'/auth/v1/signup',{method:'POST',headers:{'apikey':CONFIG.SUPABASE_ANON_KEY,'Content-Type':'application/json'},body:JSON.stringify({email,password})});
  const j = await r.json().catch(()=>({}));
  if (!r.ok) throw new Error(j.msg||j.message||j.error_description||'مش عارف أعمل الحساب');
  return j;
}
async function sbSignIn(email,password){
  const r = await fetch(CONFIG.SUPABASE_URL+'/auth/v1/token?grant_type=password',{method:'POST',headers:{'apikey':CONFIG.SUPABASE_ANON_KEY,'Content-Type':'application/json'},body:JSON.stringify({email,password})});
  const j = await r.json().catch(()=>({}));
  if (!r.ok) throw new Error(j.error_description||j.msg||'الإيميل أو الباسورد غلط');
  return j;
}

routes.account = function(){
  if (!gateOk) { gateNext='#/account'; return go('#/gate'); }
  setTitle('حساب ولي الأمر', true);
  const configured = !!(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY);
  screen().appendChild(h(`<div>
    <div class="p-section">
      <h3>${S.account?'حسابك':'دخول أو حساب جديد'}</h3>
      ${!configured ? `<div class="note">الحساب مش متظبط على النسخة دي. التطبيق شغال عادي من غير حساب.</div>`
      : S.account ? `
        <div class="p-row"><span class="lbl">الإيميل</span><span class="val">${esc(S.account.email)}</span></div>
        <div class="p-row"><span class="lbl">الكريدت</span><span class="val">${arNum(S.credits)}</span></div>
        <button class="btn ghost sm mt8" data-act="signout">تسجيل خروج</button>`
      : `
        <div class="note">الحساب بيستخدم للمحفظة والاشتراك. بيانات الطفل مش بتترفع.</div>
        <input class="input mt14" id="em" type="email" inputmode="email" placeholder="الإيميل" autocomplete="email">
        <input class="input" id="pw" type="password" placeholder="باسورد (٦ حروف على الأقل)">
        <button class="btn teal wide" data-act="signin" data-test="signin">دخول</button>
        <button class="btn ghost wide mt8" data-act="signup" data-test="signup">حساب جديد</button>`}
    </div>
    <button class="btn ghost wide" data-go="#/parent">رجوع</button>
  </div>`));
  const bind=(a,fn)=>{ const b=$(`[data-act="${a}"]`); if(b) b.addEventListener('click',fn); };
  bind('signin', async ()=>{
    const email=$('#em').value.trim(), pw=$('#pw').value;
    if (!email||pw.length<6) return toast('اكتب إيميل وباسورد ٦ حروف على الأقل');
    try { const j=await sbSignIn(email,pw); await afterAuth(email,j); }
    catch(e){ toast(e.message); }
  });
  bind('signup', async ()=>{
    const email=$('#em').value.trim(), pw=$('#pw').value;
    if (!email||pw.length<6) return toast('اكتب إيميل وباسورد ٦ حروف على الأقل');
    try { const j=await sbSignUp(email,pw); await afterAuth(email,j); toast('اتعمل الحساب ✅'); }
    catch(e){ toast(e.message); }
  });
  bind('signout', ()=>{ S.account=null; S.credits=0; S.entitlements=[]; S.allAccessUntil=null; S.isAdmin=false; save(); render(); });
};

async function afterAuth(email, j){
  const uid = (j.user && j.user.id) || (j.id);
  S.account = { email, id: uid, token: j.access_token || null };
  save();
  if (S.account.token){
    await window.COMMERCE.refreshAccount();
    if (!S.account.id){
      try { const me = await api('/auth/v1/user'); S.account.id = me.id; save(); } catch(e){}
    }
  }
  render();
}

/* ---------- شاشة مقفولة ---------- */
function gateSection(root, packKey, sectionKey){
  try{
    if (!root || window.COMMERCE.hasAccess(packKey)) return;
    if (sectionKey && window.COMMERCE.hasAccess(sectionKey)) return;
    const cards = [...root.querySelectorAll('.gcard')];
    cards.forEach((c,i)=>{
      if (i < 3) return;
      c.classList.add('locked');
      const b = document.createElement('span');
      b.className = 'tile-badge';
      b.textContent = '🔒 ' + window.COMMERCE.priceLabel(packKey);
      c.appendChild(b);
      c.addEventListener('click', ev=>{ ev.preventDefault(); ev.stopImmediatePropagation(); lockedScreen(packKey); }, true);
    });
  }catch(e){}
}
function lockedScreen(itemId){
  const C = window.COMMERCE;
  setTitle('مقفول', true);
  screen().appendChild(h(`<div class="center" style="padding-top:26px">
    <div style="font-size:64px">🔒</div>
    <h2 style="margin:8px 0 4px">ده في ابسط طفلك الكامل</h2>
    <div class="muted">${esc(C.priceLabel(itemId)||'')}</div>
    <button class="btn wide mt20" data-go="#/buy/${itemId}">اعرف التفاصيل</button>
    <button class="btn ghost wide mt8" data-go="#/store">المتجر</button>
    <button class="btn ghost wide mt8" data-go="#/">الرئيسية</button>
  </div>`));
}

/* ---------- أحداث عامة ---------- */
document.addEventListener('click',(e)=>{
  const g = e.target.closest('[data-go]');
  if (g){ SFX.tap(); go(g.dataset.go); }
});
$('#backBtn').addEventListener('click',()=>{ stopSpeak(); back(); });
function openSheet(){
  const sh = $('#sheet');
  sh.hidden = false;
  const st = S.settings;
  $('#sheetSoundVal').textContent = st.sound ? 'شغال' : 'مقفول';
  $('#sheetScaleVal').textContent = (st.textScale===0.9?'صغير':st.textScale===1.15?'كبير':'عادي');
  $('#sheetVer').textContent = CONFIG.VERSION;
}
function closeSheet(){ const sh=$('#sheet'); if (sh) sh.hidden = true; }
window.addEventListener('hashchange', closeSheet);
const moreBtn = $('#moreBtn');
if (moreBtn) moreBtn.addEventListener('click', openSheet);
document.addEventListener('click', (e)=>{
  if (e.target.closest('[data-sheet-close]')) closeSheet();
  const r = e.target.closest('.sheet-row[data-go]');
  if (r) closeSheet();
  if (e.target.closest('#sheetSound')){
    S.settings.sound = !S.settings.sound; save();
    $('#soundBtn').textContent = S.settings.sound?'🔊':'🔇';
    $('#sheetSoundVal').textContent = S.settings.sound?'شغال':'مقفول';
    if (!S.settings.sound) stopSpeak(); else SFX.ok();
  }
  if (e.target.closest('#sheetScale')){
    const cur = S.settings.textScale||1;
    S.settings.textScale = cur===1 ? 1.15 : (cur===1.15 ? 0.9 : 1);
    save(); applyTextScale();
    $('#sheetScaleVal').textContent = (S.settings.textScale===0.9?'صغير':S.settings.textScale===1.15?'كبير':'عادي');
  }
});

$('#soundBtn').addEventListener('click',()=>{
  S.settings.sound=!S.settings.sound; save();
  $('#soundBtn').textContent = S.settings.sound?'🔊':'🔇';
  if (!S.settings.sound) stopSpeak(); else SFX.ok();
});
$('#soundBtn').textContent = S.settings.sound?'🔊':'🔇';

/* ---------- دمج الأقسام الإضافية ---------- */
const EXTRA = window.EXTRA_ROUTES || {};
Object.keys(EXTRA).forEach(k=>{ if (typeof EXTRA[k]==='function') routes[k]=EXTRA[k]; });
// مسارات فرعية
const baseStore = routes.store;
routes.store = function(){ if (!gateOk){ gateNext='#/store'; return go('#/gate'); } return baseStore(); };
const baseColoring = routes.coloring;
routes.coloring = function(rest){ if (rest) return routes.coloringPage(rest); return baseColoring(); };
routes['personal-book'] = function(rest){ return routes.personalBook(rest); };
routes.game = routes.game;

/* ---------- وقت اللعب ---------- */
function todayKey(){ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }
function usedMinutes(){
  const u = S.settings.usage;
  if (!u || u.date !== todayKey()) return 0;
  return u.minutes || 0;
}
function timeUp(){ const lim = S.settings.dailyLimit||0; return lim>0 && usedMinutes() >= lim; }
setInterval(()=>{
  if (document.hidden) return;
  const u = S.settings.usage;
  if (!u || u.date !== todayKey()) S.settings.usage = { date: todayKey(), minutes: 0 };
  S.settings.usage.minutes = (S.settings.usage.minutes||0) + 0.5;
  save();
}, 30000);

function timeUpScreen(){
  setTitle('', false);
  $('#topbar').style.visibility='hidden';
  screen().innerHTML = `<div class="gate-wrap">
    <div style="font-size:64px">🌙</div>
    <h2 style="margin:6px 0 2px">خلص وقت النهاردة</h2>
    <div class="muted" style="max-width:280px">لعبنا كتير وحلو! دلوقتي نرتاح، وبكرة نرجع نلعب تاني.</div>
    <div style="font-size:52px;margin-top:10px">😴</div>
    <button class="btn ghost sm mt14" data-go="#/gate">للماما</button>
  </div>`;
}

function applyTextScale(){
  const v = (S.settings && S.settings.textScale) || 1;
  document.body.style.zoom = v;
}

/* ---------- التهيئة ---------- */
window.BULBUL = {
  gateSection,
  get S(){ return S; }, set S(v){ S=v; }, save, speak, speakChain, stopSpeak, toast, go, render, back,
  SFX, arNum, esc, $, $$, h, screen, setTitle, CONFIG, addStar, confetti, lockedScreen, api,
  get gateOk(){ return gateOk; }, set gateNext(v){ gateNext=v; }, applyTextScale
};

if ('serviceWorker' in navigator){ window.addEventListener('load',()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); }); }

(async function boot(){
  if (CONFIG.SUPABASE_URL && window.COMMERCE){ try { await window.COMMERCE.loadConfig(); } catch(e){} }
  if (S.account && S.account.token && window.COMMERCE){ try { await window.COMMERCE.refreshAccount(); } catch(e){} }
  applyTextScale();
  if (!S.settings.onboarded){ askChild(); }
  else { if (!location.hash) location.hash='#/'; render(); }
})();
})();
