/* التلوين، الرسم الحر، والحكايات باسم الطفل. */
(function(){
'use strict';

function B(){ return window.BULBUL; }
function esc(s){ return B().esc(s); }
function hh(h){ return B().h(h); }
function speak(t){ return B().speak(t); }
function SFX(){ return B().SFX; }
function toast(m){ return B().toast(m); }

/* ============ صفحات التلوين ============ */
const INK = '#3D2B24';
function art(shapes){
  return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" class="coloring-svg">
    <rect width="400" height="400" fill="#FFFFFF"/>
    <g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
      ${shapes.map((s,i)=>{
        const fill = s.f === false ? (s.fill || 'none') : '#FFFFFF';
        const extra = s.f === false ? 'pointer-events="none"' : `data-r="${i}"`;
        return `<${s.tag} ${s.a} fill="${fill}" ${extra}/>`;
      }).join('')}
    </g>
  </svg>`;
}

const PAGES = [
  {id:'cat', book:'animals', title:'قِطَّة', svg: art([
    {tag:'ellipse', a:'cx="200" cy="300" rx="95" ry="75"'},
    {tag:'path', a:'d="M292 318 q64 -4 54 -64 q-6 -24 -22 -20 q16 6 16 24 q6 48 -48 56 z"'},
    {tag:'path', a:'d="M150 106 L138 38 L202 80 Z"'},
    {tag:'path', a:'d="M250 106 L262 38 L198 80 Z"'},
    {tag:'circle', a:'cx="200" cy="150" r="70"'},
    {tag:'circle', a:'cx="176" cy="144" r="9"', f:false, fill:'#3D2B24'},
    {tag:'circle', a:'cx="224" cy="144" r="9"', f:false, fill:'#3D2B24'},
    {tag:'path', a:'d="M200 164 l-9 9 h18 z"', f:false, fill:'#EF5B5B'},
    {tag:'path', a:'d="M200 173 q-12 14 -22 2 M200 173 q12 14 22 2"', f:false},
    {tag:'path', a:'d="M158 152 h-40 M158 162 h-42 M242 152 h40 M242 162 h42"', f:false}
  ])},
  {id:'fish', book:'animals', title:'سَمَكَة', svg: art([
    {tag:'ellipse', a:'cx="185" cy="205" rx="105" ry="68"'},
    {tag:'path', a:'d="M290 205 l75 -52 v104 z"'},
    {tag:'path', a:'d="M150 140 q34 -50 66 -6 z"'},
    {tag:'path', a:'d="M160 268 q30 44 58 4 z"'},
    {tag:'circle', a:'cx="88" cy="120" r="16"'},
    {tag:'circle', a:'cx="60" cy="86" r="10"'},
    {tag:'circle', a:'cx="104" cy="72" r="7"'},
    {tag:'circle', a:'cx="140" cy="186" r="10"', f:false, fill:'#3D2B24'},
    {tag:'path', a:'d="M140 220 q18 14 34 0"', f:false},
    {tag:'path', a:'d="M340 280 q-14 -30 6 -54 q10 22 4 54 z"'},
    {tag:'path', a:'d="M60 300 q-16 -34 8 -60 q12 24 6 60 z"'}
  ])},
  {id:'butterfly', book:'animals', title:'فَرَاشَة', svg: art([
    {tag:'path', a:'d="M196 150 q-70 -70 -104 -10 q-20 40 20 56 q-44 22 -14 62 q28 34 98 -30 z"'},
    {tag:'path', a:'d="M204 150 q70 -70 104 -10 q20 40 -20 56 q44 22 14 62 q-28 34 -98 -30 z"'},
    {tag:'path', a:'d="M196 232 q-52 30 -66 66 q44 6 68 -40 z"'},
    {tag:'path', a:'d="M204 232 q52 30 66 66 q-44 6 -68 -40 z"'},
    {tag:'ellipse', a:'cx="200" cy="200" rx="14" ry="62"'},
    {tag:'path', a:'d="M200 140 q-14 -22 -30 -30 M200 140 q14 -22 30 -30"', f:false},
    {tag:'circle', a:'cx="168" cy="106" r="5"', f:false, fill:'#3D2B24'},
    {tag:'circle', a:'cx="232" cy="106" r="5"', f:false, fill:'#3D2B24'}
  ])},
  {id:'house', book:'things', title:'بَيْت', svg: art([
    {tag:'rect', a:'x="90" y="180" width="220" height="160"'},
    {tag:'path', a:'d="M66 186 L200 82 L334 186 Z"'},
    {tag:'rect', a:'x="172" y="248" width="62" height="92"'},
    {tag:'rect', a:'x="112" y="206" width="56" height="56"'},
    {tag:'circle', a:'cx="330" cy="72" r="36"'},
    {tag:'circle', a:'cx="66" cy="230" r="44"'},
    {tag:'rect', a:'x="58" y="266" width="18" height="74"'},
    {tag:'circle', a:'cx="212" cy="60" r="22"'},
    {tag:'circle', a:'cx="240" cy="64" r="16"'}
  ])},
  {id:'flower', book:'things', title:'وَرْدَة', svg: art([
    {tag:'ellipse', a:'cx="200" cy="96" rx="34" ry="30"'},
    {tag:'ellipse', a:'cx="200" cy="204" rx="34" ry="30"'},
    {tag:'ellipse', a:'cx="146" cy="150" rx="34" ry="30"'},
    {tag:'ellipse', a:'cx="254" cy="150" rx="34" ry="30"'},
    {tag:'ellipse', a:'cx="160" cy="106" rx="30" ry="26"'},
    {tag:'ellipse', a:'cx="240" cy="106" rx="30" ry="26"'},
    {tag:'ellipse', a:'cx="160" cy="196" rx="30" ry="26"'},
    {tag:'ellipse', a:'cx="240" cy="196" rx="30" ry="26"'},
    {tag:'circle', a:'cx="200" cy="150" r="34"'},
    {tag:'path', a:'d="M194 184 v150 h12 v-150 z"'},
    {tag:'path', a:'d="M194 246 q-56 -6 -66 -52 q50 2 66 52 z"'},
    {tag:'path', a:'d="M206 268 q56 -6 66 -52 q-50 2 -66 52 z"'}
  ])},
  {id:'car', book:'things', title:'عَرَبِيَّة', svg: art([
    {tag:'path', a:'d="M52 244 q0 -44 44 -44 h58 l34 -50 h74 l38 50 h34 q34 0 34 44 v22 h-316 z"'},
    {tag:'path', a:'d="M168 200 l26 -40 h64 l30 40 z"'},
    {tag:'circle', a:'cx="126" cy="278" r="34"'},
    {tag:'circle', a:'cx="286" cy="278" r="34"'},
    {tag:'circle', a:'cx="126" cy="278" r="12"', f:false},
    {tag:'circle', a:'cx="286" cy="278" r="12"', f:false},
    {tag:'circle', a:'cx="330" cy="230" r="10"'}
  ])}
];

const BOOKS = [
  {id:'animals', title:'كتاب الحيوانات', emoji:'🐾', pages:['cat','fish','butterfly']},
  {id:'things', title:'كتاب الحاجات', emoji:'🏠', pages:['house','flower','car']}
];

const PALETTE = ['#EF5B5B','#FF9F45','#FFD93B','#6FCF7A','#2BB3A3','#3FA5DB','#8B7BD8','#FF9EC4','#8D5A38','#3D2B24','#FFFFFF','#F6DDA8'];

/* ============ الرسم الحر ============ */
function openDraw(){
  B().setTitle('الرسم الحر', true);
  const el = hh(`<div>
    <div class="card" style="padding:10px">
      <canvas id="dcv" width="720" height="900" style="width:100%;height:auto;border-radius:16px;background:#fff;touch-action:none;box-shadow:inset 0 0 0 2px #F0E3D4"></canvas>
    </div>
    <div class="chip-row" id="dpal" style="margin-top:10px">
      ${PALETTE.map((c,i)=>`<button data-c="${c}" style="width:40px;height:40px;border-radius:50%;background:${c};box-shadow:inset 0 0 0 2px rgba(0,0,0,.12)${i===0?',0 0 0 3px #FF7A59':''}"></button>`).join('')}
    </div>
    <div class="row mt8" style="justify-content:center;gap:8px">
      <button class="btn sm ghost" data-w="6">رفيع</button>
      <button class="btn sm" data-w="16">وسط</button>
      <button class="btn sm ghost" data-w="34">تخين</button>
    </div>
    <div class="row mt8" style="justify-content:center;gap:8px">
      <button class="btn sm ghost" data-act="undo">↩︎ تراجع</button>
      <button class="btn sm ghost" data-act="clear">امسح الكل</button>
      <button class="btn sm teal" data-act="save">احفظ</button>
    </div>
  </div>`);
  B().screen().appendChild(el);
  const cv = el.querySelector('#dcv'), ctx = cv.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0,0,cv.width,cv.height);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  let color = PALETTE[0], width = 16, drawing = false, last = null;
  const undo = [];

  const pos = (ev) => {
    const r = cv.getBoundingClientRect();
    const t = ev.touches ? ev.touches[0] : ev;
    return { x:(t.clientX - r.left) * (cv.width/r.width), y:(t.clientY - r.top) * (cv.height/r.height) };
  };
  const start = (ev) => { ev.preventDefault(); drawing = true; last = pos(ev);
    undo.push(ctx.getImageData(0,0,cv.width,cv.height)); if (undo.length>10) undo.shift(); };
  const move = (ev) => {
    if (!drawing) return; ev.preventDefault();
    const p = pos(ev);
    ctx.strokeStyle = color; ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(last.x,last.y); ctx.lineTo(p.x,p.y); ctx.stroke();
    last = p;
  };
  const end = () => { drawing = false; };
  cv.addEventListener('mousedown', start); cv.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end);
  cv.addEventListener('touchstart', start, {passive:false});
  cv.addEventListener('touchmove', move, {passive:false});
  cv.addEventListener('touchend', end);

  el.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>{
    color = b.dataset.c;
    el.querySelectorAll('[data-c]').forEach(x=>x.style.boxShadow = 'inset 0 0 0 2px rgba(0,0,0,.12)');
    b.style.boxShadow = 'inset 0 0 0 2px rgba(0,0,0,.12), 0 0 0 3px #FF7A59';
    SFX().tap();
  }));
  el.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('click',()=>{
    width = +b.dataset.w;
    el.querySelectorAll('[data-w]').forEach(x=>x.className = 'btn sm ghost');
    b.className = 'btn sm'; SFX().tap();
  }));
  el.querySelector('[data-act="undo"]').addEventListener('click',()=>{
    const img = undo.pop(); if (img) ctx.putImageData(img,0,0);
  });
  el.querySelector('[data-act="clear"]').addEventListener('click',()=>{
    undo.push(ctx.getImageData(0,0,cv.width,cv.height));
    ctx.fillStyle='#fff'; ctx.fillRect(0,0,cv.width,cv.height);
  });
  el.querySelector('[data-act="save"]').addEventListener('click',()=>{
    cv.toBlob((blob)=>{
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'bulbul-drawing.png'; a.click();
      setTimeout(()=>URL.revokeObjectURL(url), 4000);
      toast('اتحفظت الصورة');
    }, 'image/png');
  });
}

const R = {};

R.coloring = function(){
  if (!window.COMMERCE.hasAccess('coloring')) return B().lockedScreen('pack:coloring');
  B().setTitle('كتب التلوين', true);
  const el = hh(`<div>
    <div class="hint" style="margin:0 0 12px">اختار كتاب، وبعدين لوّن بإيدك.</div>
    ${BOOKS.map(b=>`<div class="card mt14">
      <div style="font-weight:900;font-size:19px">${b.emoji} ${esc(b.title)}</div>
      <div class="grid2 mt8">
        ${b.pages.map(pid=>{
          const p = PAGES.find(x=>x.id===pid);
          return `<button class="gcard" data-page="${p.id}" data-test="coloring-${p.id}">
            <span style="width:100%">${p.svg}</span>
            <span class="g-ti">${esc(p.title)}</span>
          </button>`;
        }).join('')}
      </div>
    </div>`).join('')}
    <button class="btn wide mt14" data-act="draw">رسم حر (من غير تلوين)</button>
  </div>`);
  B().screen().appendChild(el);
  el.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>{ SFX().tap(); B().go('#/coloring/'+b.dataset.page); }));
  el.querySelector('[data-act="draw"]').addEventListener('click', openDraw);
};

R.coloringPage = function(id){
  if (!window.COMMERCE.hasAccess('coloring')) return B().lockedScreen('pack:coloring');
  const page = PAGES.find(p=>p.id===id) || PAGES[0];
  B().setTitle(page.title, true);
  let color = PALETTE[0];
  const undo = [];
  const el = hh(`<div>
    <div class="card" style="padding:8px">
      <div id="colHost">${page.svg}</div>
    </div>
    <div class="chip-row" id="pal" style="margin-top:10px">
      ${PALETTE.map((c,i)=>`<button data-c="${c}" style="width:38px;height:38px;border-radius:50%;background:${c};box-shadow:inset 0 0 0 2px rgba(0,0,0,.12)${i===0?',0 0 0 3px #FF7A59':''}"></button>`).join('')}
    </div>
    <div class="row mt8" style="justify-content:center;gap:8px">
      <button class="btn sm ghost" data-act="undo">↩︎ تراجع</button>
      <button class="btn sm ghost" data-act="reset">امسح</button>
      <button class="btn sm teal" data-act="save">احفظ</button>
    </div>
    <button class="btn ghost wide mt14" data-go="#/coloring">رجوع للكتاب</button>
  </div>`);
  B().screen().appendChild(el);

  const host = el.querySelector('#colHost');
  const svg = host.querySelector('svg');
  svg.style.width = '100%'; svg.style.height = 'auto';
  svg.querySelectorAll('[data-r]').forEach(r=>{
    r.style.cursor = 'pointer';
    r.addEventListener('click', ()=>{
      undo.push([r, r.getAttribute('fill')]);
      r.setAttribute('fill', color);
      SFX().tap();
    });
  });
  el.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>{
    color = b.dataset.c;
    el.querySelectorAll('[data-c]').forEach(x=>x.style.boxShadow='inset 0 0 0 2px rgba(0,0,0,.12)');
    b.style.boxShadow = 'inset 0 0 0 2px rgba(0,0,0,.12), 0 0 0 3px #FF7A59';
    SFX().tap();
  }));
  el.querySelector('[data-act="undo"]').addEventListener('click', ()=>{
    const it = undo.pop(); if (it) it[0].setAttribute('fill', it[1] || '#FFFFFF');
  });
  el.querySelector('[data-act="reset"]').addEventListener('click', ()=>{
    svg.querySelectorAll('[data-r]').forEach(r=>r.setAttribute('fill','#FFFFFF'));
    undo.length = 0;
  });
  el.querySelector('[data-act="save"]').addEventListener('click', ()=>{
    const clone = svg.cloneNode(true);
    clone.setAttribute('width','800'); clone.setAttribute('height','800');
    clone.querySelectorAll('[data-r]').forEach(r=>{ r.removeAttribute('data-r'); r.style.cursor=''; });
    const str = new XMLSerializer().serializeToString(clone);
    const img = new Image();
    img.onload = ()=>{
      const cv = document.createElement('canvas'); cv.width = 800; cv.height = 800;
      const ctx = cv.getContext('2d');
      ctx.fillStyle='#fff'; ctx.fillRect(0,0,800,800);
      ctx.drawImage(img,0,0,800,800);
      cv.toBlob((blob)=>{
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = 'bulbul-coloring.png'; a.click();
        setTimeout(()=>URL.revokeObjectURL(url), 4000);
        toast('اتحفظت الصورة');
      },'image/png');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(str);
  });
};

window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, R, {draw: openDraw});
window.CREATIVE = { PAGES, BOOKS, openDraw, PALETTE };
})();
