/* ألعاب بُلبُل — كلها أصلية، من غير أي صور أو أصوات من حد تاني. */
const GAME_IMPL = (() => {
'use strict';

const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const sh = (arr) => { const a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const pickN = (arr,n,ex=[]) => sh(arr.filter(x=>!ex.includes(x))).slice(0,n);
const ageOf = (api) => (api.state && api.state.child && api.state.child.age) || 4;

function feedback(el, ok){
  if (!el) return;
  el.classList.remove('ok','no');
  void el.offsetWidth;
  el.classList.add(ok ? 'ok' : 'no');
  setTimeout(()=>el.classList.remove('no'), 400);
}

/* ---------- ١) الذاكرة ---------- */
function memory(host, api){
  const age = ageOf(api);
  const pairs = age < 4 ? 4 : 6;
  api.setTotal(pairs);
  const animals = pickN(ANIMALS, pairs).map(a=>a.emoji);
  const deck = sh(animals.concat(animals));
  let open = [], lock = false, matched = 0;

  host.innerHTML = `<div class="prompt">لاقي الأزواج المتشابهة</div>
    <div class="board"><div class="mem-grid" id="mg">${deck.map((e,i)=>`
      <button class="mem" data-i="${i}" data-e="${e}" aria-label="كارت">
        <span class="inner">
          <span class="face back">🐣</span>
          <span class="face front">${e}</span>
        </span>
      </button>`).join('')}</div></div>
    <div class="hint">دوس على كرتين… لو زي بعض هيفضلوا مفتوحين.</div>`;

  const grid = host.querySelector('#mg');
  grid.addEventListener('click', (ev)=>{
    const card = ev.target.closest('.mem');
    if (!card || lock || card.classList.contains('flip') || card.classList.contains('done')) return;
    card.classList.add('flip'); api.sfx.tap();
    open.push(card);
    if (open.length === 2){
      const [a,b] = open;
      if (a.dataset.e === b.dataset.e){
        a.classList.add('done'); b.classList.add('done');
        api.sfx.ok(); api.speak('برافو');
        open = []; matched++; api.round();
        if (matched === pairs) setTimeout(()=>api.finish(), 500);
      } else {
        lock = true;
        setTimeout(()=>{ a.classList.remove('flip'); b.classList.remove('flip'); open=[]; lock=false; }, 800);
        api.sfx.no();
      }
    }
  });
}

/* ---------- ٢) العد ---------- */
function count(host, api){
  const age = ageOf(api);
  const max = age < 4 ? 5 : (age < 6 ? 10 : 20);
  const rounds = 6;
  api.setTotal(rounds);
  let round = 0;

  function paint(){
    const n = rnd(1, max);
    const emoji = ['🍎','⭐','🐟','🌸','🐥','🍓','🎈','🦋'][rnd(0,7)];
    const opts = new Set([n]);
    while (opts.size < 3) opts.add(rnd(1, max));
    host.innerHTML = `<div class="prompt">فيه كام ${emoji}؟</div>
      <div class="count-row">${Array.from({length:n},()=>`<span class="count-obj">${emoji}</span>`).join('')}</div>
      <div class="board" style="grid-template-columns:repeat(3,1fr);margin-top:16px">
        ${sh([...opts]).map(v=>`<button class="opt" data-v="${v}" data-ok="${v===n?1:0}"
           style="width:88px;height:88px;font-size:34px">${api.arNum(v)}</button>`).join('')}
      </div>`;
    host.querySelectorAll('.opt').forEach(b=>b.addEventListener('click', ()=>{
      const ok = b.dataset.ok === '1';
      feedback(b, ok);
      if (ok){
        api.sfx.ok(); api.speak(api.arNum(n).split('').map(d=>d).join(' '));
        api.round(); round++;
        setTimeout(()=>{ if (round >= rounds) api.finish(); else paint(); }, 550);
      } else { api.sfx.no(); api.speak('جرّب تاني'); }
    }));
  }
  paint();
}

/* ---------- ٣) المختلف ---------- */
function find(host, api){
  const rounds = 6;
  api.setTotal(rounds);
  let round = 0;

  function paint(){
    const mode = Math.random() < .5 ? 'animal' : 'color';
    let items = [];
    if (mode === 'animal'){
      const two = pickN(ANIMALS, 2);
      const same = two[0].emoji, diff = two[1].emoji;
      items = sh([same,same,same,diff]);
    } else {
      const cs = pickN(COLORS, 2);
      items = sh([cs[0].hex, cs[0].hex, cs[0].hex, cs[1].hex]);
    }
    const counts = {};
    items.forEach(v => counts[v] = (counts[v]||0)+1);
    const odd = Object.keys(counts).find(k => counts[k] === 1);

    host.innerHTML = `<div class="prompt">${mode==='animal' ? 'مين الحيوان المختلف؟' : 'أنهي لون مختلف؟'}</div>
      <div class="board" style="grid-template-columns:1fr 1fr">
        ${items.map(v => mode==='animal'
          ? `<button class="opt" data-v="${v}" data-ok="${v===odd?1:0}" style="width:104px;height:104px;font-size:52px">${v}</button>`
          : `<button class="opt" data-v="${v}" data-ok="${v===odd?1:0}" style="width:104px;height:104px">
               <span style="width:74px;height:74px;border-radius:50%;background:${v};box-shadow:inset 0 0 0 3px rgba(0,0,0,.08)"></span>
             </button>`).join('')}
      </div>`;
    host.querySelectorAll('.opt').forEach(b=>b.addEventListener('click', ()=>{
      const ok = b.dataset.ok === '1';
      feedback(b, ok);
      if (ok){ api.sfx.ok(); api.speak('صح!'); api.round(); round++;
        setTimeout(()=>{ if (round>=rounds) api.finish(); else paint(); }, 550); }
      else { api.sfx.no(); api.speak('شوف تاني'); }
    }));
  }
  paint();
}

/* ---------- ٤) حرف وصورة ---------- */
function letter(host, api){
  const rounds = 6;
  api.setTotal(rounds);
  let round = 0;

  function paint(){
    const L = LETTERS[rnd(0, LETTERS.length-1)];
    const others = pickN(LETTERS.filter(x=>x.l!==L.l), 2);
    const opts = sh([L, ...others]);
    host.innerHTML = `<div class="prompt">إيه اللي بيبدأ بحرف «${L.l}»؟</div>
      <div class="board" style="grid-template-columns:repeat(3,1fr)">
        ${opts.map(o=>`<button class="opt" data-ok="${o.l===L.l?1:0}" style="width:104px;height:120px;flex-direction:column;gap:2px">
          <span style="font-size:44px">${o.emoji}</span>
          <span style="font-size:14px;font-weight:800">${o.word}</span>
        </button>`).join('')}
      </div>
      <div class="hint">الحرف: ${L.l} — ${L.name}</div>`;
    host.querySelectorAll('.opt').forEach(b=>b.addEventListener('click', ()=>{
      const ok = b.dataset.ok === '1';
      feedback(b, ok);
      if (ok){ api.sfx.ok(); api.speak(`${L.word} بتبدأ بحرف ${L.l}`); api.round(); round++;
        setTimeout(()=>{ if (round>=rounds) api.finish(); else paint(); }, 650); }
      else { api.sfx.no(); }
    }));
  }
  paint();
}

/* ---------- ٥) ألوان وأشكال ---------- */
function sort(host, api){
  const rounds = 6;
  api.setTotal(rounds);
  let round = 0;
  const shapePath = (key, col) => {
    switch(key){
      case 'circle': return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="${col}"/></svg>`;
      case 'square': return `<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="8" fill="${col}"/></svg>`;
      case 'triangle': return `<svg viewBox="0 0 100 100"><path d="M50 12 L92 86 H8 Z" fill="${col}"/></svg>`;
      case 'star': return `<svg viewBox="0 0 100 100"><polygon points="50,8 61,38 93,38 67,58 77,90 50,70 23,90 33,58 7,38 39,38" fill="${col}"/></svg>`;
      case 'heart': return `<svg viewBox="0 0 100 100"><path d="M50 86 C10 58 14 24 34 20 C44 18 50 26 50 30 C50 26 56 18 66 20 C86 24 90 58 50 86" fill="${col}"/></svg>`;
      case 'oval': return `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="42" ry="30" fill="${col}"/></svg>`;
      default: return `<svg viewBox="0 0 100 100"><rect x="8" y="28" width="84" height="44" rx="8" fill="${col}"/></svg>`;
    }
  };

  function paint(){
    const byColor = Math.random() < .5;
    let prompt, opts, okIdx;
    if (byColor){
      const cs = pickN(COLORS, 4);
      const target = cs[0];
      opts = sh(cs.map((c,i)=>({col:c.hex, shape:'circle', ok: c===target})));
      prompt = `دوّر على الحاجة ${target.name}`;
    } else {
      const ss = pickN(SHAPES, 4);
      const target = ss[0];
      opts = sh(ss.map(s=>({col:'#FF7A59', shape:s.key, ok: s===target})));
      prompt = `دوّر على ${target.name}`;
    }
    host.innerHTML = `<div class="prompt">${prompt}</div>
      <div class="board" style="grid-template-columns:1fr 1fr">
        ${opts.map(o=>`<button class="opt" data-ok="${o.ok?1:0}" style="width:104px;height:104px">
          <span style="width:72px;height:72px">${shapePath(o.shape, o.col)}</span></button>`).join('')}
      </div>`;
    host.querySelectorAll('.opt').forEach(b=>b.addEventListener('click', ()=>{
      const ok = b.dataset.ok === '1';
      feedback(b, ok);
      if (ok){ api.sfx.ok(); api.speak('تمام!'); api.round(); round++;
        setTimeout(()=>{ if (round>=rounds) api.finish(); else paint(); }, 550); }
      else { api.sfx.no(); }
    }));
  }
  paint();
}

/* ---------- ٦) ركّب الصورة ---------- */
function puzzle(host, api){
  api.setTotal(1);
  const scenes = [
    {sky:'day', ground:'grass', items:[{t:'house',x:120,y:255,s:1.6},{t:'sun',x:320,y:80,s:1},{t:'tree',x:290,y:255,s:1.2}]},
    {sky:'day', ground:'sea', items:[{t:'boat',x:200,y:240,s:1.7},{t:'fish',x:90,y:260,s:1},{t:'sun',x:330,y:70,s:0.9}]},
    {sky:'night', ground:'sand', items:[{t:'cat',x:150,y:260,s:1.5},{t:'moon',x:300,y:130,s:1.3},{t:'star',x:80,y:80,s:0.6}]},
    {sky:'day', ground:'grass', items:[{t:'girl',x:160,y:260,s:1.6},{t:'flower',x:290,y:265,s:1},{t:'butterfly',x:320,y:150,s:0.7}]}
  ];
  const svg = ART.scene(scenes[rnd(0,scenes.length-1)]);
  const uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const pieces = sh([0,1,2,3]);
  const pos = ['0% 0%','100% 0%','0% 100%','100% 100%'];
  let sel = null, placed = 0;

  host.innerHTML = `<div class="prompt">ركّب الصورة: دوس على القطعة وبعدين مكانها</div>
    <div class="pz-wrap" id="pzGrid" style="direction:ltr">
      ${[0,1,2,3].map(q=>`<div class="pz-cell" data-q="${q}" style="background-image:url('${uri}');background-size:200% 200%;background-position:${pos[q]};opacity:.14"></div>`).join('')}
    </div>
    <div class="pz-tray" id="pzTray" style="direction:ltr">
      ${pieces.map(q=>`<button class="pz-piece" data-q="${q}" style="background-image:url('${uri}');background-size:200% 200%;background-position:${pos[q]}" aria-label="قطعة"></button>`).join('')}
    </div>
    <div class="hint">كل قطعة ليها مكان واحد صح.</div>`;

  const tray = host.querySelector('#pzTray'), grid = host.querySelector('#pzGrid');
  tray.addEventListener('click', (ev)=>{
    const p = ev.target.closest('.pz-piece'); if (!p) return;
    tray.querySelectorAll('.pz-piece').forEach(x=>x.classList.remove('sel'));
    p.classList.add('sel'); sel = p; api.sfx.tap();
  });
  grid.addEventListener('click', (ev)=>{
    const cell = ev.target.closest('.pz-cell'); if (!cell || !sel) return;
    if (cell.dataset.q === sel.dataset.q){
      cell.classList.add('filled');
      cell.style.opacity = 1;
      cell.style.backgroundImage = sel.style.backgroundImage;
      cell.style.backgroundSize = sel.style.backgroundSize;
      cell.style.backgroundPosition = sel.style.backgroundPosition;
      sel.remove(); sel = null; placed++;
      api.sfx.ok(); api.speak('تمام');
      if (placed === 4) setTimeout(()=>api.finish(), 450);
    } else {
      feedback(cell, false); api.sfx.no();
    }
  });
}


/* ---------- ٧) ألعاب الحركة والسرعة ---------- */
function action(host, api){
  const target = 12;
  api.setTotal(target);
  let popped = 0;
  host.innerHTML = `<div class="prompt">فرقع البلالين! دوس عليها بسرعة</div>
    <div id="bub" style="position:relative;height:min(62vh,520px);background:linear-gradient(180deg,#EAF7FF,#D6F0FF);border-radius:24px;overflow:hidden;box-shadow:inset 0 0 0 3px #fff"></div>
    <div class="hint">مفيش خسارة — العب براحتك.</div>`;
  const box = host.querySelector('#bub');
  const emojis = ['🔵','🟡','🟢','🟣','🟠','🔴'];
  let alive = true;

  function spawn(){
    if (!alive) return;
    const b = document.createElement('button');
    const size = 58 + Math.random()*34;
    const x = Math.random()*(box.clientWidth - size);
    const dur = 5200 + Math.random()*2600;
    b.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    b.style.cssText = `position:absolute;left:${x}px;bottom:-90px;width:${size}px;height:${size}px;border-radius:50%;
      font-size:${size*0.8}px;line-height:1;background:rgba(255,255,255,.55);box-shadow:0 4px 12px rgba(0,0,0,.08);
      transition:transform .12s;display:grid;place-items:center;`;
    b.animate([{transform:'translateY(0)'},{transform:`translateY(-${box.clientHeight+120}px)`}],
      {duration:dur, easing:'linear', fill:'forwards'});
    b.addEventListener('click', ()=>{
      if (!alive) return;
      b.remove(); popped++;
      api.sfx.ok(); api.speak('بووم');
      api.round();
      if (popped >= target){ alive = false; setTimeout(()=>api.finish(), 400); }
    });
    box.appendChild(b);
    setTimeout(()=>b.remove(), dur+200);
    setTimeout(spawn, 620 + Math.random()*380);
  }
  spawn();
  api.speak('دوس على البلالين');
}

const API = { memory, count, find, letter, sort, puzzle, action };
window.GAME_IMPL = API;
return API;
})();
