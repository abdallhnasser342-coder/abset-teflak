/* المتجر والمحفظة والدفع والتحكم — بُلبُل */
(function(){
'use strict';

const C = {
  currency: 'ج.م',
  free: ['story:cat-star','story:salma-lemon','story:elephant-sneeze','game:memory','game:count','game:find'],
  items: [
    {id:'story:bulbul-song', kind:'story', title:'بُلبُل وأغنية الصبح', emoji:'🐦', price:50},
    {id:'story:bear-shadow', kind:'story', title:'الدبدوب اللي خاف من الظل', emoji:'🐻', price:50},
    {id:'story:habiba-sea',  kind:'story', title:'حبيبة والبحر', emoji:'🌊', price:50},
    {id:'story:duck-lost',   kind:'story', title:'البطة اللي غلطت الطريق', emoji:'🦆', price:50},
    {id:'story:nono-brush',  kind:'story', title:'نونو والفرشة', emoji:'🪥', price:50},
    {id:'story:moon-night',  kind:'story', title:'القمر بيقول تصبح على خير', emoji:'🌙', price:50}
  ],
  packs: [
    {id:'pack:stories', kind:'pack', title:'كل الحكايات', sub:'٦ حكايات بصوت بُلبُل', emoji:'📚', price:150,
     unlocks:['story:bulbul-song','story:bear-shadow','story:habiba-sea','story:duck-lost','story:nono-brush','story:moon-night']},
    {id:'pack:coloring', kind:'pack', title:'كتاب التلوين', sub:'٦ صفحات تلوين أصلية', emoji:'🖍️', price:50, unlocks:['coloring']},
    {id:'pack:games', kind:'pack', title:'باك الألعاب', sub:'حرف وصورة + ألوان وأشكال + ركّب الصورة', emoji:'🎮', price:100,
     unlocks:['game:letter','game:sort','game:puzzle']},
    {id:'pack:personal', kind:'pack', title:'حكاية باسم طفلك', sub:'٣ حكايات باسم الطفل', emoji:'✨', price:150, unlocks:['personal']}
  ],
  allAccess: {id:'all:access', kind:'all', title:'كل حاجة مفتوحة', sub:'كل الألعاب والحكايات والتلوين، شهر كامل', emoji:'👑', price:200},
  creditPacks: [
    {id:'cr:200', price:200, credits:200, bonus:0},
    {id:'cr:400', price:400, credits:400, bonus:40},
    {id:'cr:800', price:800, credits:800, bonus:120}
  ],
  pay: { vodafone:'01208485732', instapay:'', fawry:'', name:'عبدالله ناصر' },
  enabled: false
};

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
  const paid = C.items.filter(i=>!C.free.includes(i.id));
  const el = hh(`<div>
    ${!C.enabled ? `<div class="card center" style="background:#FFF9E8">
      <div style="font-weight:900">وضع المعاينة</div>
      <div class="note">الأسعار ظاهرة وكل حاجة مفتوحة للتجربة. مفيش أي فلوس بتتحرك لحد ما الدفع يتفعّل.</div>
    </div>` : ''}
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
          <span class="val">${priceLabel(i.id)}</span>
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
      <button class="btn teal wide" data-act="pay-transfer" data-test="pay-transfer">حوّل ${arNum(price)} ${C.currency} وأدخل رقم العملية</button>
    </div>
    ${!C.enabled ? `<div class="note mt14">⚠️ وضع معاينة: الشاشة دي للعرض بس، ومفيش أي خصم أو تحويل حقيقي.</div>` : ''}
    <button class="btn ghost wide mt14" data-go="#/store">رجوع</button>
  </div>`);
  B().screen().appendChild(el);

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
      <div class="note mt8">حوّل المبلغ بالظبط، وبعدها اكتب رقم العملية تحت. الطلب هيفضل «مستني تأكيد» لحد ما يتراجع.</div>
    </div>

    <div class="card mt14">
      <div style="font-weight:900;margin-bottom:6px">رقم العملية / المرجع</div>
      <input class="input" id="txref" placeholder="مثال: 77884422" inputmode="text">
      <button class="btn wide" data-act="submit" data-test="submit-payment">أرسل الطلب</button>
      ${!C.enabled ? `<div class="note mt8">⚠️ وضع معاينة — الطلب مش هيتسجل ومفيش فلوس بتتحرك.</div>` : ''}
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
      await api('/rest/v1/kids_purchases', { method:'POST', body: JSON.stringify({
        user_id: S().account.id, email: S().account.email, item_id: id,
        kind: cp ? 'credits' : (id===C.allAccess.id ? 'all' : 'item'),
        amount: price, credits: cp ? creditPackCredits(id)+creditPackBonus(id) : 0,
        method: 'vodafone', ref: tx, status: 'pending'
      })});
      toast('طلبك اتبعت ✅ مستني تأكيد التحويل');
      go('#/store');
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

R.admin = function(){
  const s = S();
  B().setTitle('لوحة التحكم', true);
  const demo = !B().CONFIG.SUPABASE_URL || !s.account;
  const pend = demo ? [
    {id:'d1', email:'mama@example.com', item_id:'pack:stories', amount:150, ref:'778844221'},
    {id:'d2', email:'nour@example.com', item_id:'cr:400', amount:400, ref:'991122334'}
  ] : (s.pending || []);
  const el = hh(`<div>
    ${demo ? `<div class="card center" style="background:#FFF9E8">
      <div style="font-weight:900">عرض تجريبي</div>
      <div class="note">الطلبات اللي تحت دي أمثلة للشكل بس. لما تسجل دخول بحسابك وتفعّل Supabase، الطلبات الحقيقية هتظهر هنا.</div>
    </div>` : ''}
    <h2 class="sec">طلبات مستنية التأكيد</h2>
    <div class="card" style="padding:8px 14px" data-test="pending-list">
      ${pend.length ? pend.map(p=>`<div class="p-row">
        <span>
          <span class="lbl" style="display:block">${esc(p.email||'')}</span>
          <span class="note">${esc(p.item_id)} · ${arNum(p.amount)} ${C.currency} · ${esc(p.ref||'')}</span>
        </span>
        <span class="row">
          <button class="btn sm" data-approve="${p.id}">موافقة</button>
          <button class="btn sm ghost" data-reject="${p.id}">رفض</button>
        </span>
      </div>`).join('') : `<div class="note" style="padding:12px 0">مفيش طلبات دلوقتي.</div>`}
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

  el.querySelectorAll('[data-approve]').forEach(b=>b.addEventListener('click', async ()=>{
    if (demo){ toast('ده عرض تجريبي — مفيش تأكيد حقيقي'); return; }
    try { await api('/rest/v1/rpc/kids_approve', { method:'POST', body: JSON.stringify({ p_id: b.dataset.approve }) });
      toast('اتأكد ✅'); await refreshAccount(); R.admin(); }
    catch(e){ toast(e.message); }
  }));
  el.querySelectorAll('[data-reject]').forEach(b=>b.addEventListener('click', async ()=>{
    if (demo){ toast('ده عرض تجريبي'); return; }
    try { await api('/rest/v1/rpc/kids_reject', { method:'POST', body: JSON.stringify({ p_id: b.dataset.reject }) });
      toast('اترفض'); R.admin(); } catch(e){ toast(e.message); }
  }));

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
window.COMMERCE = { C, hasAccess, priceOf, priceLabel, refreshAccount, loadConfig, credits, refCode, ownedIds };
})();
