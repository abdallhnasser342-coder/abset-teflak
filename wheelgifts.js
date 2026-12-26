/* عجلة حظ + هدايا */
(function(){
'use strict';
function B(){ return window.BULBUL; }
function S(){ return window.BULBUL.S; }
function save(){ window.BULBUL.save(); }
function hh(h){ return window.BULBUL.h(h); }
function arNum(n){ return window.BULBUL.arNum(n); }
const STICKER_POOL = ['🐣','🌟','🦋','🐬','🌈','🍓','🚀','🦄','🎈','🐢','🌸','👑'];

const PRIZES = [
  {kind:'star', n:1, label:'نجمة', emoji:'⭐', color:'#FFC94A'},
  {kind:'star', n:2, label:'نجمتين', emoji:'🌟', color:'#FFB01F'},
  {kind:'sticker', n:1, label:'ستيكر', emoji:'🎁', color:'#8B7BD8'},
  {kind:'story', n:1, label:'حكاية', emoji:'📖', color:'#2BB3A3'},
  {kind:'star', n:1, label:'نجمة', emoji:'⭐', color:'#FFC94A'},
  {kind:'coloring', n:1, label:'تلوين', emoji:'🖍️', color:'#FF7A59'},
  {kind:'sticker', n:1, label:'ستيكر', emoji:'🎀', color:'#FF9EC4'},
  {kind:'star', n:2, label:'نجمتين', emoji:'🌟', color:'#FFB01F'}
];
function todayKey(){ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }
function nextSpinIn(){
  const now=new Date();
  const tom=new Date(now.getFullYear(), now.getMonth(), now.getDate()+1, 0,0,0);
  const ms=tom-now;
  return { h:Math.floor(ms/3600000), m:Math.floor((ms%3600000)/60000) };
}
function wheelSVG(){
  const R=150, cx=160, cy=160;
  let segs='';
  PRIZES.forEach((p,i)=>{
    const a0=(i*45-90)*Math.PI/180, a1=((i+1)*45-90)*Math.PI/180;
    const x0=cx+R*Math.cos(a0), y0=cy+R*Math.sin(a0), x1=cx+R*Math.cos(a1), y1=cy+R*Math.sin(a1);
    segs+=`<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${p.color}" stroke="#FFF6EA" stroke-width="3"/>`;
    const am=(i*45+22.5-90)*Math.PI/180;
    segs+=`<text x="${(cx+R*0.66*Math.cos(am)).toFixed(1)}" y="${(cy+R*0.66*Math.sin(am)+9).toFixed(1)}" font-size="28" text-anchor="middle">${p.emoji}</text>`;
  });
  return `<svg viewBox="0 0 320 320" id="wheelSvg" style="width:min(84vw,320px);height:auto;transition:transform 3.4s cubic-bezier(.16,.84,.28,1)">
    <g id="wheelRot">${segs}<circle cx="160" cy="160" r="150" fill="none" stroke="#E85C3B" stroke-width="8"/></g>
    <circle cx="160" cy="160" r="20" fill="#FFF6EA" stroke="#E85C3B" stroke-width="5"/>
    <path d="M160 2 l18 30 h-36 z" fill="#E85C3B"/>
  </svg>`;
}

const R = {};

R.wheel = function(){
  B().setTitle('عجلة حظ', true);
  const st = S();
  const today = todayKey();
  const spun = !!(st.wheel && st.wheel.date === today);
  const el = hh(`<div class="center">
    <div class="muted" style="margin-bottom:6px">${spun ? 'جيت النهاردة خلاص' : 'لفّ العجلة وشوف هتكسب إيه'}</div>
    <div style="display:flex;justify-content:center">${wheelSVG()}</div>
    <div id="wheelMsg" class="mt14" style="font-weight:900;font-size:19px;min-height:30px">${spun?'كسبت: '+window.BULBUL.esc(st.wheel.prize||''):''}</div>
    ${spun
      ? `<div class="card mt14"><div class="note">اللفة الجاية بعد ${arNum(nextSpinIn().h)} ساعة و${arNum(nextSpinIn().m)} دقيقة</div>
         <button class="btn ghost wide mt8" data-go="#/gifts">شوف هداياك</button></div>`
      : `<button class="btn wide mt14" id="spin" data-test="spin">لفّ العجلة</button>`}
  </div>`);
  B().screen().appendChild(el);
  if (spun) return;

  el.querySelector('#spin').addEventListener('click', ()=>{
    const btn = el.querySelector('#spin');
    btn.disabled = true; btn.style.opacity=.6;
    const idx = Math.floor(Math.random()*PRIZES.length);
    const prize = PRIZES[idx];
    const svg = el.querySelector('#wheelSvg');
    const target = 360*5 + (360 - (idx*45 + 22.5));
    svg.style.transform = 'rotate('+target+'deg)';
    B().SFX().tap();
    setTimeout(()=>{
      B().SFX().win(); B().confetti();
      let label = prize.label;
      if (prize.kind==='star') B().addStar(prize.n);
      if (prize.kind==='sticker'){
        const next = STICKER_POOL.find(x=>!S().stickers.includes(x));
        if (next){ S().stickers.push(next); save(); label = 'ستيكر ' + next; }
        else { B().addStar(2); label='نجمتين'; }
      }
      if (prize.kind==='story'){
        const locked = (window.STORIES||[]).filter(x=>!window.COMMERCE.hasAccess('story:'+x.id));
        if (locked.length){
          const pick = locked[Math.floor(Math.random()*locked.length)];
          const s2=S(); s2.freeGrants = s2.freeGrants||[]; s2.freeGrants.push('story:'+pick.id); save();
          label = 'حكاية «'+pick.title+'»';
        } else { B().addStar(2); label='نجمتين'; }
      }
      if (prize.kind==='coloring'){
        if (!window.COMMERCE.hasAccess('coloring')){
          const s3=S(); s3.freeGrants = s3.freeGrants||[]; s3.freeGrants.push('coloring'); save();
          label='كتاب التلوين مفتوح النهاردة';
        } else { B().addStar(1); label='نجمة'; }
      }
      const s4=S(); s4.wheel = { date: today, prize: label }; save();
      el.querySelector('#wheelMsg').textContent = 'مبروك! ' + label;
      btn.textContent = 'خلصت النهاردة';
      setTimeout(()=>B().render(), 2400);
    }, 3500);
  });
};

R.gifts = function(){
  B().setTitle('هدايا', true);
  const st = S();
  const today = todayKey();
  const opened = !!(st.dailyGift && st.dailyGift.date === today);
  const el = hh(`<div>
    <div class="card center">
      <div style="font-weight:900;font-size:20px">هدية النهاردة</div>
      <div id="giftBox" style="font-size:64px;margin:10px 0">${opened?(st.dailyGift.gift||'🎁'):'🎁'}</div>
      ${opened
        ? `<div class="note">تعالى بكرة تفتح هدية جديدة</div>`
        : `<button class="btn wide" id="openGift" data-test="open-gift">افتح الهدية</button>`}
    </div>
    <h2 class="sec">الستيكرات اللي كسبتها</h2>
    <div class="sticker-grid">
      ${STICKER_POOL.map(sx=>`<div class="sticker ${st.stickers.includes(sx)?'':'locked'}">${st.stickers.includes(sx)?sx:'❔'}</div>`).join('')}
    </div>
    <h2 class="sec">هدية لصاحبك</h2>
    <div class="card">
      <div class="note">ابعت حكاية مجانية لصاحبك على واتساب — من غير أي فلوس.</div>
      <button class="btn teal wide mt8" id="shareStory" data-test="share-story">ابعت حكاية لصاحبك</button>
    </div>
  </div>`);
  B().screen().appendChild(el);

  const og = el.querySelector('#openGift');
  if (og) og.addEventListener('click', ()=>{
    const box = el.querySelector('#giftBox');
    box.style.transition='transform .45s'; box.style.transform='scale(1.25) rotate(8deg)';
    B().SFX().ok(); B().confetti();
    const gift = Math.random()<.5 ? '⭐' : (STICKER_POOL.find(x=>!S().stickers.includes(x)) || '⭐');
    if (gift!=='⭐') S().stickers.push(gift); else B().addStar(1);
    const s2=S(); s2.dailyGift={date:today,gift}; save();
    setTimeout(()=>{
      box.textContent = gift; box.style.transform='scale(1)';
      og.outerHTML = `<div class="note">${gift==='⭐'?'كسبت نجمة!':'كسبت ستيكر جديد!'} تعالى بكرة</div>`;
    }, 450);
  });

  el.querySelector('#shareStory').addEventListener('click', async ()=>{
    const free = (window.STORIES||[]).filter(x=>x.free)[0] || (window.STORIES||[])[0];
    const url = location.origin + location.pathname + '#/story/' + free.id;
    const text = 'حكاية «'+free.title+'» من تطبيق ابسط طفلك — مجانية لطفلك:\n' + url;
    if (navigator.share){ try { await navigator.share({ title:'ابسط طفلك', text }); return; } catch(e){} }
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
  });
};

window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, {wheel:R.wheel, gifts:R.gifts});
})();
