/* كتابة الحروف بالإيد — تتبّع الحرف بالإصبع. */
(function(){
'use strict';
function B(){ return window.BULBUL; }
function hh(h){ return B().h(h); }
function SFX(){ return B().SFX; }
function toast(m){ return B().toast(m); }

const LETTERS = ['ا','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ع','غ','ف','ق','ك','ل','م','ن','ه','و','ي'];
const NAMES = {'ا':'أَلِف','ب':'بَاء','ت':'تَاء','ث':'ثَاء','ج':'جِيم','ح':'حَاء','خ':'خَاء','د':'دَال','ذ':'ذَال','ر':'رَاء','ز':'زَاي','س':'سِين','ش':'شِين','ص':'صَاد','ض':'ضَاد','ط':'طَاء','ظ':'ظَاء','ع':'عَين','غ':'غَين','ف':'فَاء','ق':'قَاف','ك':'كَاف','ل':'لَام','م':'مِيم','ن':'نُون','ه':'هَاء','و':'وَاو','ي':'يَاء'};

let cur = 'ا';
let done = {};

function drawGuide(ctx, letter){
  ctx.clearRect(0,0,720,720);
  ctx.save();
  ctx.fillStyle = '#E9D6BE';
  ctx.font = '700 470px "Amiri","Noto Naskh Arabic","Arial",sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, 360, 380);
  ctx.strokeStyle = '#D9C2A4';
  ctx.lineWidth = 3;
  ctx.setLineDash([10,10]);
  ctx.strokeText(letter, 360, 380);
  ctx.restore();
}

function maskOf(letter){
  const m = document.createElement('canvas');
  m.width = 720; m.height = 720;
  const c = m.getContext('2d');
  c.fillStyle = '#000';
  c.font = '700 470px "Amiri","Noto Naskh Arabic","Arial",sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(letter, 360, 380);
  return m;
}

window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, {
  trace: function(){
    B().setTitle('اكتب الحرف', true);
    const el = hh(`<div>
      <div class="hint" style="margin:0 0 10px">امشي بإيدك على الحرف، وشوفه بيلمع.</div>
      <div class="row" style="gap:6px;flex-wrap:nowrap;overflow-x:auto;margin-bottom:8px;padding-bottom:4px" id="trLetters">
        ${LETTERS.map(l=>`<button class="btn sm ${l===cur?'':'ghost'}" data-l="${l}" style="min-width:40px;padding:6px 8px">${l}</button>`).join('')}
      </div>
      <div class="card" style="padding:10px">
        <canvas id="trcv" width="720" height="720" style="width:100%;max-width:min(100%,52vh);height:auto;display:block;margin:0 auto;border-radius:18px;background:#fff;touch-action:none;box-shadow:inset 0 0 0 2px #F0E3D4"></canvas>
      </div>
      <div class="row mt8" style="justify-content:center;gap:8px">
        <button class="btn sm ghost" data-act="clear">امسح</button>
        <button class="btn sm" data-act="next">الحرف اللي بعده</button>
      </div>
      <div class="note center mt8" id="trMsg">حرف ${NAMES[cur]}</div>
    </div>`);
    B().screen().appendChild(el);
    const cv = el.querySelector('#trcv'), ctx = cv.getContext('2d');
    const mask = maskOf(cur);
    drawGuide(ctx, cur);
    let drawing = false, last = null, ink = 0;
    const pos = (ev)=>{
      const r = cv.getBoundingClientRect();
      const t = ev.touches ? ev.touches[0] : ev;
      return { x:(t.clientX - r.left) * cv.width / r.width, y:(t.clientY - r.top) * cv.height / r.height };
    };
    function paint(a,b){
      ctx.strokeStyle = '#FF7A59';
      ctx.lineWidth = 30;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      if(b){ ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); }
      else { ctx.moveTo(a.x-1,a.y); ctx.lineTo(a.x+1,a.y); }
      ctx.stroke();
      ink++;
      if(ink % 12 === 0) check();
    }
    function check(){
      const d = ctx.getImageData(0,0,720,720).data;
      const m = mask.getContext('2d').getImageData(0,0,720,720).data;
      let hit = 0, need = 0;
      for(let i=0;i<m.length;i+=4){
        if(m[i+3] > 40){ need++; if(d[i+3] > 0 && (d[i] > 200)) hit++; }
      }
      const pct = need ? hit/need : 0;
      if(pct > 0.42 && !done[cur]){
        done[cur] = true;
        SFX().ok && SFX().ok();
        toast('برافو! كتبت ' + NAMES[cur]);
        el.querySelector('#trMsg').textContent = 'برافو! كتبت حرف ' + NAMES[cur];
      }
    }
    cv.addEventListener('pointerdown', ev=>{ ev.preventDefault(); drawing=true; last=pos(ev); paint(last,null); cv.setPointerCapture && cv.setPointerCapture(ev.pointerId); });
    cv.addEventListener('pointermove', ev=>{ if(!drawing) return; ev.preventDefault(); const p=pos(ev); paint(last,p); last=p; });
    cv.addEventListener('pointerup', ()=>{ drawing=false; last=null; });
    cv.addEventListener('pointerleave', ()=>{ drawing=false; last=null; });
    el.querySelectorAll('[data-l]').forEach(b=>b.addEventListener('click',()=>{
      cur = b.dataset.l;
      el.querySelectorAll('[data-l]').forEach(x=>x.className = 'btn sm ' + (x.dataset.l===cur?'':'ghost'));
      drawGuide(ctx, cur);
      const nm = maskOf(cur);
      mask.getContext('2d').clearRect(0,0,720,720);
      mask.getContext('2d').drawImage(nm,0,0);
      ink = 0;
      el.querySelector('#trMsg').textContent = 'حرف ' + NAMES[cur];
      SFX().tap();
    }));
    el.querySelector('[data-act="clear"]').addEventListener('click', ()=>{ drawGuide(ctx,cur); ink=0; SFX().tap(); });
    el.querySelector('[data-act="next"]').addEventListener('click', ()=>{
      const i = LETTERS.indexOf(cur);
      const nx = LETTERS[(i+1) % LETTERS.length];
      el.querySelector('[data-l="'+nx+'"]').click();
    });
  }
});
})();
