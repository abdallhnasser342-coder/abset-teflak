/* حكايات باسم الطفل — قوالب أصلية مع اسم الطفل جوه الحكاية. */
(function(){
'use strict';
function B(){ return window.BULBUL; }
function esc(s){ return B().esc(s); }
function hh(h){ return B().h(h); }
function speak(t){ return B().speak(t); }
function SFX(){ return B().SFX; }
function toast(m){ return B().toast(m); }

const TEMPLATES = [
  {id:'star', title:'{name} والنَّجمة السحرية', emoji:'🌟',
   pages:[
    {t:'كان {g:بطل|بطلة} صغير اسمه {name}، قاعد في أوضته وبص على السما.', s:{sky:'room',ground:'floor',items:[{t:'CH',x:200,y:270,s:1.6},{t:'moon',x:320,y:90,s:0.8}]}},
    {t:'لقى نجمة صغيرة واقعة جنب الشباك، {g:وقال|وقالت}: تعالى، أنا هساعدك ترجعي مكانك.', s:{sky:'night',ground:'sand',items:[{t:'CH',x:150,y:270,s:1.5},{t:'star',x:290,y:120,s:1}]}},
    {t:'{g:شال|شالت} النجمة و{g:طلع|طلعت} على السطوح، وعدّ: واحد، اتنين، تلاتة…', s:{sky:'night',ground:'sand',items:[{t:'CH',x:200,y:275,s:1.6},{t:'star',x:200,y:70,s:1.1}]}},
    {t:'النجمة طلعت لفوق، وغنّت لـ{name} أغنية حلوة.', s:{sky:'night',ground:'sand',items:[{t:'star',x:200,y:130,s:1.8},{t:'moon',x:320,y:80,s:0.7}]}},
    {t:'ومن يومها، كل ما {name} {g:يبص|تبص} للسما، يلاقي النجمة بترمش له.', s:{sky:'day',ground:'grass',items:[{t:'CH',x:170,y:270,s:1.6},{t:'sun',x:320,y:80,s:0.9}]}}
   ]},
  {id:'zoo', title:'{name} في حَديقة الحَيَوانات', emoji:'🦁',
   pages:[
    {t:'{name} راح حديقة الحيوانات مع ماما.', s:{sky:'day',ground:'grass',items:[{t:'CH',x:150,y:270,s:1.5},{t:'house',x:320,y:265,s:1}]}},
    {t:'شاف فيل كبير، والفيل شاله بالخرطوم ورفعه لفوق.', s:{sky:'day',ground:'grass',items:[{t:'CH',x:120,y:270,s:1.3},{t:'elephant',x:280,y:275,s:1.6}]}},
    {t:'وشاف زرافة طويلة، وطلب منها تجيب له تفاحة من فوق الشجرة.', s:{sky:'day',ground:'grass',items:[{t:'CH',x:110,y:270,s:1.3},{t:'giraffe',x:290,y:280,s:1.7}]}},
    {t:'وشاف قطة صغيرة لوحدها، {g:خاف|خافت} عليها و{g:خدها|خدتها} معاه.', s:{sky:'day',ground:'grass',items:[{t:'CH',x:150,y:270,s:1.4},{t:'cat',x:300,y:275,s:1.2}]}},
    {t:'رجع البيت مبسوط، وحكى لكل أصحابه عن يومه.', s:{sky:'sunset',ground:'grass',items:[{t:'CH',x:200,y:270,s:1.6},{t:'sun',x:70,y:80,s:0.8}]}}
   ]},
  {id:'sea', title:'{name} والبحر', emoji:'🌊',
   pages:[
    {t:'{name} راح البحر أول مرة، وشاف ميّة كبيرة أوي.', s:{sky:'day',ground:'sea',items:[{t:'CH',x:150,y:265,s:1.4},{t:'sun',x:330,y:70,s:0.9}]}},
    {t:'عمل قلعة من الرمل، وحطّ عليها علم أحمر.', s:{sky:'day',ground:'sand',items:[{t:'CH',x:130,y:270,s:1.4},{t:'castle',x:280,y:280,s:1.5}]}},
    {t:'جات موجة كبيرة… وخدت العلم!', s:{sky:'day',ground:'sea',items:[{t:'CH',x:120,y:265,s:1.3},{t:'boat',x:290,y:240,s:1.3}]}},
    {t:'{name} {g:ضحك|ضحكت}، وعمل علم تاني، ووقف يستنى الموجة.', s:{sky:'day',ground:'sand',items:[{t:'CH',x:170,y:270,s:1.5},{t:'star',x:300,y:265,s:0.6}]}},
    {t:'والشمس غربت، {g:وقال|وقالت}: أحلى يوم في حياتي.', s:{sky:'sunset',ground:'sea',items:[{t:'CH',x:150,y:265,s:1.4},{t:'sun',x:300,y:160,s:1.3},{t:'palm',x:60,y:270,s:1.1}]}}
   ]}
];

function sub(text, name, gender){
  return String(text)
    .replace(/\{g:([^|}]*)\|([^}]*)\}/g, (m,a,b)=> gender==='girl' ? b : a)
    .replace(/\{name\}/g, name || 'حبيبي');
}
function sceneFor(spec, gender){
  const items = spec.items.map(it => it.t === 'CH'
    ? {t: gender==='girl' ? 'girl' : 'boy', x:it.x, y:it.y, s:it.s}
    : it);
  return window.ART.scene({sky:spec.sky, ground:spec.ground, items});
}
function wrapText(ctx, text, x, y, maxW, lh){
  const words = String(text).split(' ');
  let line = '', lines = [];
  for (const w of words){
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line){ lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  lines.forEach((l,i)=> ctx.fillText(l, x, y + i*lh));
}
function coverCanvas(tpl, name, gender){
  return new Promise((resolve)=>{
    const W = 900, H = 1200;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0,0,0,H);
    if (gender==='girl'){ g.addColorStop(0,'#FFE7F1'); g.addColorStop(1,'#FFD3C4'); }
    else { g.addColorStop(0,'#DFF3FF'); g.addColorStop(1,'#FFF0D6'); }
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
    const svg = sceneFor(tpl.pages[0].s, gender).replace('<svg ', '<svg width="800" height="600" ');
    const img = new Image();
    img.onload = ()=>{
      ctx.save();
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(50, 90, 800, 600, 40); else ctx.rect(50,90,800,600);
      ctx.clip();
      ctx.drawImage(img, 50, 90, 800, 600);
      ctx.restore();
      ctx.textAlign = 'center'; ctx.direction = 'rtl';
      ctx.fillStyle = '#3D2B24';
      ctx.font = '900 62px system-ui, "Noto Kufi Arabic", sans-serif';
      wrapText(ctx, sub(tpl.title, name, gender), W/2, 790, 780, 74);
      ctx.font = '700 44px system-ui, "Noto Kufi Arabic", sans-serif';
      ctx.fillStyle = '#6B5449';
      ctx.fillText('حكاية باسم ' + (name||'حبيبي'), W/2, 1010);
      ctx.font = '800 34px system-ui, sans-serif';
      ctx.fillStyle = '#E85C3B';
      ctx.fillText('ابسط طفلك', W/2, 1100);
      resolve(cv);
    };
    img.onerror = ()=> resolve(cv);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
}

const R = {};

R.personal = function(){
  if (!window.COMMERCE.hasAccess('personal')) return B().lockedScreen('pack:personal');
  B().setTitle('حكاية باسم طفلك', true);
  const s = B().S;
  const el = hh(`<div>
    <div class="card">
      <div style="font-weight:900;font-size:19px">حكاية فيها اسم طفلك</div>
      <div class="note">اكتب الاسم، اختار ولد ولا بنت، وابسط طفلك هيحكاها بالاسم.</div>
      <input class="input mt14" id="pn" maxlength="14" placeholder="اسم الطفل" value="${esc(s.child.name||'')}">
      <div class="chip-row" id="pg">
        <button class="chip ${s.child.gender!=='girl'?'on':''}" data-g="boy">ولد</button>
        <button class="chip ${s.child.gender==='girl'?'on':''}" data-g="girl">بنت</button>
      </div>
    </div>
    <h2 class="sec">اختار الحكاية</h2>
    ${TEMPLATES.map(t=>`<button class="gcard mt8" style="width:100%;flex-direction:row;gap:12px;text-align:right" data-tpl="${t.id}">
      <span class="g-ic">${t.emoji}</span>
      <span style="flex:1">
        <span class="g-ti" style="display:block">${esc(sub(t.title, s.child.name || 'حبيبي', s.child.gender||'boy'))}</span>
        <span class="g-sub">${t.pages.length} صفحات · بصوت ابسط طفلك</span>
      </span>
      <span style="font-size:22px">‹</span>
    </button>`).join('')}
  </div>`);
  B().screen().appendChild(el);

  let gender = s.child.gender || 'boy';
  el.querySelectorAll('[data-g]').forEach(b=>b.addEventListener('click',()=>{
    gender = b.dataset.g;
    el.querySelectorAll('[data-g]').forEach(x=>x.classList.toggle('on', x===b));
    SFX().tap();
  }));
  el.querySelectorAll('[data-tpl]').forEach(b=>b.addEventListener('click',()=>{
    const name = (el.querySelector('#pn').value||'').trim() || s.child.name || 'حبيبي';
    B().S.child.gender = gender; B().S.child.name = B().S.child.name || name; B().save();
    B().go('#/personal-book/' + b.dataset.tpl + '/' + encodeURIComponent(name) + '/' + gender);
  }));
};

R.personalBook = function(rest){
  if (!window.COMMERCE.hasAccess('personal')) return B().lockedScreen('pack:personal');
  const parts = String(rest||'').split('/');
  const tpl = TEMPLATES.find(t=>t.id===parts[0]) || TEMPLATES[0];
  const name = decodeURIComponent(parts[1] || '') || 'حبيبي';
  const gender = parts[2] === 'girl' ? 'girl' : 'boy';
  let page = 0;
  B().setTitle(sub(tpl.title, name, gender), true);
  const el = hh(`<div class="screen reader" style="padding:10px 16px 18px">
    <div class="reader-art" id="pa"></div>
    <div class="dots" id="pd"></div>
    <div class="reader-text" id="pt"></div>
    <div class="reader-nav">
      <button class="icon-btn" id="pPrev">→</button>
      <button class="big-play" id="pPlay">🔊</button>
      <button class="icon-btn" id="pNext">←</button>
    </div>
    <button class="btn ghost wide mt14" id="pShare">شارك الغلاف 📤</button>
  </div>`);
  B().screen().appendChild(el);

  function paint(say){
    const p = tpl.pages[page];
    el.querySelector('#pa').innerHTML = sceneFor(p.s, gender);
    el.querySelector('#pt').textContent = sub(p.t, name, gender);
    el.querySelector('#pd').innerHTML = tpl.pages.map((_,i)=>`<i class="${i===page?'on':''}"></i>`).join('');
    if (say) speak(sub(p.t, name, gender));
  }
  el.querySelector('#pPrev').addEventListener('click',()=>{ if(page>0){page--; paint(true);} });
  el.querySelector('#pNext').addEventListener('click',()=>{ if(page<tpl.pages.length-1){page++; paint(true);} else { B().confetti(); SFX().win(); toast('خلصت الحكاية ⭐'); } });
  el.querySelector('#pPlay').addEventListener('click',()=>paint(true));
  el.querySelector('#pShare').addEventListener('click', async ()=>{
    toast('بنجهّز الغلاف…');
    const cv = await coverCanvas(tpl, name, gender);
    cv.toBlob(async (blob)=>{
      const file = new File([blob], 'abset-teflak-cover.png', {type:'image/png'});
      if (navigator.canShare && navigator.canShare({files:[file]})){
        try { await navigator.share({ files:[file], title: sub(tpl.title,name,gender), text:'حكاية من ابسط طفلك' }); return; } catch(e){}
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'abset-teflak-cover.png'; a.click();
      setTimeout(()=>URL.revokeObjectURL(url), 5000);
      toast('الغلاف اتحفظ — ابعته واتساب');
    }, 'image/png');
  });
  paint(true);
};

window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, {personal: R.personal, personalBook: R.personalBook});
window.PERSONAL = { TEMPLATES, sub, sceneFor, coverCanvas };
})();
