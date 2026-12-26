/* سور وأذكار — قراءة وحفظ للأطفال */
(function(){
'use strict';
function B(){ return window.BULBUL; }
function hh(x){ return B().h(x); }
function esc(s){ return B().esc(s); }
function ar(n){ return B().arNum(n); }
function SFX(){ return B().SFX; }
function toast(m){ return B().toast(m); }

const ORDER=["1", "112", "113", "114", "108", "103", "105", "110", "106", "107", "111", "102", "101", "104", "94", "95", "97", "99", "100", "93"];
const SURAHS={"1": {"name": "ٱلْفَاتِحَةِ", "ayahs": ["﻿بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", "الرَّحْمَٰنِ الرَّحِيمِ", "مَالِكِ يَوْمِ الدِّينِ", "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"]}, "93": {"name": "الضُّحَىٰ", "ayahs": ["وَالضُّحَىٰ", "وَاللَّيْلِ إِذَا سَجَىٰ", "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ", "وَلَلْآخِرَةُ خَيْرٌ لَكَ مِنَ الْأُولَىٰ", "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", "أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ", "وَوَجَدَكَ ضَالًّا فَهَدَىٰ", "وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ", "فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ", "وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ", "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ"]}, "94": {"name": "الشَّرحِ", "ayahs": ["أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", "وَوَضَعْنَا عَنْكَ وِزْرَكَ", "الَّذِي أَنْقَضَ ظَهْرَكَ", "وَرَفَعْنَا لَكَ ذِكْرَكَ", "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", "إِنَّ مَعَ الْعُسْرِ يُسْرًا", "فَإِذَا فَرَغْتَ فَانْصَبْ", "وَإِلَىٰ رَبِّكَ فَارْغَبْ"]}, "95": {"name": "التِّينِ", "ayahs": ["وَالتِّينِ وَالزَّيْتُونِ", "وَطُورِ سِينِينَ", "وَهَٰذَا الْبَلَدِ الْأَمِينِ", "لَقَدْ خَلَقْنَا الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ", "ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ", "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ", "فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ", "أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ"]}, "97": {"name": "القَدرِ", "ayahs": ["إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ", "وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ", "لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ", "تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ", "سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ"]}, "99": {"name": "الزَّلزَلَةِ", "ayahs": ["إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا", "وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا", "وَقَالَ الْإِنْسَانُ مَا لَهَا", "يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا", "بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا", "يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِيُرَوْا أَعْمَالَهُمْ", "فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ", "وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ"]}, "100": {"name": "العَادِيَاتِ", "ayahs": ["وَالْعَادِيَاتِ ضَبْحًا", "فَالْمُورِيَاتِ قَدْحًا", "فَالْمُغِيرَاتِ صُبْحًا", "فَأَثَرْنَ بِهِ نَقْعًا", "فَوَسَطْنَ بِهِ جَمْعًا", "إِنَّ الْإِنْسَانَ لِرَبِّهِ لَكَنُودٌ", "وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ", "وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ", "۞ أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ", "وَحُصِّلَ مَا فِي الصُّدُورِ", "إِنَّ رَبَّهُمْ بِهِمْ يَوْمَئِذٍ لَخَبِيرٌ"]}, "101": {"name": "القَارِعَةِ", "ayahs": ["الْقَارِعَةُ", "مَا الْقَارِعَةُ", "وَمَا أَدْرَاكَ مَا الْقَارِعَةُ", "يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ", "وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنْفُوشِ", "فَأَمَّا مَنْ ثَقُلَتْ مَوَازِينُهُ", "فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ", "وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ", "فَأُمُّهُ هَاوِيَةٌ", "وَمَا أَدْرَاكَ مَا هِيَهْ", "نَارٌ حَامِيَةٌ"]}, "102": {"name": "التَّكَاثُرِ", "ayahs": ["أَلْهَاكُمُ التَّكَاثُرُ", "حَتَّىٰ زُرْتُمُ الْمَقَابِرَ", "كَلَّا سَوْفَ تَعْلَمُونَ", "ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ", "كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ", "لَتَرَوُنَّ الْجَحِيمَ", "ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ", "ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ"]}, "103": {"name": "العَصرِ", "ayahs": ["وَالْعَصْرِ", "إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ", "إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ"]}, "104": {"name": "الهُمَزَةِ", "ayahs": ["وَيْلٌ لِكُلِّ هُمَزَةٍ لُمَزَةٍ", "الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ", "يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ", "كَلَّا ۖ لَيُنْبَذَنَّ فِي الْحُطَمَةِ", "وَمَا أَدْرَاكَ مَا الْحُطَمَةُ", "نَارُ اللَّهِ الْمُوقَدَةُ", "الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ", "إِنَّهَا عَلَيْهِمْ مُؤْصَدَةٌ", "فِي عَمَدٍ مُمَدَّدَةٍ"]}, "105": {"name": "الفِيلِ", "ayahs": ["أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ", "أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ", "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ", "تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ", "فَجَعَلَهُمْ كَعَصْفٍ مَأْكُولٍ"]}, "106": {"name": "قُرَيشٍ", "ayahs": ["لِإِيلَافِ قُرَيْشٍ", "إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ", "فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ", "الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ"]}, "107": {"name": "المَاعُونِ", "ayahs": ["أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ", "فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ", "وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ", "فَوَيْلٌ لِلْمُصَلِّينَ", "الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ", "الَّذِينَ هُمْ يُرَاءُونَ", "وَيَمْنَعُونَ الْمَاعُونَ"]}, "108": {"name": "الكَوثَرِ", "ayahs": ["إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ", "فَصَلِّ لِرَبِّكَ وَانْحَرْ", "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ"]}, "110": {"name": "النَّصرِ", "ayahs": ["إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ", "وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا", "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا"]}, "111": {"name": "المَسَدِ", "ayahs": ["تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ", "مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ", "سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ", "وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ", "فِي جِيدِهَا حَبْلٌ مِنْ مَسَدٍ"]}, "112": {"name": "الإِخلَاصِ", "ayahs": ["قُلْ هُوَ اللَّهُ أَحَدٌ", "اللَّهُ الصَّمَدُ", "لَمْ يَلِدْ وَلَمْ يُولَدْ", "وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ"]}, "113": {"name": "الفَلَقِ", "ayahs": ["قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ", "مِنْ شَرِّ مَا خَلَقَ", "وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ", "وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ", "وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ"]}, "114": {"name": "النَّاسِ", "ayahs": ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ", "مَلِكِ النَّاسِ", "إِلَٰهِ النَّاسِ", "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ", "مِنَ الْجِنَّةِ وَالنَّاسِ"]}};

const ADHKAR = [
  {id:'morning', title:'أذكار الصباح', sub:'أول ما تصحى الصبح', items:[
    {t:'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ', n:1},
    {t:'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ', n:1},
    {t:'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا', n:1},
    {t:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', n:3},
    {t:'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', n:3}
  ]},
  {id:'evening', title:'أذكار المساء', sub:'قبل ما الدنيا تليل', items:[
    {t:'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ', n:1},
    {t:'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ', n:1},
    {t:'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ', n:3},
    {t:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', n:3},
    {t:'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ', n:3}
  ]},
  {id:'sleep', title:'قبل النوم', sub:'تقراها على السرير', items:[
    {t:'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', n:1},
    {t:'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَجْمَعُ عِبَادَكَ', n:3},
    {t:'سُبْحَانَ اللَّهِ', n:33},
    {t:'الْحَمْدُ لِلَّهِ', n:33},
    {t:'اللَّهُ أَكْبَرُ', n:34}
  ]},
  {id:'food', title:'قبل وبعد الأكل', sub:'على السفرة', items:[
    {t:'بِسْمِ اللَّهِ', n:1},
    {t:'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ — لو نسيت في الأول', n:1},
    {t:'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ', n:1}
  ]},
  {id:'home', title:'البيت', sub:'خروج ودخول', items:[
    {t:'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ — لما تخرج', n:1},
    {t:'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا — لما تدخل', n:1}
  ]},
  {id:'bathroom', title:'الحمام', sub:'دخول وخروج', items:[
    {t:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ — قبل ما تدخل', n:1},
    {t:'غُفْرَانَكَ — لما تخرج', n:1}
  ]},
  {id:'wudu', title:'الوضوء', sub:'بعد ما تتوضى', items:[
    {t:'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', n:1},
    {t:'اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ، وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ', n:1}
  ]}
];

function st(){
  const S = B().S;
  S.quran = S.quran || {done:{}};
  S.quran.done = S.quran.done || {};
  S.dhikr = S.dhikr || {};
  return S;
}
function praise(msg){
  const p = document.getElementById('qPraise');
  if(p){ p.textContent = msg; p.style.display='block'; }
}
function clearPraise(){
  const p = document.getElementById('qPraise');
  if(p){ p.style.display='none'; p.textContent=''; }
}

/* ---------- قائمة السور والأذكار ---------- */
window.EXTRA_ROUTES = Object.assign(window.EXTRA_ROUTES||{}, {
  quran: function(tab){
    B().setTitle('سور وأذكار', true);
    const S = st();
    let cur = (tab === 'dhikr') ? 'dhikr' : 'surah';
    const el = hh(`<div>
      <div class="row" style="gap:8px;margin-bottom:12px">
        <button class="btn sm" data-tab="surah">سور القرآن</button>
        <button class="btn sm ghost" data-tab="dhikr">أذكاري</button>
      </div>
      <div id="qList"></div>
    </div>`);
    B().screen().appendChild(el);
    const list = el.querySelector('#qList');

    function drawSurahs(){
      list.innerHTML = ORDER.map(n=>{
        const s = SURAHS[n], done = S.quran.done[n];
        return `<button class="card" data-s="${n}" style="width:100%;text-align:right;display:flex;align-items:center;gap:10px;margin-bottom:10px">
          <span style="flex:0 0 44px;height:44px;border-radius:14px;background:${done?'#2BB3A3':'#F0E3D4'};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px">${done?'✓':ar(n)}</span>
          <span style="flex:1">
            <span style="display:block;font-weight:900;font-size:18px">سورة ${esc(s.name)}</span>
            <span style="display:block;font-size:13px;color:#8A7B6B">${ar(s.ayahs.length)} آيات</span>
          </span>
          <span style="font-size:20px;color:#C9AE8B">›</span>
        </button>`;
      }).join('');
    }
    function drawAdhkar(){
      list.innerHTML = ADHKAR.map(a=>{
        const got = (S.dhikr[a.id]||[]).length;
        return `<button class="card" data-d="${a.id}" style="width:100%;text-align:right;display:flex;align-items:center;gap:10px;margin-bottom:10px">
          <span style="flex:1">
            <span style="display:block;font-weight:900;font-size:18px">${esc(a.title)}</span>
            <span style="display:block;font-size:13px;color:#8A7B6B">${esc(a.sub)} · ${ar(a.items.length)} ذكر</span>
          </span>
          <span style="font-size:13px;font-weight:900;color:${got?'#2BB3A3':'#C9AE8B'}">${got?ar(got)+' ✓':'لسه'}</span>
        </button>`;
      }).join('');
    }
    function draw(){ cur==='surah' ? drawSurahs() : drawAdhkar(); }
    el.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{
      cur = b.dataset.tab;
      el.querySelectorAll('[data-tab]').forEach(x=>x.className='btn sm ' + (x.dataset.tab===cur?'':'ghost'));
      SFX().tap(); draw();
    }));
    list.addEventListener('click',(ev)=>{
      const c = ev.target.closest('[data-s],[data-d]');
      if(!c) return;
      SFX().tap();
      if(c.dataset.s) B().go('#/surah/' + c.dataset.s);
      else B().go('#/dhikr/' + c.dataset.d);
    });
    draw();
  },

  /* ---------- سورة واحدة + وضع الحفظ ---------- */
  surah: function(rest){
    const n = String(rest||'').replace(/[^0-9]/g,'');
    const s = SURAHS[n];
    if(!s){ B().go('#/quran'); return; }
    const S = st();
    let mem = 0, revealed = {};
    B().setTitle('سورة ' + s.name, true);
    const el = hh(`<div>
      <div class="card" style="padding:14px">
        <div class="center" style="font-weight:900;font-size:20px;margin-bottom:2px">سورة ${esc(s.name)}</div>
        <div class="center" style="font-size:13px;color:#8A7B6B;margin-bottom:10px">${ar(s.ayahs.length)} آيات${S.quran.done[n]?' · حفظتها ✓':''}</div>
        <div id="qBasmala" class="center" style="font-family:Amiri,'Noto Naskh Arabic',serif;font-size:19px;color:#8B7BD8;margin-bottom:8px">${n==='1'?'':'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'}</div>
        <div id="qText" style="font-family:Amiri,'Noto Naskh Arabic',serif;font-size:26px;line-height:2.15;text-align:right;direction:rtl"></div>
      </div>
      <div class="row mt8" style="justify-content:center;gap:6px;flex-wrap:nowrap">
        <button class="btn sm" data-act="mem" style="font-size:14px;padding:10px 10px">وضع الحفظ</button>
        <button class="btn sm ghost" data-act="more" style="font-size:14px;padding:10px 10px">خبّي أكتر</button>
        <button class="btn sm ghost" data-act="show" style="font-size:14px;padding:10px 10px">وريّني كله</button>
      </div>
      <div id="qPraise" class="center" style="display:none;margin-top:10px;font-size:21px;font-weight:900;color:#2BB3A3"></div>
      <button class="btn wide mt12" data-act="done" style="background:#2BB3A3;box-shadow:0 5px 0 #1E9385">خلصت السورة ✓</button>
    </div>`);
    B().screen().appendChild(el);
    const box = el.querySelector('#qText');

    function draw(){
      let wi = 0;
      box.innerHTML = s.ayahs.map((a,ai)=>{
        const words = a.split(' ');
        const w = words.map((word,idx)=>{
          const id = wi++;
          let hide = false;
          if(mem===1) hide = (id % 3 === 2);
          else if(mem===2) hide = (id % 2 === 1);
          else if(mem>=3) hide = (idx > 1);
          if(hide && !revealed[id]) return `<span class="qw" data-w="${id}" style="background:#F0E3D4;color:transparent;border-radius:9px;padding:0 7px;cursor:pointer">${esc(word)}</span>`;
          if(hide && revealed[id]) return `<span style="color:#8B7BD8">${esc(word)}</span>`;
          return `<span>${esc(word)}</span>`;
        }).join(' ');
        return `<div style="display:block;margin:0 0 12px">${w} <span style="font-size:15px;color:#C9AE8B;white-space:nowrap">﴿${ar(ai+1)}﴾</span></div>`;
      }).join(' ');
    }
    draw();

    box.addEventListener('click',(ev)=>{
      const t = ev.target.closest('.qw');
      if(!t) return;
      revealed[t.dataset.w] = 1;
      SFX().tap(); draw();
    });
    el.querySelector('[data-act="mem"]').addEventListener('click',(ev)=>{
      mem = mem ? 0 : 1; revealed = {};
      ev.currentTarget.className = 'btn sm ' + (mem?'':'');
      ev.currentTarget.textContent = mem ? 'الحفظ شغال' : 'وضع الحفظ';
      clearPraise(); SFX().tap(); draw();
    });
    el.querySelector('[data-act="more"]').addEventListener('click',()=>{
      mem = Math.min(3, (mem||1) + 1); revealed = {};
      el.querySelector('[data-act="mem"]').className = 'btn sm';
      el.querySelector('[data-act="mem"]').textContent = 'الحفظ شغال';
      SFX().tap(); draw();
    });
    el.querySelector('[data-act="show"]').addEventListener('click',()=>{
      mem = 0; revealed = {};
      el.querySelector('[data-act="mem"]').className = 'btn sm';
      el.querySelector('[data-act="mem"]').textContent = 'وضع الحفظ';
      SFX().tap(); draw();
    });
    el.querySelector('[data-act="done"]').addEventListener('click',()=>{
      if(!S.quran.done[n]){
        S.quran.done[n] = 1; B().save();
        if(B().addStar) B().addStar(2);
        if(B().confetti) B().confetti();
        SFX().ok();
        praise('برافو! حفظت سورة ' + s.name);
      } else {
        praise('برافو! انت حافظ سورة ' + s.name + ' خلاص');
        SFX().ok();
      }
    });
  },

  /* ---------- أذكار ---------- */
  dhikr: function(rest){
    const cat = ADHKAR.filter(a=>a.id===rest)[0];
    if(!cat){ B().go('#/quran/dhikr'); return; }
    const S = st();
    const got = S.dhikr[cat.id] = S.dhikr[cat.id] || [];
    B().setTitle(cat.title, true);
    const el = hh(`<div>
      ${cat.items.map((it,i)=>{
        const left = it.n - (got.filter(g=>g===i).length);
        const ok = left <= 0;
        return `<div class="card" data-i="${i}" style="margin-bottom:12px;${ok?'background:#E8F7F4;border:2px solid #2BB3A3':''}">
          <div style="font-family:Amiri,'Noto Naskh Arabic',serif;font-size:23px;line-height:2;text-align:right;direction:rtl">${esc(it.t)}</div>
          <div class="row mt8" style="justify-content:space-between;align-items:center">
            <span style="font-size:13px;color:#8A7B6B">${ok?'خلصته ✓':'فاضل '+ar(left)+' من '+ar(it.n)}</span>
            <button class="btn sm" data-c="${i}" style="width:58px;height:58px;min-width:0;padding:0;border-radius:50%;font-size:19px;flex:0 0 58px;${ok?'background:#2BB3A3;box-shadow:0 5px 0 #1E9385':''}">${ok?'✓':ar(left)}</button>
          </div>
        </div>`;
      }).join('')}
      <div id="qPraise" class="center" style="display:none;margin-top:6px;font-size:21px;font-weight:900;color:#2BB3A3"></div>
      <div class="note center mt14">دوس على الرقم كل ما تقول الذكر.</div>
    </div>`);
    B().screen().appendChild(el);
    el.addEventListener('click',(ev)=>{
      const b = ev.target.closest('[data-c]');
      if(!b) return;
      const i = Number(b.dataset.c);
      const left = cat.items[i].n - (got.filter(g=>g===i).length);
      if(left <= 0) return;
      got.push(i); B().save(); SFX().tap();
      const card = b.closest('.card');
      const nl = left - 1;
      if(nl <= 0){
        card.style.background='#E8F7F4'; card.style.border='2px solid #2BB3A3';
        b.textContent='✓'; b.style.background='#2BB3A3'; b.style.boxShadow='0 5px 0 #1E9385';
        card.querySelector('span').textContent = 'خلصته ✓';
        SFX().ok();
        if(cat.items.every((x,k)=> got.filter(g=>g===k).length >= x.n)){
          praise('برافو! خلصت ' + cat.title);
          if(B().addStar) B().addStar(1);
        }
      } else {
        b.textContent = ar(nl);
        card.querySelector('span').textContent = 'فاضل ' + ar(nl) + ' من ' + ar(cat.items[i].n);
      }
    });
  }
});
})();
