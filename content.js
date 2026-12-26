/* أقسام المحتوى: فواكه وخضار، جسم الإنسان، آداب وسلوك، أناشيد. كل الكلام والرسومات أصلية. */
(function(){
'use strict';

const FRUITS = [
  {n:'تُفَّاحَة', e:'🍎'}, {n:'مَوْزَة', e:'🍌'}, {n:'بُرْتُقَال', e:'🍊'}, {n:'عِنَب', e:'🍇'},
  {n:'فَرَاوْلَة', e:'🍓'}, {n:'بَطِّيخ', e:'🍉'}, {n:'مَانْجُو', e:'🥭'}, {n:'خَوْخ', e:'🍑'},
  {n:'أَنَانَاس', e:'🍍'}, {n:'كُمَّثْرَى', e:'🍐'}, {n:'لَيْمُون', e:'🍋'}, {n:'كَرَز', e:'🍒'},
  {n:'جَوْز الهِنْد', e:'🥥'}, {n:'أَفُوكَادُو', e:'🥑'}, {n:'طَمَاطِم', e:'🍅'}, {n:'خِيَار', e:'🥒'},
  {n:'جَزَر', e:'🥕'}, {n:'بَطَاطِس', e:'🥔'}, {n:'بَاذِنْجَان', e:'🍆'}, {n:'فِلْفِل', e:'🫑'},
  {n:'ذُرَة', e:'🌽'}, {n:'بَصَل', e:'🧅'}, {n:'ثُوم', e:'🧄'}, {n:'بْرُوكْلِي', e:'🥦'}
];

const BODY = [
  {n:'عَيْن', e:'👁️', s:'بعيني بشوف الدنيا'}, {n:'وِدْن', e:'👂', s:'بودني بسمع الحكايات'},
  {n:'مَنَاخِير', e:'👃', s:'بمناخيري بشم الورد'}, {n:'بُقّ', e:'👄', s:'ببقي باكل وبضحك'},
  {n:'سِنَان', e:'🦷', s:'بسناني بأكل التفاحة'}, {n:'لِسَان', e:'👅', s:'بلساني بعرف طعم الحلو'},
  {n:'إِيد', e:'✋', s:'بإيديا بلعب وأساعد'}, {n:'رِجْل', e:'🦶', s:'برجلي بجري وأنطط'},
  {n:'شَعْر', e:'💇', s:'شعري بحافظ عليه'}, {n:'دِمَاغ', e:'🧠', s:'بدماغي بفكر وأتعلم'},
  {n:'قَلْب', e:'🫀', s:'قلبي بيحب ماما وبابا'}, {n:'عَضَلَات', e:'💪', s:'بعضلاتي بقيت قوي'}
];

const MANNERS = [
  {t:'بَقُول شُكْرًا', e:'🙏', s:'لما حد يعمل لي حاجة حلوة، أقول شكرًا.'},
  {t:'بَقُول لَو سَمَحْت', e:'🤝', s:'لما أطلب حاجة، أقول لو سمحت.'},
  {t:'بَسْتَأْذِن', e:'✋', s:'قبل ما آخد حاجة مش بتاعتي، أستأذن.'},
  {t:'بَرَتِّب لَعَبِي', e:'🧸', s:'لما أخلص لعب، أرتّب حاجاتي.'},
  {t:'بَغْسِل إِيدَيَّا', e:'🧼', s:'قبل الأكل وبعد الحمام، أغسل إيديا.'},
  {t:'بَسْتَنى دَوْرِي', e:'⏳', s:'في الطابور، بستنى دوري من غير زن.'},
  {t:'بَسَاعِد مَامَا', e:'💞', s:'أنا كبير، وبساعد ماما في البيت.'},
  {t:'مَبْزَعَّقْش', e:'🤫', s:'لما أزعل، بقول اللي في نفسي بهدوء.'},
  {t:'بَحَافِظ عَلى حَاجَاتِي', e:'📚', s:'بحافظ على كتبي ولعبي.'},
  {t:'بَقُول آسِف', e:'💛', s:'لو غلطت في حق حد، أقول آسف.'}
];

const SONGS = [
  {id:'morning', title:'أُغنية الصُّبح', emoji:'🌅',
   lines:['صباح الخير يا شمسنا، صباح الخير يا سما،','كوكو بيغنّي: يلا نصحى مع بعضنا،','افتح الشباك، وخد نَفَس كبير،','والنهاردة يوم جديد وحلو أوي.']},
  {id:'helper', title:'أنا صغير وشاطر', emoji:'🧒',
   lines:['أنا صغير وشاطر، بغسل إيديا،','برتّب لعبي، وبساعد ماما،','بأكل كويس، وبشرب ميّة،','وبنام بدري عشان أكبر.']},
  {id:'stars', title:'عَدّ النُّجوم', emoji:'⭐',
   lines:['واحد نجمة، اتنين نجمة،','تلاتة في السما بتلمع،','عَدّ معايا يا حبيبي،','لحد ما عينيك تنام.']},
  {id:'animals', title:'حكاية الحيوانات', emoji:'🐾',
   lines:['القِطَّة بتقول مياو مياو،','والبَطَّة بتقول بَط بَط،','والكَلْب بيقول هَو هَو،','والدِّيك بيقول كُوكُوكُو.']},
  {id:'food', title:'يلا ناكل', emoji:'🍽️',
   lines:['فيه رز وفيه خضار،','وفيه لبن وفيه فاكهة،','أنا بأكل لوحدي،','وأشرب ميّة كتير.']}
];

function B(){ return window.BULBUL; }
function esc(s){ return B().esc(s); }
function hh(h){ return B().h(h); }
function speak(t){ B().speak(t); }
function SFX(){ return B().SFX; }
const R = {};

R.fruits = function(){
  if (!window.COMMERCE.hasAccess('fruits')) return B().lockedScreen('pack:learn');
  B().setTitle('الفواكه والخضار', true);
  const el = hh(`<div>
    <div class="hint" style="margin:0 0 12px">دوس على أي حاجة تسمع اسمها.</div>
    <div class="grid2">
      ${FRUITS.map(f=>`<button class="gcard" data-w="${esc(f.n)}" data-test="fruit">
        <span class="g-ic">${f.e}</span><span class="g-ti">${esc(f.n)}</span>
      </button>`).join('')}
    </div>
  </div>`);
  B().screen().appendChild(el);
  B().gateSection(el, 'pack:learn', 'fruits');
  el.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('click',()=>{ SFX().tap(); speak(b.dataset.w); }));
};

R.body = function(){
  if (!window.COMMERCE.hasAccess('body')) return B().lockedScreen('pack:learn');
  B().setTitle('جسم الإنسان', true);
  const el = hh(`<div>
    <div class="hint" style="margin:0 0 12px">أعرف جسمك: دوس على كل حاجة.</div>
    <div class="grid2">
      ${BODY.map(f=>`<button class="gcard" data-w="${esc(f.n)}" data-s="${esc(f.s)}">
        <span class="g-ic">${f.e}</span><span class="g-ti">${esc(f.n)}</span>
        <span class="g-sub">${esc(f.s)}</span>
      </button>`).join('')}
    </div>
  </div>`);
  B().screen().appendChild(el);
  B().gateSection(el, 'pack:learn', 'body');
  el.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('click',()=>{ SFX().tap(); speak(b.dataset.s); }));
};

R.manners = function(){
  const key = 'manners';
  if (!window.COMMERCE.hasAccess('manners')) return B().lockedScreen('pack:learn');
  B().setTitle('الآداب والسلوك', true);
  const el = hh(`<div>
    <div class="hint" style="margin:0 0 12px">حاجات حلوة بنعملها كل يوم.</div>
    <div class="grid2">
      ${MANNERS.map(m=>`<button class="gcard" data-t="${esc(m.t)}" data-s="${esc(m.s)}">
        <span class="g-ic">${m.e}</span><span class="g-ti">${esc(m.t)}</span>
      </button>`).join('')}
    </div>
  </div>`);
  B().screen().appendChild(el);
  B().gateSection(el, 'pack:learn', 'manners');
  el.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{
    SFX().tap(); speak(b.dataset.t + '. ' + b.dataset.s);
    b.classList.add('ok'); setTimeout(()=>b.classList.remove('ok'), 500);
  }));
};

R.songs = function(){
  B().setTitle('الأناشيد', true);
  const el = hh(`<div>
    ${SONGS.map((s,si)=>`<div class="card mt14" data-song="${s.id}">
      <div class="row" style="justify-content:space-between">
        <div style="font-weight:900;font-size:19px">${s.emoji} ${esc(s.title)}${si>=3 && !window.COMMERCE.hasAccess('songs') ? ` <span class="note">🔒 ${window.COMMERCE.priceLabel('pack:songs')}</span>`:''}</div>
        <button class="big-play" style="width:56px;height:56px;font-size:24px" data-play="${s.id}">🔊</button>
      </div>
      <div class="mt8" data-lines="${s.id}">
        ${s.lines.map((l,i)=>`<div class="song-line" data-i="${i}" style="font-size:19px;font-weight:800;padding:4px 0;opacity:.55">${esc(l)}</div>`).join('')}
      </div>
    </div>`).join('')}
    <div class="note center mt14">كل الأناشيد كلمات أصلية لابسط طفلك، وبتتقرا بصوت الجهاز.</div>
  </div>`);
  B().screen().appendChild(el);
  el.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>{
    const s = SONGS.find(x=>x.id===b.dataset.play);
    if (!window.COMMERCE.hasAccess('song:'+s.id)) return B().lockedScreen('pack:songs');
    const box = el.querySelector(`[data-lines="${s.id}"]`);
    const lines = Array.from(box.querySelectorAll('.song-line'));
    lines.forEach(l=>l.style.opacity = .35);
    SFX().tap();
    const gmap = (window.AUDIO_MAP && window.AUDIO_MAP.songs && window.AUDIO_MAP.songs[s.id]) || null;
    if (gmap){
      if (box._au && !box._au.paused){ box._au.pause(); b.textContent='🔊'; return; }
      if (!box._au){
        box._au = new Audio('audio/song-'+s.id+'.mp3');
        window.__lastAudio = box._au;
        box._au.preload = 'auto';
        box._au.addEventListener('timeupdate', ()=>{
          const t = box._au.currentTime; let idx = 0;
          for (let i=0;i<gmap.length;i++) if (t >= gmap[i]-0.05) idx = i;
          lines.forEach((l,i)=>l.style.opacity = i===idx ? 1 : .35);
        });
        box._au.addEventListener('ended', ()=>{ b.textContent='🔊'; });
        box._au.addEventListener('error', ()=>{ b.textContent='⚠️'; });
      }
      b.textContent = '⏸';
      box._au.currentTime = 0;
      box._au.play().catch(()=>{ b.textContent='⚠️'; });
      return;
    }
    let i = 0;
    const next = () => {
      if (i >= s.lines.length) return;
      lines.forEach(l=>l.style.opacity = .35);
      lines[i].style.opacity = 1;
      const u = B().speakChain(s.lines[i], next);
      i++;
      if (!u) setTimeout(next, 1600);
    };
    next();
  }));
};

window.SONGS = SONGS;
window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, R);
window.CONTENT = { FRUITS, BODY, MANNERS, SONGS };
})();
