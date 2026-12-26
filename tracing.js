/* كتابة الحروف والأرقام بالإيد — تتبّع بالإصبع. */
(function(){
'use strict';
function B(){ return window.BULBUL; }
function hh(h){ return B().h(h); }
function SFX(){ return B().SFX; }
function toast(m){ return B().toast(m); }

const LETTERS = ['ا','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ع','غ','ف','ق','ك','ل','م','ن','ه','و','ي'];
const NAMES = {'ا':'أَلِف','ب':'بَاء','ت':'تَاء','ث':'ثَاء','ج':'جِيم','ح':'حَاء','خ':'خَاء','د':'دَال','ذ':'ذَال','ر':'رَاء','ز':'زَاي','س':'سِين','ش':'شِين','ص':'صَاد','ض':'ضَاد','ط':'طَاء','ظ':'ظَاء','ع':'عَين','غ':'غَين','ف':'فَاء','ق':'قَاف','ك':'كَاف','ل':'لَام','م':'مِيم','ن':'نُون','ه':'هَاء','و':'وَاو','ي':'يَاء'};
const DIGITS = ['١','٢','٣','٤','٥','٦','٧','٨','٩','١٠'];
const DNAMES = {'١':'وَاحِد','٢':'اتنين','٣':'تلاتة','٤':'أربعة','٥':'خمسة','٦':'ستة','٧':'سبعة','٨':'تمانية','٩':'تسعة','١٠':'عشرة'};
const DVAL = {'١':1,'٢':2,'٣':3,'٤':4,'٥':5,'٦':6,'٧':7,'٨':8,'٩':9,'١٠':10};

let mode = 'letters';
let cur = 'ا';
const done = {};
const list = ()=> mode==='letters' ? LETTERS : DIGITS;
const nameOf = (c)=> mode==='letters' ? NAMES[c] : DNAMES[c];

function guide(ctx, c){
  ctx.clearRect(0,0,720,720);
  ctx.save();
  ctx.font = '700 430px "Amiri","Noto Naskh Arabic","Arial",sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#EEDCC2';
  ctx.fillText(c, 360, 350);
  ctx.lineWidth = 5;
  ctx.setLineDash([14,12]);
  ctx.strokeStyle = '#C9AE8B';
  ctx.strokeText(c, 360, 350);
  ctx.restore();
  if(mode==='numbers'){
    const n = DVAL[c] || 1;
    ctx.save();
    ctx.fillStyle = '#8B7BD8';
    for(let i=0;i<n;i++){
      const x = 360 - (n-1)*26 + i*52;
      ctx.beginPath(); ctx.arc(x, 660, 15, 0, Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }
}

function maskOf(c){
  const m = document.createElement('canvas');
  m.width = 720; m.height = 720;
  const k = m.getContext('2d');
  k.fillStyle = '#000';
  k.font = '700 430px "Amiri","Noto Naskh Arabic","Arial",sans-serif';
  k.textAlign = 'center';
  k.textBaseline = 'middle';
  k.fillText(c, 360, 350);
  return m;
}

window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, {
  trace: function(){
    B().setTitle('اكتب بإيدك', true);
    const el = hh(`<div>
      <div class="row" style="gap:8px;margin:0 0 8px">
        <button class="btn sm" data-mode="letters">حروف</button>
        <button class="btn sm ghost" data-mode="numbers">أرقام</button>
      </div>
      <div class="row" id="trRow" style="gap:6px;flex-wrap:nowrap;overflow-x:auto;margin-bottom:8px;padding-bottom:4px"></div>
      <div class="card" style="padding:8px">
        <canvas id="trcv" width="720" height="720" style="width:100%;max-width:min(100%,36vh);height:auto;display:block;margin:0 auto;border-radius:18px;background:#fff;touch-action:none;box-shadow:inset 0 0 0 2px #F0E3D4"></canvas>
      </div>
      <div class="row mt8" style="justify-content:center;gap:8px">
        <button class="btn sm ghost" data-act="clear">امسح</button>
        <button class="btn sm" data-act="next">اللي بعده</button>
      </div>
      <div id="trAnimal" class="card center" style="padding:10px;margin-top:8px;display:none"></div>
      <div id="trPraise" class="center" style="display:none;margin-top:10px;font-size:21px;font-weight:900;color:#2BB3A3"></div>
    </div>`);
    B().screen().appendChild(el);
    const cv = el.querySelector('#trcv'), ctx = cv.getContext('2d');
    let mask = maskOf(cur);
    guide(ctx, cur);
    let drawing = false, last = null, ink = 0;


    const GLOBAL_LETTERS = (new Function("try{return typeof LETTERS !== 'undefined' ? LETTERS : null}catch(e){return null}"))();
    function paintAnimal(){
      const box = el.querySelector("#trAnimal");
      if(!box) return;
      if(mode !== "letters"){ box.style.display = "none"; return; }
      const key = (cur === "ا") ? "أ" : cur;
      const A = (GLOBAL_LETTERS || []).find(function(x){ return x.l === key; });
      if(!A){ box.style.display = "none"; return; }
      box.style.display = "block";
      let html = '<div style="display:flex;align-items:center;justify-content:center;gap:10px;margin:2px 0 6px"><span style="font-size:32px">' + A.emoji + '</span><span style="font-weight:900;font-size:20px">' + A.word + '</span></div>';
      if(A.snd) html += '<button class="btn teal sm mt8" id="trSnd">🔊 اسمع صوت ' + A.word + '</button>';
      box.innerHTML = html;
      const b = box.querySelector("#trSnd");
      if(b) b.onclick = function(){ SFX().tap(); try{ if(window.__lastAnimalAudio) window.__lastAnimalAudio.pause(); const au = new Audio(A.snd); window.__lastAnimalAudio = au; au.play().catch(function(){}); }catch(e){} };
    }
    function buildRow(){
      const row = el.querySelector('#trRow');
      row.innerHTML = list().map(c=>`<button class="btn sm ${c===cur?'':'ghost'}" data-c="${c}" style="min-width:40px;padding:6px 8px;flex:none">${c}</button>`).join('');
      row.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>pick(b.dataset.c)));
      const a = row.querySelector('[data-c="'+cur+'"]');
      if(a && a.scrollIntoView) a.scrollIntoView({inline:'center', block:'nearest'});
    }
    function pick(c){
      cur = c;
      el.querySelectorAll('[data-c]').forEach(x=>x.className = 'btn sm ' + (x.dataset.c===cur?'':'ghost'));
      guide(ctx, cur);
      const nm = maskOf(cur);
      const k = mask.getContext('2d');
      k.clearRect(0,0,720,720); k.drawImage(nm,0,0);
      ink = 0;
      var pr0 = document.getElementById('trPraise'); if(pr0){ pr0.style.display='none'; pr0.textContent=''; }
      SFX().tap(); paintAnimal();
    }
    const pos = (ev)=>{
      const r = cv.getBoundingClientRect();
      const t = ev.touches ? ev.touches[0] : ev;
      return { x:(t.clientX - r.left) * cv.width / r.width, y:(t.clientY - r.top) * cv.height / r.height };
    };
    function paint(a,b){
      ctx.strokeStyle = 'rgba(255,122,89,.60)';
      ctx.lineWidth = 24;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      if(b){ ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); } else { ctx.moveTo(a.x-1,a.y); ctx.lineTo(a.x+1,a.y); }
      ctx.stroke();
      if(++ink % 10 === 0) check();
    }
    function check(){
      const d = ctx.getImageData(0,0,720,720).data;
      const m = mask.getContext('2d').getImageData(0,0,720,720).data;
      let hit = 0, need = 0;
      for(let i=0;i<m.length;i+=4){
        if(m[i+3] > 40){ need++; if(d[i+3] > 30) hit++; }
      }
      const pct = need ? hit/need : 0;
      if(pct > 0.42 && !done[mode+cur]){
        done[mode+cur] = true;
        if(SFX().ok) SFX().ok();
        var pr = document.getElementById('trPraise');
        if(pr){ pr.textContent = 'برافو! كتبت ' + nameOf(cur); pr.style.display='block'; }
      }
    }
    cv.addEventListener('pointerdown', ev=>{ ev.preventDefault(); drawing=true; last=pos(ev); paint(last,null); if(cv.setPointerCapture) cv.setPointerCapture(ev.pointerId); });
    cv.addEventListener('pointermove', ev=>{ if(!drawing) return; ev.preventDefault(); const p=pos(ev); paint(last,p); last=p; });
    cv.addEventListener('pointerup', ()=>{ drawing=false; last=null; });
    cv.addEventListener('pointerleave', ()=>{ drawing=false; last=null; });
    el.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{
      mode = b.dataset.mode;
      el.querySelectorAll('[data-mode]').forEach(x=>x.className = 'btn sm ' + (x.dataset.mode===mode?'':'ghost'));
      cur = list()[0];
      mask = maskOf(cur);
      buildRow(); guide(ctx, cur); ink = 0;
      SFX().tap();
    }));
    el.querySelector('[data-act="clear"]').addEventListener('click', ()=>{ guide(ctx,cur); ink=0; var pz=document.getElementById('trPraise'); if(pz){pz.style.display='none';pz.textContent='';} SFX().tap(); });
    el.querySelector('[data-act="next"]').addEventListener('click', ()=>{
      const L = list(); const i = L.indexOf(cur);
      pick(L[(i+1) % L.length]);
    });
    buildRow(); paintAnimal();
  }
});
})();
