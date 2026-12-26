/* ألعاب وأناشيد إضافية + المكتبة + الإعدادات */
(function(){
'use strict';
function B(){ return window.BULBUL; }
function S(){ return window.BULBUL.S; }
function save(){ window.BULBUL.save(); }
function esc(s){ return window.BULBUL.esc(s); }
function hh(h){ return window.BULBUL.h(h); }
function toast(m){ return window.BULBUL.toast(m); }
function speak(t){ return window.BULBUL.speak(t); }
function SFX(){ return window.BULBUL.SFX; }
const arNum = n => window.BULBUL.arNum(n);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const sh=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const ageOf=()=> (S().child.age||4);

/* ---------- أناشيد إضافية ---------- */
const MORE_SONGS = [
  {id:'hands', title:'إيديّا', emoji:'👐',
   lines:['إيديّا إيديّا، بغسلها كل يوم،','بإيديّا بساعد، وبإيديّا بسلّم،','بإيديّا برسم، وبإيديّا بحضن،','إيديّا إيديّا، أحلى إيدين.']},
  {id:'colors-song', title:'الألوان', emoji:'🎨',
   lines:['أحمر زي التفاحة، أصفر زي الشمس،','أزرق زي السما، أخضر زي الشجر،','برتقاني زي البرتقان، بنفسجي زي الورد،','الدنيا مليانة ألوان، وكل لون له حكاية.']},
  {id:'count-song', title:'نعدّ للعشرة', emoji:'🔢',
   lines:['واحد تفاحة، اتنين تفاحتين،','تلاتة موزة، أربعة بطتين،','خمسة عصافير، ستة فراشات،','سبعة نجوم، تمانية وردات،','تسعة أحلام، عشرة ساعات نوم.']},
  {id:'clean-song', title:'أنا نضيف', emoji:'🧼',
   lines:['أغسل إيديا قبل الأكل،','أغسل سناني قبل النوم،','ألبس هدومي لوحدي،','وأنا نضيف وبحب النضافة.']},
  {id:'share-song', title:'أشارك', emoji:'🤝',
   lines:['لما معايا لعبة، بشاركها مع صاحبي،','لما معايا حلو، بقسّمه نصين،','اللي بشارك، بيلاقي أصحاب كتير،','والفرحة بتكبر لما نتشارك.']},
  {id:'sleep-song', title:'وقت النوم', emoji:'🌙',
   lines:['الشمس نامت، والقمر طلع،','النجوم بترمش، والدنيا سكتت،','أنا هنام، وأحلم حلو،','وبكرة الصبح، هصحى وألعب.']},
  {id:'family-song', title:'عيلتنا', emoji:'👨‍👩‍👧',
   lines:['ماما وبابا، وتيتا وجدي،','كلهم بيحبوني، وأنا بحبهم،','بنضحك وبنلعب، وبنعمل أكل،','عيلتنا أحلى عيلة.']}
];
if (window.SONGS) window.SONGS.push(...MORE_SONGS);

/* ---------- ألعاب إضافية ---------- */
const G = window.GAME_IMPL;

G.tapcount = function(host, api){
  api.setTotal(5);
  let round=0;
  function paint(){
    const n = rnd(3, ageOf()<4 ? 6 : 10);
    const emoji = ['🍎','⭐','🐟','🌸','🎈'][rnd(0,4)];
    let tapped = 0;
    host.innerHTML = `<div class="prompt">دوس على كل ${emoji} واحد واحد</div>
      <div class="count-row" id="tc">${Array.from({length:n},(_,i)=>`<button class="count-obj" data-i="${i}" style="background:#fff;border-radius:16px;padding:6px 10px;box-shadow:0 4px 0 #EADCCB">${emoji}</button>`).join('')}</div>
      <div class="hint" id="tch">لسه ما دوستش على حاجة</div>`;
    const box = host.querySelector('#tc'), hint = host.querySelector('#tch');
    box.querySelectorAll('[data-i]').forEach(b=>b.addEventListener('click',()=>{
      if (b.dataset.done) return;
      b.dataset.done='1'; b.style.opacity=.35; tapped++;
      api.sfx.ok(); speak(arNum(tapped));
      hint.textContent = 'عدّيت ' + arNum(tapped);
      if (tapped===n){
        api.round(); round++;
        setTimeout(()=>{ if (round>=5) api.finish(); else paint(); }, 700);
      }
    }));
  }
  paint();
};

G.biggest = function(host, api){
  api.setTotal(6);
  let round=0;
  function paint(){
    const mode = ['big','tall'][rnd(0,1)];
    const emojis = ['🐘','🐭','🐢','🐰','🌳','🌸','🎈','⭐'];
    const base = sh(emojis).slice(0,3);
    const sizes = sh([64,96,132]);
    const correctIdx = sizes.indexOf(132);
    host.innerHTML = `<div class="prompt">${mode==='big' ? 'مين الأكبر؟' : 'مين الأطول؟'}</div>
      <div class="board" style="grid-template-columns:repeat(3,1fr);align-items:end">
        ${base.map((e,i)=>`<button class="opt" data-ok="${i===correctIdx?1:0}" style="width:104px;height:150px;background:none;box-shadow:none">
          <span style="font-size:${sizes[i]}px;line-height:1">${e}</span></button>`).join('')}
      </div>`;
    host.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{
      const ok=b.dataset.ok==='1';
      b.classList.add(ok?'ok':'no');
      if (ok){ api.sfx.ok(); speak('صح'); api.round(); round++; setTimeout(()=>{ if(round>=6) api.finish(); else paint(); },550); }
      else { api.sfx.no(); setTimeout(()=>b.classList.remove('no'),400); }
    }));
  }
  paint();
};

G.pattern = function(host, api){
  api.setTotal(5);
  let round=0;
  function paint(){
    const pool = ['🍎','⭐','🐟','🌸','🎈','🍌'];
    const a = pool[rnd(0,pool.length-1)];
    let b = pool[rnd(0,pool.length-1)]; while (b===a) b = pool[rnd(0,pool.length-1)];
    const seq = [a,b,a,b,a];
    const answer = b;
    const opts = sh([a,b,...sh(pool.filter(x=>x!==a&&x!==b)).slice(0,1)]);
    host.innerHTML = `<div class="prompt">كمّل السلسلة</div>
      <div class="count-row" style="font-size:38px">${seq.map(x=>`<span>${x}</span>`).join('')}<span style="font-size:38px;color:#C9B6A4">؟</span></div>
      <div class="board" style="grid-template-columns:repeat(3,1fr);margin-top:14px">
        ${opts.map(o=>`<button class="opt" data-ok="${o===answer?1:0}" style="width:96px;height:96px;font-size:44px">${o}</button>`).join('')}
      </div>`;
    host.querySelectorAll('.opt').forEach(btn=>btn.addEventListener('click',()=>{
      const ok=btn.dataset.ok==='1';
      btn.classList.add(ok?'ok':'no');
      if (ok){ api.sfx.ok(); api.round(); round++; setTimeout(()=>{ if(round>=5) api.finish(); else paint(); },600); }
      else { api.sfx.no(); setTimeout(()=>btn.classList.remove('no'),400); }
    }));
  }
  paint();
};

/* ---------- المكتبة ---------- */
function norm(s){ return String(s||'').replace(/[\u064B-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim(); }

function libraryItems(){
  const out = [];
  (window.STORIES||[]).forEach(s=>out.push({type:'story', title:s.title, emoji:s.emoji||'📖', route:'#/story/'+s.id, ages:[2,7], key:'story:'+s.id, cover:()=>{ const c=window.COVERS&&window.COVERS[s.id]; return c?`<img src="${c}" alt="" style="width:100%;height:100%;object-fit:cover">`:window.ART.scene(s.pages[0].s); }}));
  ((window.CREATIVE&&window.CREATIVE.PAGES)||[]).forEach(p=>out.push({type:'coloring', title:p.title, emoji:'🖍️', route:'#/coloring/'+p.id, ages:[2,6], key:'coloring', cover:()=>p.svg}));
  const games = [
    ['memory','لعبة الذاكرة','🃏'],['count','نعدّ مع بعض','🔢'],['find','ابحث عن المختلف','🔍'],
    ['action','بلالين وحركة','🎈'],['tapcount','عدّ واضغط','👆'],['biggest','مين الأكبر','📏'],
    ['pattern','كمّل السلسلة','➡️'],['letter','حرف وصورة','🔤'],['sort','ألوان وأشكال','🎨'],['puzzle','ركّب الصورة','🧩']
  ];
  games.forEach(([id,title,emoji])=>{
    const item = id==='memory' ? null : 'game:'+id;
    out.push({type:'game', title, emoji, route:'#/game/'+id, ages:[3,7], key:item, cover:null});
  });
  ((window.SONGS)||[]).forEach(s=>out.push({type:'song', title:s.title, emoji:s.emoji||'🎵', route:'#/songs', ages:[2,6], key:'song:'+s.id, cover:null}));
  [['#/letters','الحروف العربية','🔤'],['#/numbers','الأرقام','🔢'],['#/colors','الألوان','🎨'],['#/shapes','الأشكال','⭐'],
   ['#/animals','الحيوانات','🐾'],['#/fruits','فواكه وخضار','🍎'],['#/body','جسم الإنسان','✋'],['#/manners','آداب وسلوك','💛']]
   .forEach(([route,title,emoji])=>out.push({type:'learn', title, emoji, route, ages:[2,7], key:null, cover:null}));
  return out;
}

const TYPES = [['all','الكل'],['story','حكايات'],['coloring','تلوين'],['game','ألعاب'],['song','أناشيد'],['learn','تعلّم']];
const AGES = [['all','كل الأعمار'],[2,'٢-٣'],[3,'٣-٤'],[4,'٤-٥'],[5,'٥-٦'],[6,'٦-٧']];

const R = {};

R.library = function(){
  B().setTitle('المكتبة', true);
  const all = libraryItems();
  let type='all', age='all', q='';
  const el = hh(`<div>
    <input class="input" id="lq" placeholder="دوّر على حكاية أو لعبة…" style="margin-bottom:8px">
    <div class="chip-row" id="ltypes" style="justify-content:flex-start">
      ${TYPES.map(([k,l])=>`<button class="chip ${k==='all'?'on':''}" data-type="${k}">${l}</button>`).join('')}
    </div>
    <div class="chip-row" id="lages" style="justify-content:flex-start">
      ${AGES.map(([k,l])=>`<button class="chip ${k==='all'?'on':''}" data-age="${k}">${l}</button>`).join('')}
    </div>
    <div id="lres"></div>
  </div>`);
  B().screen().appendChild(el);

  function paint(){
    const rows = all.filter(it=>{
      if (type!=='all' && it.type!==type) return false;
      if (age!=='all' && !(it.ages[0]<=+age && it.ages[1]>=+age)) return false;
      if (q && !norm(it.title).includes(norm(q))) return false;
      return true;
    });
    const groups = {};
    rows.forEach(r=>{ (groups[r.type]=groups[r.type]||[]).push(r); });
    const label = {story:'حكايات',coloring:'تلوين',game:'ألعاب',song:'أناشيد',learn:'تعلّم'};
    const box = el.querySelector('#lres');
    if (!rows.length){ box.innerHTML = `<div class="card center mt14"><div style="font-size:40px">🔍</div><div class="muted">مفيش حاجة بالاسم ده</div></div>`; return; }
    box.innerHTML = Object.keys(groups).map(t=>`
      <h2 class="sec">${label[t]} (${arNum(groups[t].length)})</h2>
      <div class="lib-grid">
        ${groups[t].map(it=>{
          const locked = it.key && !window.COMMERCE.hasAccess(it.key);
          return `<button class="lib-card" data-go="${it.route}" ${locked?'data-locked="1"':''}>
            <span class="lib-art">${it.cover ? it.cover() : `<span style="font-size:40px">${it.emoji}</span>`}</span>
            <span class="lib-ti">${esc(it.title)}</span>
            ${locked?`<span class="lib-lock">🔒 ${window.COMMERCE.priceLabel(it.key)}</span>`:''}
          </button>`;
        }).join('')}
      </div>`).join('');
  }
  el.querySelector('#lq').addEventListener('input', e=>{ q=e.target.value; paint(); });
  el.querySelectorAll('[data-type]').forEach(b=>b.addEventListener('click',()=>{
    type=b.dataset.type; el.querySelectorAll('[data-type]').forEach(x=>x.classList.toggle('on',x===b)); paint();
  }));
  el.querySelectorAll('[data-age]').forEach(b=>b.addEventListener('click',()=>{
    age=b.dataset.age; el.querySelectorAll('[data-age]').forEach(x=>x.classList.toggle('on',x===b)); paint();
  }));
  paint();
};

/* ---------- الإعدادات ---------- */
R.about = function(){
  B().setTitle('عن التطبيق', true);
  const C = window.COMMERCE.C;
  const el = hh(`<div>
    <div class="card">
      <div style="font-weight:900;font-size:20px">ابسط طفلك</div>
      <div class="note" style="line-height:1.95;margin-top:6px">
        تطبيق حكايات وألعاب وتعلّم للأطفال من ٢ لـ٧ سنين، بالعربي المصري.
        الطفل يلاقي حكايات مقروءة بصوت، وأناشيد، وصفحات تلوين، وألعاب، وحروف وأرقام وألوان وأشكال وحيوانات وفواكه وجسم وآداب.
      </div>
    </div>
    <div class="card mt14">
      <div style="font-weight:900;font-size:18px">إيه اللي ببلاش؟</div>
      <div class="note" style="line-height:1.95;margin-top:6px">
        أول ٣ حاجات في كل قسم: ٣ حكايات، ٣ ألعاب، ٣ صفحات تلوين، ٣ أناشيد، وأول ٣ في كل قسم تعلّم.
        وكمان الرسم الحر والنجوم والهدايا وعجلة الحظ.
      </div>
    </div>
    <div class="card mt14">
      <div style="font-weight:900;font-size:18px">إيه اللي بفلوس؟</div>
      <div class="note" style="line-height:1.95;margin-top:6px">
        أي حاجة بعد التالتة في أي قسم، والسعر مكتوب عليها.
        حكاية ${window.COMMERCE.priceLabel('story:bear-shadow')} · باك الألعاب ${window.COMMERCE.priceLabel('pack:games')} ·
        كتاب التلوين ${window.COMMERCE.priceLabel('pack:coloring')} · الأناشيد ${window.COMMERCE.priceLabel('pack:songs')} ·
        باقة التعلّم ${window.COMMERCE.priceLabel('pack:learn')} · كل الحكايات ${window.COMMERCE.priceLabel('pack:stories')} ·
        حكاية باسم طفلك ${window.COMMERCE.priceLabel('pack:personal')} ·
        كل حاجة مفتوحة ${window.COMMERCE.priceLabel('all:access')} في الشهر.
      </div>
    </div>
    <div class="card mt14">
      <div style="font-weight:900;font-size:18px">إزاي تدفع؟</div>
      <div class="note" style="line-height:1.95;margin-top:6px">
        تحويل فودافون كاش على ${esc(C.pay.vodafone)}، وبعدها تكتب رقم العملية — الحاجة بتتفتح على طول، والتحويل بيتراجع بعد كده.
        أو تشتري كريدت من المتجر وتدفع منه.
      </div>
    </div>
    <div class="card mt14">
      <div class="note" style="line-height:1.95">
        مفيش إعلانات. مفيش لينكات خارجية. مفيش شات. بيانات الطفل بتفضل على الموبايل، والحساب للكبير بس.
      </div>
    </div>
    <div class="card mt14">
      <div style="font-weight:900;font-size:18px">مصادر الأصوات والصور</div>
      <div class="note" style="line-height:1.9;margin-top:6px">
        أصوات الحيوانات من Wikimedia Commons، وكلها برخصة CC0 أو ملك عام:
        ${(window.ANIMAL_CREDITS||[]).map(c=>`${esc(c.animal)} (${esc(c.license)})`).join(' · ')}
      </div>
      <div class="note" style="line-height:1.9">
        رسومات الحكايات مولّدة خصيصًا للتطبيق، ومفيش صور أو أصوات من أي حد تاني.
      </div>
    </div>
    <button class="btn wide mt14" data-go="#/store">شوف المتجر والأسعار</button>
    <button class="btn ghost wide mt8" data-go="#/">تمام</button>
  </div>`);
  B().screen().appendChild(el);
  const st = S(); st.settings.seenAbout = true; save();
};

R.settings = function(){
  if (!B().gateOk){ B().gateNext='#/settings'; return B().go('#/gate'); }
  B().setTitle('الإعدادات', true);
  const s = S();
  const st = s.settings;
  const C = window.COMMERCE;
  const el = hh(`<div>
    <div class="p-section">
      <h3>الصوت والقراية</h3>
      <div class="p-row"><span class="lbl">الصوت</span>
        <button class="switch ${st.sound?'on':''}" data-act="sound"><i></i></button></div>
      <div class="p-row"><span class="lbl">سرعة القراية</span><span class="val">${st.rate<0.9?'بطيئة':st.rate>1.05?'سريعة':'عادية'}</span></div>
      <div class="row mt8">
        <button class="btn ghost sm" data-rate="0.8">بطيء</button>
        <button class="btn ghost sm" data-rate="0.95">عادي</button>
        <button class="btn ghost sm" data-rate="1.1">سريع</button>
      </div>
    </div>

    <div class="p-section">
      <h3>حجم الخط</h3>
      <div class="row mt8">
        ${[[0.9,'صغير'],[1,'عادي'],[1.15,'كبير']].map(([v,l])=>`<button class="btn ghost sm ${st.textScale===v?'':'ghost'}" data-scale="${v}" style="${st.textScale===v?'background:#FF7A59;color:#fff':''}">${l}</button>`).join('')}
      </div>
      <div class="note mt8">بيغيّر حجم كل الكلام في التطبيق.</div>
    </div>

    <div class="p-section">
      <h3>وقت اللعب</h3>
      <div class="p-row"><span class="lbl">حد يومي</span><span class="val">${st.dailyLimit?arNum(st.dailyLimit)+' دقيقة':'مفتوح'}</span></div>
      <div class="row mt8" style="flex-wrap:wrap;gap:6px">
        ${[0,15,30,45,60].map(v=>`<button class="btn ghost sm" data-limit="${v}" style="${st.dailyLimit===v?'background:#FF7A59;color:#fff':''}">${v?arNum(v)+' د':'مفتوح'}</button>`).join('')}
      </div>
      <div class="note mt8">لما الوقت يخلص، التطبيق بيقول للطفل بهدوء «خلص وقت النهاردة» وبيفتح تاني بكرة.</div>
    </div>

    <div class="p-section">
      <h3>تذكير يومي</h3>
      <div class="p-row"><span class="lbl">تنبيه</span>
        <button class="switch ${st.notify?'on':''}" data-act="notify"><i></i></button></div>
      <div class="note mt8">التنبيه بيطلع من المتصفح/الجهاز لما التطبيق يكون مفتوح. التذكير والتطبيق مقفول محتاج نسخة أندرويد بإشعارات (v2).</div>
    </div>

    <div class="p-section">
      <h3>الحساب</h3>
      <div class="p-row"><span class="lbl">الإيميل</span><span class="val">${s.account?esc(s.account.email):'مش مسجل'}</span></div>
      <div class="p-row"><span class="lbl">الخطة</span><span class="val">${(s.allAccessUntil&&new Date(s.allAccessUntil)>new Date())?'كل حاجة مفتوحة':'مجاني + مشتريات'}</span></div>
      <div class="p-row"><span class="lbl">الكريدت</span><span class="val">${arNum(C.credits())}</span></div>
      <div class="row mt8">
        <button class="btn ghost sm" data-go="#/account">الحساب</button>
        <button class="btn ghost sm" data-act="restore">استعادة المشتريات</button>
      </div>
    </div>

    <div class="p-section">
      <h3>بوابة ولي الأمر</h3>
      <div class="p-row"><span class="lbl">السؤال الحالي</span><span class="val">${st.gatePin?'رقم سري':'مسألة حساب'}</span></div>
      <input class="input mt8" id="pin" inputmode="numeric" maxlength="4" placeholder="رقم سري جديد (٤ أرقام) — سيبه فاضي يرجّع المسألة">
      <button class="btn ghost sm" data-act="save-pin">حفظ</button>
    </div>

    <div class="p-section">
      <h3>عن التطبيق</h3>
      <div class="p-row"><span class="lbl">الإصدار</span><span class="val">${B().CONFIG.VERSION}</span></div>
      <div class="p-row"><span class="lbl">المحتوى</span><span class="val">أصلي بالكامل</span></div>
      <div class="p-row"><span class="lbl">بيانات الطفل</span><span class="val">على الجهاز بس</span></div>
      <button class="btn ghost sm mt8" data-act="clear">امسح بيانات الطفل</button>
      <div class="disclaimer">ابسط طفلك تطبيق ألعاب وحكايات. مش بيقدّم نصيحة طبية ولا تشخيص ولا جرعات دواء. لأي قلق على صحة طفلك، كلّم طبيبك.</div>
    </div>
    <button class="btn ghost wide mt14" data-go="#/parent">رجوع</button>
  </div>`);
  B().screen().appendChild(el);

  el.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click', async ()=>{
    const a=b.dataset.act;
    if (a==='sound'){ st.sound=!st.sound; save(); B().render(); }
    if (a==='notify'){
      if (!st.notify){
        try {
          const p = await Notification.requestPermission();
          if (p==='granted'){ st.notify=true; toast('التنبيه اتفعّل'); }
          else toast('المتصفح رفض التنبيه');
        } catch(e){ toast('التنبيه مش متاح هنا'); }
      } else st.notify=false;
      save(); B().render();
    }
    if (a==='restore'){ await C.refreshAccount(); toast('اتحدثت المشتريات'); B().render(); }
    if (a==='save-pin'){
      const v=(el.querySelector('#pin').value||'').trim();
      if (v && !/^\d{4}$/.test(v)) return toast('٤ أرقام بس');
      st.gatePin = v || null; save(); toast(v?'اتحفظ الرقم السري':'رجعت المسألة'); B().render();
    }
    if (a==='clear'){ if (confirm('هتمسح اسم الطفل والنجوم من الجهاز. متأكد؟')){ localStorage.removeItem('bulbul.v2'); location.reload(); } }
  }));
  el.querySelectorAll('[data-rate]').forEach(b=>b.addEventListener('click',()=>{ st.rate=parseFloat(b.dataset.rate); save(); B().render(); }));
  el.querySelectorAll('[data-scale]').forEach(b=>b.addEventListener('click',()=>{ st.textScale=parseFloat(b.dataset.scale); save(); B().applyTextScale(); B().render(); }));
  el.querySelectorAll('[data-limit]').forEach(b=>b.addEventListener('click',()=>{ st.dailyLimit=parseInt(b.dataset.limit,10)||0; save(); B().render(); }));
};

window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, {library:R.library, settings:R.settings, about:R.about});
window.LIBRARY = { libraryItems };
})();
