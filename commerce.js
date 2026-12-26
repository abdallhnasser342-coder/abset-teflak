/* المتجر والمحفظة والدفع والتحكم — ابسط طفلك */
(function(){
'use strict';

const C = {
  currency: 'ج.م',
  free: ['story:cat-star','story:salma-lemon','story:elephant-sneeze',
         'game:memory','game:count','game:find',
         'song:morning','song:helper','song:stars',
         'coloring:cat','coloring:fish','coloring:butterfly'],
  items: [
    {id:'story:bulbul-song', kind:'story', title:'كوكو وأغنية الصبح', emoji:'🐦', price:50},
    {id:'story:bear-shadow', kind:'story', title:'الدبدوب اللي خاف من الظل', emoji:'🐻', price:50},
    {id:'story:habiba-sea',  kind:'story', title:'حبيبة والبحر', emoji:'🌊', price:50},
    {id:'story:duck-lost',   kind:'story', title:'البطة اللي غلطت الطريق', emoji:'🦆', price:50},
    {id:'story:nono-brush',  kind:'story', title:'نونو والفرشة', emoji:'🪥', price:50},
    {id:'story:moon-night',  kind:'story', title:'القمر بيقول تصبح على خير', emoji:'🌙', price:50}
  ],
  packs: [
    {id:'pack:stories', kind:'pack', title:'كل الحكايات', sub:'٦ حكايات بصوت واضح', emoji:'📚', price:200,
     unlocks:['story:bulbul-song','story:bear-shadow','story:habiba-sea','story:duck-lost','story:nono-brush','story:moon-night']},
    {id:'pack:coloring', kind:'pack', title:'كتاب التلوين', sub:'٢٧ صفحة زيادة (٣ مجانية)', emoji:'🖍️', price:50, unlocks:['coloring']},
    {id:'pack:games', kind:'pack', title:'باك الألعاب', sub:'٩ ألعاب (غير لعبة الذاكرة المجانية)', emoji:'🎮', price:50,
     unlocks:['game:action','game:tapcount','game:biggest','game:pattern','game:letter','game:sort','game:puzzle']},
    {id:'pack:songs', kind:'pack', title:'الأناشيد', sub:'٩ أناشيد زيادة (٣ مجانية)', emoji:'🎵', price:50, unlocks:['songs']},
    {id:'pack:learn', kind:'pack', title:'باقة التعلّم', sub:'الأرقام والألوان والأشكال والحيوانات والفواكه والجسم والآداب', emoji:'🧩', price:100,
     unlocks:['numbers','colors','shapes','animals','fruits','body','manners']},
    {id:'pack:personal', kind:'pack', title:'حكاية باسم طفلك', sub:'٣ حكايات باسم الطفل', emoji:'✨', price:200, unlocks:['personal']}
  ],
  allAccess: {id:'all:access', kind:'all', title:'كل حاجة مفتوحة', sub:'كل الألعاب والحكايات والتلوين، شهر كامل', emoji:'👑', price:500},
  creditPacks: [
    {id:'cr:250', price:250, credits:250, bonus:0},
    {id:'cr:500', price:500, credits:500, bonus:50},
    {id:'cr:1000', price:1000, credits:1000, bonus:150}
  ],
  pay: { vodafone:'01208485732', instapay:'', fawry:'', name:'عبدالله ناصر' },
  enabled: true
};

function arNum0(n){ const d='٠١٢٣٤٥٦٧٨٩'; return String(n).split('').map(c=>d[+c]||c).join(''); }
(function buildCatalog(){
  try{
    const paidStories = (window.STORIES||[]).filter(x=>!C.free.includes('story:'+x.id));
    C.items = paidStories.map(x=>({id:'story:'+x.id, kind:'story', title:x.title, emoji:x.emoji||'📖', price:50}));
    const SEC = [['letters','الحروف','🔤'],['numbers','الأرقام','🔢'],['colors','الألوان','🎨'],['shapes','الأشكال','🔷'],
                 ['animals','الحيوانات','🐾'],['fruits','فواكه وخضروات','🍎'],['body','جسم الإنسان','🖐️'],
                 ['manners','آداب وسلوك','🤝']];
    SEC.forEach(([id,t,e])=>C.items.push({id, kind:'section', title:t, emoji:e, price:25}));
    const pk = id => C.packs.find(p=>p.id===id);
    if (pk('pack:stories')){ pk('pack:stories').unlocks = paidStories.map(x=>'story:'+x.id); pk('pack:stories').sub = arNum0(paidStories.length)+' حكاية (٣ مجانية)'; }
    if (pk('pack:learn')){ pk('pack:learn').unlocks = SEC.map(x=>x[0]); pk('pack:learn').sub = '٨ أقسام تعلّم كاملة'; }
    if (pk('pack:games')) pk('pack:games').sub = '٧ ألعاب زيادة (٣ مجانية)';
    if (pk('pack:coloring')) pk('pack:coloring').sub = '٢٧ صفحة زيادة (٣ مجانية)';
    if (pk('pack:songs')) pk('pack:songs').sub = '٩ أناشيد زيادة (٣ مجانية)';
  }catch(e){}
})();

window.CATALOG = C;

function B(){ return window.BULBUL; }
function S(){ return B().S; }
function save(){ B().save(); }
function esc(s){ return B().esc(s); }
function arNum(n){ return B().arNum(n); }
function toast(m){ B().toast(m); }
function go(h){ B().go(h); }
function hh(html){ return B().h(html); }
function api(path, opts){ return B().api(path, opts); }

function override(){ const s=S(); return (s && s.prices) || null; }
function priceOf(id){
  const o = override();
  let base = 0;
  const it = C.items.find(x=>x.id===id);
  if (it) base = it.price;
  const pk = C.packs.find(x=>x.id===id);
  if (pk) base = pk.price;
  if (id === C.allAccess.id) base = C.allAccess.price;
  if (o && typeof o[id] === 'number') return o[id];
  return base;
}
function creditPackPrice(id){
  const o = override() || {}; const cp = C.creditPacks.find(x=>x.id===id); if (!cp) return 0;
  return (o[id] && typeof o[id].price === 'number') ? o[id].price : cp.price;
}
function creditPackCredits(id){
  const o = override() || {}; const cp = C.creditPacks.find(x=>x.id===id); if (!cp) return 0;
  return (o[id] && typeof o[id].credits === 'number') ? o[id].credits : cp.credits;
}
function creditPackBonus(id){
  const o = override() || {}; const cp = C.creditPacks.find(x=>x.id===id); if (!cp) return 0;
  return (o[id] && typeof o[id].bonus === 'number') ? o[id].bonus : cp.bonus;
}

function ownedIds(){ const s=S(); return (s && s.entitlements) || []; }
function hasAccess(contentKey){
  if (!C.enabled) return true;
  const s = S();
  if (s.allAccessUntil && new Date(s.allAccessUntil) > new Date()) return true;
  if (C.free.includes(contentKey)) return true;
  if ((s.freeGrants||[]).includes(contentKey)) return true;
  const own = ownedIds();
  if (own.includes(contentKey)) return true;
  for (const p of C.packs) if (own.includes(p.id) && p.unlocks.includes(contentKey)) return true;
  if (own.includes('all:access')) return true;
  return false;
}
function priceLabel(id){ const p = priceOf(id); return p ? `${arNum(p)} ${C.currency}` : ''; }
function credits(){ return (S() && S().credits) || 0; }
function refCode(){ const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s=''; for(let i=0;i<5;i++) s+=a[Math.floor(Math.random()*a.length)]; return 'BLB-'+s; }

async function refreshAccount(){
  const s = S();
  if (!s.account || !s.account.token) return;
  try {
    const acc = await api('/rest/v1/kids_accounts?select=credits,premium_until,is_admin&id=eq.' + s.account.id);
    if (acc && acc[0]){
      s.credits = acc[0].credits || 0;
      s.isAdmin = !!acc[0].is_admin;
      if (acc[0].premium_until) s.allAccessUntil = acc[0].premium_until;
    }
    const ent = await api('/rest/v1/kids_entitlements?select=item_id&user_id=eq.' + s.account.id);
    s.entitlements = (ent||[]).map(x=>x.item_id);
    save();
  } catch(e){}
}

async function loadConfig(){
  try {
    const r = await fetch(B().CONFIG.SUPABASE_URL + '/rest/v1/kids_config?select=config&id=eq.1', {
      headers: { 'apikey': B().CONFIG.SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + B().CONFIG.SUPABASE_ANON_KEY }
    });
    if (!r.ok) return;
    const rows = await r.json();
    if (rows && rows[0] && rows[0].config){
      const s = S();
      s.prices = rows[0].config.prices || null;
      s.payCfg = rows[0].config.pay || null;
      save();
    }
  } catch(e){}
}

const R = {};

R.store = function(){
  B().setTitle('المتجر', true);
  const paid = C.items.filter(i=>i.kind==='story' && !C.free.includes(i.id));
  const secs = C.items.filter(i=>i.kind==='section');
  const el = hh(`<div>
    <h2 class="sec">باقات كاملة</h2>
    <div class="grid2">
      ${C.packs.map(p=>`
        <button class="gcard" data-buy="${p.id}" data-test="buy-${p.id}">
          <span class="g-ic">${p.emoji}</span>
          <span class="g-ti">${esc(p.title)}</span>
          <span class="g-sub">${esc(p.sub||'')}</span>
          <span class="chip" style="background:#FFEFC2">${priceLabel(p.id)}</span>
        </button>`).join('')}
    </div>
    <h2 class="sec">حكايات واحدة واحدة</h2>
    <div class="card" style="padding:8px 14px">
      ${paid.map(i=>`<div class="p-row">
        <span class="lbl">${i.emoji} ${esc(i.title)}</span>
        <span class="row">
          <span class="val" style="white-space:nowrap">${priceLabel(i.id)}</span>
          <button class="btn sm" data-buy="${i.id}">${hasAccess(i.id)&&C.enabled?'مفتوحة':'اشترى'}</button>
        </span>
      </div>`).join('')}
    </div>
    <h2 class="sec">أقسام التعلّم — ٢٥ ج.م للقسم</h2>
    <div class="card" style="padding:8px 14px">
      ${secs.map(i=>`<div class="p-row">
        <span class="lbl">${i.emoji} ${esc(i.title)}</span>
        <span class="row">
          <span class="val" style="white-space:nowrap">${priceLabel(i.id)}</span>
          <button class="btn sm" data-buy="${i.id}">${hasAccess(i.id)&&C.enabled?'مفتوحة':'اشترى'}</button>
        </span>
      </div>`).join('')}
    </div>
    <h2 class="sec">كل حاجة</h2>
    <button class="gcard" style="width:100%" data-buy="${C.allAccess.id}" data-test="buy-all">
      <span class="g-ic">👑</span>
      <span class="g-ti">${esc(C.allAccess.title)}</span>
      <span class="g-sub">${esc(C.allAccess.sub)}</span>
      <span class="chip" style="background:#FFF0E4">${priceLabel(C.allAccess.id)} / شهر</span>
    </button>
    <h2 class="sec">المحفظة</h2>
    <div class="card">
      <div class="p-row"><span class="lbl">رصيدك</span><span class="val" data-test="credits">${arNum(credits())} كريدت</span></div>
      <div class="grid2 mt8">
        ${C.creditPacks.map(cp=>`<button class="gcard" data-pack="${cp.id}">
          <span class="g-ti">${arNum(creditPackCredits(cp.id))} كريدت</span>
          <span class="g-sub">${creditPackBonus(cp.id)?`+${arNum(creditPackBonus(cp.id))} هدية`:'من غير هدية'}</span>
          <span class="chip" style="background:#EAFBEC">${arNum(creditPackPrice(cp.id))} ${C.currency}</span>
        </button>`).join('')}
      </div>
      <div class="note mt8">الكريدت بيتضاف للمحفظة بعد تأكيد التحويل.</div>
    </div>
  </div>`);
  B().screen().appendChild(el);
  el.querySelectorAll('[data-buy]').forEach(b=>b.addEventListener('click',()=>{ B().SFX.tap(); go('#/buy/'+b.dataset.buy); }));
  el.querySelectorAll('[data-pack]').forEach(b=>b.addEventListener('click',()=>{ B().SFX.tap(); go('#/buy/'+b.dataset.pack); }));
};

R.buy = function(id){
  const it = C.items.find(x=>x.id===id) || C.packs.find(x=>x.id===id) || (id===C.allAccess.id ? C.allAccess : null);
  const cp = C.creditPacks.find(x=>x.id===id);
  B().setTitle('شراء', true);
  const price = cp ? creditPackPrice(id) : priceOf(id);
  const title = cp ? `${arNum(creditPackCredits(id))} كريدت` : (it ? it.title : '');
  const canCredits = cp ? false : (credits() >= price);
  const el = hh(`<div>
    <div class="card center">
      <div style="font-size:52px">${cp ? '💰' : (it&&it.emoji||'🎁')}</div>
      <div style="font-weight:900;font-size:21px;margin-top:6px">${esc(title)}</div>
      <div class="star-count" style="font-size:30px"><span data-test="price">${arNum(price)}</span> <span style="font-size:18px">${C.currency}</span></div>
      ${cp ? `<div class="note">بيتضاف ${arNum(creditPackCredits(id)+creditPackBonus(id))} كريدت لمحفظتك بعد التأكيد${creditPackBonus(id)?` (فيهم ${arNum(creditPackBonus(id))} هدية)`:''}.</div>`:''}
    </div>
    ${!cp ? `<div class="card mt14">
      <div class="p-row"><span class="lbl">رصيدك</span><span class="val">${arNum(credits())} كريدت</span></div>
      <button class="btn wide mt8" data-act="pay-credits" ${canCredits?'':'disabled style="opacity:.45"'}>
        ادفع من الكريدت (${arNum(price)})
      </button>
      ${!canCredits?`<div class="note mt8">الكريدت مش كفاية — اشترى كريدت أو حوّل المبلغ.</div>`:''}
    </div>`:''}
    <div class="card mt14">
      <div style="font-weight:900;margin-bottom:6px">تحويل على المحفظة</div>
      <div class="p-row">
        <span class="lbl">🔴 فودافون كاش</span>
        <span class="row">
          <span class="val" style="font-size:17px;font-weight:900;color:var(--ink)" data-test="vodafone-inline">${esc((S().payCfg&&S().payCfg.vodafone)||C.pay.vodafone||'')}</span>
          <button class="btn sm ghost" data-copy="${esc((S().payCfg&&S().payCfg.vodafone)||C.pay.vodafone||'')}" data-test="copy-inline">نسخ</button>
        </span>
      </div>
      <button class="btn teal wide mt8" data-act="pay-transfer" data-test="pay-transfer">حوّل ${arNum(price)} ${C.currency} وأدخل رقم العملية</button>
    </div>
    <button class="btn ghost wide mt14" data-go="#/store">رجوع</button>
  </div>`);
  B().screen().appendChild(el);
  el.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click', async ()=>{
    const v=b.dataset.copy; if(!v) return;
    try{ await navigator.clipboard.writeText(v); toast('اتنسخ: '+v); }catch(e){ toast(v); }
  }));

  const t = el.querySelector('[data-act="pay-transfer"]');
  if (t) t.addEventListener('click', ()=>go('#/pay/'+id));
  const pc = el.querySelector('[data-act="pay-credits"]');
  if (pc) pc.addEventListener('click', async ()=>{
    if (!S().account){ toast('سجّل دخول الأول عشان تستخدم المحفظة'); return go('#/account'); }
    if (!C.enabled){ toast('وضع معاينة — مفيش خصم'); return; }
    try {
      await api('/rest/v1/rpc/kids_spend_credits', { method:'POST', body: JSON.stringify({ p_item: id }) });
      toast('اتفتحت ✅'); await refreshAccount(); go('#/store');
    } catch(e){ toast(e.message); }
  });
};

R.pay = function(id){
  const cp = C.creditPacks.find(x=>x.id===id);
  const it = C.items.find(x=>x.id===id) || C.packs.find(x=>x.id===id) || (id===C.allAccess.id ? C.allAccess : null);
  const price = cp ? creditPackPrice(id) : priceOf(id);
  const title = cp ? `${arNum(creditPackCredits(id))} كريدت` : (it && it.title) || '';
  const ref = refCode();
  B().setTitle('الدفع', true);
  const pay = Object.assign({}, C.pay, (S().payCfg||{}));
  const el = hh(`<div>
    <div class="card">
      <div class="muted">المطلوب</div>
      <div class="row" style="justify-content:space-between;align-items:baseline">
        <div style="font-weight:900;font-size:20px">${esc(title)}</div>
        <div style="font-weight:900;font-size:26px">${arNum(price)} ${C.currency}</div>
      </div>
      <div class="p-row mt8"><span class="lbl">كود الطلب</span><span class="val" data-test="ref">${ref}</span></div>
    </div>

    <div class="card mt14">
      <div style="font-weight:900;margin-bottom:8px">حوّل على:</div>
      <div class="p-row">
        <span class="lbl">🔴 فودافون كاش</span>
        <span class="row">
          <span class="val" style="font-size:18px;font-weight:900;color:var(--ink)" data-test="vodafone">${esc(pay.vodafone||'—')}</span>
          <button class="btn sm ghost" data-copy="${esc(pay.vodafone||'')}" data-test="copy-num">نسخ</button>
        </span>
      </div>
      <div class="p-row">
        <span class="lbl">🟣 انستاباي</span>
        <span class="val">${pay.instapay ? esc(pay.instapay) : 'لسه مش متحدد'}</span>
      </div>
      <div class="p-row">
        <span class="lbl">🟠 فوري</span>
        <span class="val">${pay.fawry ? esc(pay.fawry) : 'لسه مش متحدد'}</span>
      </div>
      <div class="note mt8">حوّل المبلغ بالظبط، وبعدها اكتب رقم العملية. الحاجة بتتفتح على طول، والتحويل بيتراجع بعد كده.</div>
    </div>

    <div class="card mt14">
      <div style="font-weight:900;margin-bottom:6px">رقم العملية / المرجع</div>
      <input class="input" id="txref" placeholder="مثال: 77884422" inputmode="text">
      <button class="btn wide" data-act="submit" data-test="submit-payment">أرسل الطلب</button>
    </div>
    <button class="btn ghost wide mt14" data-go="#/buy/${id}">رجوع</button>
  </div>`);
  B().screen().appendChild(el);

  el.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click', async ()=>{
    const v = b.dataset.copy; if (!v) return;
    try { await navigator.clipboard.writeText(v); toast('اتنسخ: '+v); }
    catch(e){ toast(v); }
  }));

  el.querySelector('[data-act="submit"]').addEventListener('click', async ()=>{
    const tx = (el.querySelector('#txref').value||'').trim();
    if (tx.length < 4) return toast('اكتب رقم العملية');
    if (!S().account){ toast('سجّل دخول الأول عشان نربط الطلب بحسابك'); return go('#/account'); }
    if (!C.enabled || !B().CONFIG.SUPABASE_URL){ toast('وضع معاينة — الطلب اتعرض بس مش اتسجل'); return; }
    try {
      await api('/rest/v1/rpc/kids_buy_instant', { method:'POST', body: JSON.stringify({
        p_item: id, p_ref: tx, p_method: 'vodafone'
      })});
      await refreshAccount();
      toast('اتفتحت ✅');
      go(cp ? '#/wallet' : '#/store');
    } catch(e){ toast(e.message); }
  });
};

R.wallet = function(){
  B().setTitle('المحفظة', true);
  const s = S();
  B().screen().appendChild(hh(`<div>
    <div class="card center">
      <div class="muted">رصيدك</div>
      <div class="star-count"><span>💰</span><span data-test="wallet">${arNum(credits())}</span></div>
      <div class="note">كريدت</div>
    </div>
    <div class="card mt14">
      <div class="p-row"><span class="lbl">الحساب</span><span class="val">${s.account?esc(s.account.email):'مش مسجل'}</span></div>
      <div class="p-row"><span class="lbl">كل حاجة مفتوحة</span><span class="val">${(s.allAccessUntil && new Date(s.allAccessUntil)>new Date())?'لحد '+esc(new Date(s.allAccessUntil).toLocaleDateString('ar-EG')):'لأ'}</span></div>
    </div>
    <button class="btn wide mt14" data-go="#/store">اشترى كريدت</button>
    <button class="btn ghost wide mt8" data-go="#/parent">رجوع</button>
  </div>`));
};

function itemTitle(id){
  const all = [...C.items, ...C.packs, C.allAccess];
  const it = all.find(x=>x.id===id);
  if (it) return (it.emoji?it.emoji+' ':'') + it.title;
  const cp = C.creditPacks.find(x=>x.id===id);
  if (cp) return 'محفظة ' + arNum(creditPackCredits(cp.id)) + ' كريدت';
  return id;
}
function statusLabel(st){
  return ({ pending:'مستني موافقة', auto:'اتفتح تلقائي — للمراجعة', approved:'متفق عليها', rejected:'مرفوضة', revoked:'اتقفلت' })[st] || st;
}
async function loadOrders(){
  try {
    const rows = await api('/rest/v1/kids_purchases?select=id,email,item_id,kind,amount,credits,ref,status,created_at,note&order=created_at.desc&limit=50');
    return Array.isArray(rows) ? rows : [];
  } catch(e){ return []; }
}

R.admin = function(){
  const s = S();
  B().setTitle('لوحة التحكم', true);
  const demo = !B().CONFIG.SUPABASE_URL || !s.account;
  const el = hh(`<div>
    <div class="card" style="background:#FFF9E8">
      <div style="font-weight:900">⚠️ الفتح تلقائي</div>
      <div class="note">الحاجة بتتفتح على طول بمجرد ما الأم تكتب رقم العملية. مفيش حاجة بتتأكد إن التحويل وصل فعلاً لحد ما يتوصل بوابة دفع — راجع القايمة واقفل أي حاجة مش وصل فلوسها.</div>
    </div>
    <h2 class="sec">الطلبات</h2>
    <div class="card" style="padding:8px 14px" data-test="pending-list" id="ordersBox">
      <div class="note" style="padding:12px 0">بنجيب الطلبات…</div>
    </div>

    <h2 class="sec">الأسعار</h2>
    <div class="card" style="padding:8px 14px">
      ${[...C.packs, ...C.items, C.allAccess].map(i=>`<div class="p-row">
        <span class="lbl">${i.emoji||''} ${esc(i.title)}</span>
        <span class="row">
          <input class="input" style="width:92px;min-height:44px;margin:0;text-align:center" data-price="${i.id}" value="${priceOf(i.id)}" inputmode="numeric">
          <span class="note">${C.currency}</span>
        </span>
      </div>`).join('')}
    </div>

    <h2 class="sec">باقات الكريدت</h2>
    <div class="card" style="padding:8px 14px">
      ${C.creditPacks.map(cp=>`<div class="p-row">
        <span class="lbl">${arNum(creditPackCredits(cp.id))} كريدت</span>
        <span class="row">
          <input class="input" style="width:84px;min-height:44px;margin:0;text-align:center" data-cp="${cp.id}" data-f="price" value="${creditPackPrice(cp.id)}" inputmode="numeric">
          <input class="input" style="width:84px;min-height:44px;margin:0;text-align:center" data-cp="${cp.id}" data-f="bonus" value="${creditPackBonus(cp.id)}" inputmode="numeric">
        </span>
      </div>`).join('')}
      <div class="note">الأول: السعر — التاني: الهدية (كريدت زيادة).</div>
    </div>

    <h2 class="sec">أرقام التحصيل</h2>
    <div class="card">
      <div class="note">فودافون كاش</div>
      <input class="input" data-pay="vodafone" value="${esc((S().payCfg&&S().payCfg.vodafone)||C.pay.vodafone)}" inputmode="tel">
      <div class="note">انستاباي</div>
      <input class="input" data-pay="instapay" value="${esc((S().payCfg&&S().payCfg.instapay)||'')}" placeholder="لسه مش متحدد">
      <div class="note">فوري</div>
      <input class="input" data-pay="fawry" value="${esc((S().payCfg&&S().payCfg.fawry)||'')}" placeholder="لسه مش متحدد">
    </div>

    <button class="btn wide mt14" data-act="save-cfg">حفظ الأسعار</button>
    <div class="note center mt8">الدفع ${C.enabled?'مفعّل':'مقفول'} — التفعيل بيتم من الكود بعد موافقتك على الأرقام.</div>
    <button class="btn ghost wide mt14" data-go="#/parent">رجوع</button>
  </div>`);
  B().screen().appendChild(el);

  const box = el.querySelector('#ordersBox');
  function paintOrders(rows){
    if (!rows.length){ box.innerHTML = `<div class="note" style="padding:12px 0">مفيش طلبات لسه.</div>`; return; }
    box.innerHTML = rows.map(p=>{
      const when = (()=>{ try { return new Date(p.created_at).toLocaleString('ar-EG',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'}); } catch(e){ return ''; } })();
      const canRevoke = p.status==='auto' || p.status==='approved';
      const canDecide = p.status==='pending';
      return `<div class="p-row" style="align-items:flex-start">
        <span style="flex:1">
          <span class="lbl" style="display:block">${esc(p.email||'')}</span>
          <span class="note" style="display:block">${esc(itemTitle(p.item_id))} · ${arNum(p.amount)} ${C.currency} · ${esc(p.ref||'')}</span>
          <span class="note" style="display:block">${when} · ${esc(statusLabel(p.status))}</span>
        </span>
        <span class="row" style="flex-wrap:wrap;gap:6px">
          ${canDecide?`<button class="btn sm" data-approve="${p.id}">موافقة</button><button class="btn sm ghost" data-reject="${p.id}">رفض</button>`:''}
          ${canRevoke?`<button class="btn sm ghost" data-revoke="${p.id}">إلغاء الفتح</button>`:''}
        </span>
      </div>`;
    }).join('');
    box.querySelectorAll('[data-approve]').forEach(b=>b.addEventListener('click', async ()=>{
      try { await api('/rest/v1/rpc/kids_approve', { method:'POST', body: JSON.stringify({ p_id: b.dataset.approve }) });
        toast('اتأكد ✅'); paintOrders(await loadOrders()); } catch(e){ toast(e.message); }
    }));
    box.querySelectorAll('[data-reject]').forEach(b=>b.addEventListener('click', async ()=>{
      try { await api('/rest/v1/rpc/kids_reject', { method:'POST', body: JSON.stringify({ p_id: b.dataset.reject }) });
        toast('اترفض'); paintOrders(await loadOrders()); } catch(e){ toast(e.message); }
    }));
    box.querySelectorAll('[data-revoke]').forEach(b=>b.addEventListener('click', async ()=>{
      try { await api('/rest/v1/rpc/kids_revoke', { method:'POST', body: JSON.stringify({ p_id: b.dataset.revoke, p_reason:'اتقفلت من لوحة التحكم — التحويل مش وصل' }) });
        toast('اتقفلت ورجعت زي ما كانت'); await refreshAccount(); paintOrders(await loadOrders()); } catch(e){ toast(e.message); }
    }));
  }
  if (demo){
    paintOrders([
      {id:'d1', email:'mama@example.com', item_id:'pack:stories', amount:200, ref:'778844221', status:'auto', created_at:new Date().toISOString()},
      {id:'d2', email:'nour@example.com', item_id:'cr:500', amount:500, ref:'991122334', status:'pending', created_at:new Date().toISOString()}
    ]);
  } else {
    loadOrders().then(paintOrders);
  }

  el.querySelector('[data-act="save-cfg"]').addEventListener('click', async ()=>{
    const s2 = S();
    s2.prices = s2.prices || {};
    el.querySelectorAll('[data-price]').forEach(inp=>{ s2.prices[inp.dataset.price] = parseInt(inp.value,10)||0; });
    el.querySelectorAll('[data-cp]').forEach(inp=>{
      const id = inp.dataset.cp;
      s2.prices[id] = s2.prices[id] || {};
      s2.prices[id][inp.dataset.f] = parseInt(inp.value,10)||0;
    });
    s2.payCfg = s2.payCfg || {};
    el.querySelectorAll('[data-pay]').forEach(inp=>{ s2.payCfg[inp.dataset.pay] = inp.value.trim(); });
    save();
    if (!demo && B().CONFIG.SUPABASE_URL){
      try {
        await api('/rest/v1/kids_config', { method:'POST', headers:{'Prefer':'resolution=merge-duplicates'}, body: JSON.stringify([{ id:1, config:{ prices:s2.prices, pay:s2.payCfg } }]) });
        toast('اتحفظ في السيرفر ✅');
      } catch(e){ toast('اتحفظ على الجهاز، والسيرفر رفض: '+e.message); }
    } else {
      toast('اتحفظ على الجهاز ✅');
    }
  });
};

window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, R);
function gate(i, packKey){
  if (!C.enabled) return true;
  if (i < 3) return true;
  return hasAccess(packKey);
}
window.COMMERCE = { C, hasAccess, gate, priceOf, priceLabel, refreshAccount, loadConfig, credits, refCode, ownedIds };
})();
