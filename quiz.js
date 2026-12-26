/* أسئلة وألعاب ذكاء — كويزات للأطفال */
(function(){
'use strict';
function B(){ return window.BULBUL; }
function hh(x){ return B().h(x); }
function esc(s){ return B().esc(s); }
function ar(n){ return B().arNum(n); }
const W = ['صفر','واحد','اتنين','تلاتة','أربعة','خمسة','ستة','سبعة','تمانية','تسعة','عشرة'];
function w(n){ return W[n] || String(n); }
function SFX(){ return B().SFX; }

const SHAPE_SVG = {
  circle:  '<circle cx="50" cy="50" r="38" fill="#FF7A59"/>',
  square:  '<rect x="14" y="14" width="72" height="72" rx="10" fill="#6FC3F0"/>',
  triangle:'<path d="M50 10 L92 88 H8 Z" fill="#6FCF7A"/>',
  star:    '<polygon points="50,6 61,37 94,37 68,57 78,90 50,70 22,90 32,57 6,37 39,37" fill="#FFC94A"/>',
  heart:   '<path d="M50 88 C8 58 12 22 33 18 C44 16 50 25 50 29 C50 25 56 16 67 18 C88 22 92 58 50 88" fill="#FF9EC4"/>',
  rect:    '<rect x="6" y="28" width="88" height="44" rx="10" fill="#8B7BD8"/>',
  oval:    '<ellipse cx="50" cy="50" rx="44" ry="30" fill="#FFD93B"/>'
};
const SHAPE_NAMES = {circle:'دَايْرَة', square:'مُرَبَّع', triangle:'مُثَلَّث', star:'نَجْمَة', heart:'قَلْب', rect:'مُسْتَطِيل', oval:'بَيْضَة'};
const COLORS = [
  {name:'أَحْمَر', hex:'#EF5B5B'}, {name:'أَزْرَق', hex:'#3FA5DB'}, {name:'أَصْفَر', hex:'#FFD93B'},
  {name:'أَخْضَر', hex:'#4CB45B'}, {name:'بُرْتُقَانِي', hex:'#FF9F45'}, {name:'بَنَفْسَجِي', hex:'#8B7BD8'},
  {name:'وَرْدِي', hex:'#FF9EC4'}, {name:'بُنِّي', hex:'#8D5A38'}
];
const ANIMALS_SOUND = [
  {name:'قِطَّة', emoji:'🐱', f:'animal-cat.mp3'},
  {name:'كَلْب', emoji:'🐶', f:'animal-dog.mp3'},
  {name:'بَقَرَة', emoji:'🐮', f:'animal-cow.mp3'},
  {name:'خَرُوف', emoji:'🐑', f:'animal-sheep.mp3'},
  {name:'عُصْفُور', emoji:'🐦', f:'animal-bird.mp3'},
  {name:'حُصَان', emoji:'🐴', f:'animal-horse.mp3'},
  {name:'فِيل', emoji:'🐘', f:'animal-elephant.mp3'},
  {name:'نَحْلَة', emoji:'🐝', f:'animal-bee.mp3'}
];
const LETTERS_Q = [
  {g:'ا', n:'أَلِف'}, {g:'ب', n:'بَاء'}, {g:'ت', n:'تَاء'}, {g:'ث', n:'ثَاء'},
  {g:'ج', n:'جِيم'}, {g:'د', n:'دَال'}, {g:'س', n:'سِين'}, {g:'ش', n:'شِين'},
  {g:'م', n:'مِيم'}, {g:'ن', n:'نُون'}
];

const QUIZZES = [
  {id:'colors',  title:'اللون ده إيه؟',  sub:'ألوان', ic:'🎨'},
  {id:'shapes',  title:'الشكل ده إيه؟',  sub:'أشكال', ic:'🔷'},
  {id:'count',   title:'فيه كام؟',       sub:'عدّ', ic:'🔢'},
  {id:'sound',   title:'مين صوته كده؟',  sub:'أصوات الحيوانات', ic:'🔊'},
  {id:'letters', title:'إيه الحرف ده؟',  sub:'حروف', ic:'🔤'}
];

function shuffle(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function pickN(arr, n, notName){ const pool = arr.filter(x=>x.name!==notName); return shuffle(pool).slice(0,n); }

function makeQ(id){
  if(id==='colors'){
    const right = COLORS[Math.floor(Math.random()*COLORS.length)];
    const opts = shuffle([right].concat(pickN(COLORS,3,right.name)));
    return {kind:'color', hex:right.hex, prompt:'اللون ده إيه؟', opts:opts.map(o=>o.name), right:right.name};
  }
  if(id==='shapes'){
    const keys = Object.keys(SHAPE_SVG);
    const k = keys[Math.floor(Math.random()*keys.length)];
    const right = {name:SHAPE_NAMES[k], key:k};
    const others = keys.filter(x=>x!==k).sort(()=>Math.random()-.5).slice(0,3).map(x=>({name:SHAPE_NAMES[x], key:x}));
    const opts = shuffle([right].concat(others));
    return {kind:'shape', key:k, prompt:'الشكل ده إيه؟', opts:opts.map(o=>o.name), right:right.name};
  }
  if(id==='count'){
    const n = 1 + Math.floor(Math.random()*10);
    const emo = ['⭐','🍎','🐟','🌸','🐥','🍓','🚗','🎈','🦋','🍪'][Math.floor(Math.random()*10)];
    const nums = [];
    while(nums.length<4){ const c = 1+Math.floor(Math.random()*10); if(nums.indexOf(c)<0) nums.push(c); }
    if(nums.indexOf(n)<0) nums[0] = n;
    const opts = shuffle(nums);
    return {kind:'count', n:n, emo:emo, prompt:'فيه كام؟', opts:opts.map(x=>ar(x)), right:ar(n), raw:n};
  }
  if(id==='sound'){
    const right = ANIMALS_SOUND[Math.floor(Math.random()*ANIMALS_SOUND.length)];
    const opts = shuffle([right].concat(pickN(ANIMALS_SOUND,3,right.name)));
    return {kind:'sound', file:right.f, prompt:'مين صوته كده؟', opts:opts.map(o=>o.emoji+' '+o.name), right:right.emoji+' '+right.name, name:right.name};
  }
  const right = LETTERS_Q[Math.floor(Math.random()*LETTERS_Q.length)];
  const opts = shuffle([right].concat(pickN(LETTERS_Q,3,right.n)));
  return {kind:'letter', glyph:right.g, prompt:'إيه الحرف ده؟', opts:opts.map(o=>o.n), right:right.n};
}

let _qa = null;
function playSound(file){
  try{ if(_qa) _qa.pause(); _qa = new Audio(file); _qa.play().catch(()=>{}); }catch(e){}
}

window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, {
  quiz: function(){
    B().setTitle('أسئلة وألعاب', true);
    if(!document.getElementById('qzStyle')){
      const st = document.createElement('style');
      st.id = 'qzStyle';
      st.textContent = '.gcard .tile-badge{position:static;display:inline-block;margin-top:6px;font-size:12px}';
      document.head.appendChild(st);
    }
    const S = B().S;
    S.quiz = S.quiz || {best:{}};
    const el = hh(`<div>
      <div class="grid2">
        ${QUIZZES.map((q,qi)=>`<button class="gcard" data-quiz="${q.id}" data-test="quiz-${q.id}" style="${(QUIZZES.length%2===1 && qi===QUIZZES.length-1)?'grid-column:1 / -1':''}">
          <span class="g-ic">${q.ic}</span><span class="g-ti">${esc(q.title)}</span>
          <span class="g-sub">${esc(q.sub)}${S.quiz.best[q.id]?' · أحسن نتيجة '+w(S.quiz.best[q.id])+' من ستة':''}</span>
        </button>`).join('')}
      </div>
      <div class="hint">٦ أسئلة في كل لعبة. دوس على الإجابة الصح.</div>
    </div>`);
    B().screen().appendChild(el);
    if(B().gateSection) B().gateSection(el, 'pack:games', 'quiz');
    el.addEventListener('click',(ev)=>{
      const b = ev.target.closest('[data-quiz]');
      if(!b) return;
      SFX().tap();
      B().go('#/quizplay/' + b.dataset.quiz);
    });
  },

  quizplay: function(rest){
    const id = String(rest||'').split('/')[0];
    const meta = QUIZZES.filter(q=>q.id===id)[0];
    if(!meta){ B().go('#/quiz'); return; }
    const S = B().S;
    S.quiz = S.quiz || {best:{}};
    const TOTAL = 6;
    let round = 0, correct = 0, q = null, locked = false;
    B().setTitle(meta.sub, true);
    const el = hh(`<div>
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">
        <span id="qzProg" style="font-size:14px;font-weight:900;color:#8A7B6B"></span>
        <span id="qzScore" style="font-size:14px;font-weight:900;color:#2BB3A3"></span>
      </div>
      <div class="card" style="padding:14px">
        <div id="qzPrompt" class="center" style="font-weight:900;font-size:19px;margin-bottom:10px"></div>
        <div id="qzStage" style="min-height:170px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px"></div>
      </div>
      <div id="qzOpts" class="grid2 mt12"></div>
      <div id="qzPraise" class="center" style="display:none;margin-top:10px;font-size:21px;font-weight:900;color:#2BB3A3"></div>
    </div>`);
    B().screen().appendChild(el);
    const $id = (x)=>el.querySelector(x);
    const prog = $id('#qzProg'), score = $id('#qzScore'), prompt = $id('#qzPrompt'), stage = $id('#qzStage'), optsBox = $id('#qzOpts'), praise = $id('#qzPraise');

    function showPraise(msg){ praise.textContent = msg; praise.style.display='block'; }
    function clearPraise(){ praise.style.display='none'; praise.textContent=''; }

    function next(){
      clearPraise();
      if(round >= TOTAL){ return finish(); }
      round++;
      locked = false;
      q = makeQ(id);
      prog.textContent = 'سؤال ' + w(round) + ' من ' + w(TOTAL);
      score.textContent = correct ? (w(correct) + ' صح ⭐') : '⭐';
      prompt.textContent = q.prompt;
      if(q.kind==='color'){
        stage.innerHTML = `<div style="width:150px;height:150px;border-radius:36px;background:${q.hex};box-shadow:0 8px 0 rgba(0,0,0,.08), inset 0 -14px 0 rgba(0,0,0,.06)"></div>`;
      } else if(q.kind==='shape'){
        stage.innerHTML = `<svg viewBox="0 0 100 100" style="width:160px;height:160px">${SHAPE_SVG[q.key]}</svg>`;
      } else if(q.kind==='count'){
        stage.innerHTML = Array.from({length:q.n}).map(()=>`<span style="font-size:34px;line-height:1">${q.emo}</span>`).join('');
      } else if(q.kind==='sound'){
        stage.innerHTML = `<button class="btn" id="qzPlay" style="font-size:30px;padding:26px 40px;border-radius:26px">🔊</button>`;
        const pb = stage.querySelector('#qzPlay');
        pb.addEventListener('click',(e)=>{ e.stopPropagation(); SFX().tap(); playSound(q.file); });
        playSound(q.file);
      } else {
        stage.innerHTML = `<div style="font-family:Amiri,'Noto Naskh Arabic',serif;font-size:130px;line-height:1;color:#FF7A59">${esc(q.glyph)}</div>`;
      }
      optsBox.innerHTML = q.opts.map(o=>`<button class="btn" data-opt="${esc(o)}" style="font-size:17px;padding:16px 8px">${esc(o)}</button>`).join('');
    }

    optsBox.addEventListener('click',(ev)=>{
      const b = ev.target.closest('[data-opt]');
      if(!b || locked) return;
      if(b.dataset.opt === q.right){
        locked = true; correct++;
        b.style.background = '#2BB3A3'; b.style.boxShadow = '0 5px 0 #1E9385';
        score.textContent = w(correct) + ' صح ⭐';
        SFX().ok();
        showPraise(round>=TOTAL ? 'خلصت اللعبة!' : 'برافو! صح ⭐');
        setTimeout(next, 850);
      } else {
        b.style.opacity = '.45'; b.style.pointerEvents = 'none';
        b.style.background = '#F3D6CE'; b.style.boxShadow = '0 5px 0 #E2BCB2';
        SFX().no();
      }
    });

    function finish(){
      const best = S.quiz.best[id] || 0;
      if(correct > best){ S.quiz.best[id] = correct; }
      B().save();
      let awarded = false;
      if(correct >= 4){ if(B().addStar) B().addStar(2); if(B().confetti) B().confetti(); SFX().win(); awarded = true; }
      prog.textContent = 'خلصت ' + w(TOTAL) + ' أسئلة';
      prompt.textContent = 'نتيجتك';
      stage.innerHTML = `<div class="center" style="font-size:22px;font-weight:900;line-height:1.8">عرفت <span style="color:#2BB3A3">${w(correct)}</span> من ${w(TOTAL)}<br><span style="font-size:15px;color:#8A7B6B">${correct>=4?'برافو! انت شاطر':'جرّب تاني وتطلع أحسن'}</span></div>`;
      optsBox.innerHTML = `<button class="btn" data-again="1" style="font-size:16px;white-space:nowrap;padding:16px 10px">العب تاني</button><button class="btn ghost" data-back="1" style="font-size:16px;white-space:nowrap;padding:16px 10px">أسئلة تانية</button>`;
      showPraise(awarded ? 'خدت نجمتين ⭐⭐' : 'محاولة حلوة 💛');
      optsBox.addEventListener('click',(ev)=>{
        if(ev.target.closest('[data-again]')){ B().go('#/quizplay/' + id); }
        if(ev.target.closest('[data-back]')){ B().go('#/quiz'); }
      }, {once:true});
    }

    next();
  }
});
})();
