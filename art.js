/* بُلبُل — كل الرسومات هنا أصلية، مرسومة بأكواد SVG. مفيش صور أو رسومات من أي حد تاني. */
const ART = (() => {
  const C = {
    ink:'#3D2B24', white:'#FFFFFF', cream:'#FFF6EA',
    coral:'#FF7A59', coralD:'#E85C3B', teal:'#2BB3A3', tealD:'#1E9587',
    sun:'#FFC94A', sunD:'#E9AE2A', grape:'#8B7BD8', grass:'#6FCF7A', grassD:'#4CB45B',
    sky:'#6FC3F0', skyD:'#3FA5DB', pink:'#FF9EC4', brown:'#B5794F', brownD:'#8D5A38',
    orange:'#FF9F45', grey:'#B9C2C9', greyD:'#8E9AA3', night:'#2C2A54', nightD:'#1E1C3E',
    sand:'#F6DDA8', sandD:'#E7C681', lemon:'#FFD93B', lemonD:'#E9BE1F', red:'#EF5B5B'
  };

  const eye = (x,y,r=3.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.ink}"/>`;
  const blush = (x,y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#FF9EC4" opacity=".65"/>`;
  const smile = (x,y,w=9) => `<path d="M${x-w} ${y} q${w} ${w*0.9} ${w*2} 0" stroke="${C.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;

  const CH = {};

  CH.cat = (col='#F2A25C') => `
    <path d="M74 78 q16 4 14 -14" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="50" cy="72" rx="24" ry="20" fill="${col}"/>
    <path d="M28 40 l-2 -16 l16 8 z" fill="${col}"/><path d="M72 40 l2 -16 l-16 8 z" fill="${col}"/>
    <circle cx="50" cy="42" r="22" fill="${col}"/>
    <ellipse cx="50" cy="50" rx="12" ry="9" fill="#FFF3E4"/>
    ${eye(41,40)}${eye(59,40)}${blush(33,49)}${blush(67,49)}
    <path d="M50 47 l-3 3 h6 z" fill="${C.coralD}"/>
    ${smile(50,52,4)}
    <path d="M34 50 h-10 M34 55 h-9 M66 50 h10 M66 55 h9" stroke="${C.ink}" stroke-width="1.4" opacity=".5" stroke-linecap="round"/>`;

  CH.kitten = () => CH.cat('#FFC08A');
  CH.bird = (col='#6FC3F0', belly='#FFFFFF') => `
    <ellipse cx="48" cy="62" rx="24" ry="22" fill="${col}"/>
    <ellipse cx="48" cy="68" rx="14" ry="13" fill="${belly}" opacity=".9"/>
    <circle cx="60" cy="36" r="17" fill="${col}"/>
    <path d="M76 36 l12 4 l-12 6 z" fill="${C.sun}"/>
    ${eye(65,33)}${blush(52,42)}
    <path d="M34 44 q-14 -2 -16 8 q12 6 20 -2" fill="${C.tealD}" opacity=".85"/>
    <path d="M40 84 v8 M56 84 v8" stroke="${C.sunD}" stroke-width="3.4" stroke-linecap="round"/>`;

  CH.elephant = () => `
    <ellipse cx="46" cy="66" rx="30" ry="24" fill="${C.grey}"/>
    <circle cx="66" cy="44" r="20" fill="${C.grey}"/>
    <ellipse cx="52" cy="42" rx="13" ry="15" fill="${C.greyD}" opacity=".55"/>
    <path d="M82 50 q10 6 6 20 q-2 8 6 8" stroke="${C.grey}" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${eye(70,38)}${blush(58,50)}
    <path d="M28 88 v6 M44 90 v4 M58 90 v4 M70 88 v6" stroke="${C.greyD}" stroke-width="7" stroke-linecap="round"/>
    <path d="M20 62 q-8 2 -6 10" stroke="${C.greyD}" stroke-width="4" fill="none" stroke-linecap="round"/>`;

  CH.duck = () => `
    <ellipse cx="48" cy="70" rx="26" ry="18" fill="${C.sun}"/>
    <circle cx="64" cy="46" r="15" fill="${C.sun}"/>
    <path d="M78 46 l12 4 l-12 6 z" fill="${C.orange}"/>
    ${eye(68,43)}${blush(58,52)}
    <path d="M34 62 q10 -6 18 2 q-10 8 -18 -2" fill="${C.sunD}" opacity=".8"/>
    <path d="M40 86 v6 M56 86 v6" stroke="${C.orange}" stroke-width="3.4" stroke-linecap="round"/>`;

  CH.bear = () => `
    <ellipse cx="50" cy="70" rx="24" ry="21" fill="${C.brown}"/>
    <circle cx="50" cy="42" r="21" fill="${C.brown}"/>
    <circle cx="33" cy="26" r="9" fill="${C.brown}"/><circle cx="67" cy="26" r="9" fill="${C.brown}"/>
    <circle cx="33" cy="26" r="4.5" fill="${C.brownD}"/><circle cx="67" cy="26" r="4.5" fill="${C.brownD}"/>
    <ellipse cx="50" cy="50" rx="11" ry="8.5" fill="#F2D6B8"/>
    ${eye(42,39)}${eye(58,39)}
    <ellipse cx="50" cy="46" rx="3.4" ry="2.6" fill="${C.ink}"/>
    ${smile(50,52,4)}${blush(31,47)}${blush(69,47)}`;

  CH.girl = (dress='#FF9EC4', hair='#4A3128') => `
    <path d="M50 60 l-20 30 h40 z" fill="${dress}"/>
    <rect x="44" y="86" width="5" height="10" rx="2.5" fill="#F4C9A8"/>
    <rect x="51" y="86" width="5" height="10" rx="2.5" fill="#F4C9A8"/>
    <circle cx="50" cy="40" r="18" fill="#F7D3B3"/>
    <path d="M32 40 a18 18 0 0 1 36 0 q-6 -12 -18 -12 q-12 0 -18 12" fill="${hair}"/>
    <path d="M32 40 q-4 16 2 24 q-10 -4 -8 -22" fill="${hair}"/>
    <path d="M68 40 q4 16 -2 24 q10 -4 8 -22" fill="${hair}"/>
    ${eye(43,40)}${eye(57,40)}${blush(37,48)}${blush(63,48)}${smile(50,49,4)}
    <path d="M30 66 q-8 6 -4 14 M70 66 q8 6 4 14" stroke="#F7D3B3" stroke-width="5" fill="none" stroke-linecap="round"/>`;

  CH.boy = (shirt='#6FC3F0') => `
    <rect x="36" y="60" width="28" height="28" rx="8" fill="${shirt}"/>
    <rect x="42" y="88" width="6" height="9" rx="3" fill="#5B463C"/>
    <rect x="52" y="88" width="6" height="9" rx="3" fill="#5B463C"/>
    <circle cx="50" cy="40" r="18" fill="#F3C9A5"/>
    <path d="M32 38 a18 18 0 0 1 36 0 q-8 -10 -18 -9 q-10 1 -18 9" fill="#3B2A22"/>
    ${eye(43,40)}${eye(57,40)}${blush(37,48)}${blush(63,48)}${smile(50,49,4)}
    <path d="M36 68 q-8 4 -8 12 M64 68 q8 4 8 12" stroke="#F3C9A5" stroke-width="5" fill="none" stroke-linecap="round"/>`;

  CH.grandma = () => `
    <path d="M50 60 l-22 32 h44 z" fill="#B79BD8"/>
    <circle cx="50" cy="40" r="18" fill="#F7D3B3"/>
    <path d="M32 38 a18 18 0 0 1 36 0 q-4 -14 -18 -14 q-14 0 -18 14" fill="#EDEDED"/>
    <circle cx="50" cy="20" r="8" fill="#EDEDED"/>
    <circle cx="42" cy="40" r="7" fill="none" stroke="#8A7568" stroke-width="1.8"/>
    <circle cx="58" cy="40" r="7" fill="none" stroke="#8A7568" stroke-width="1.8"/>
    <path d="M49 40 h2" stroke="#8A7568" stroke-width="1.8"/>
    ${eye(42,40,2.2)}${eye(58,40,2.2)}${smile(50,50,4)}${blush(35,47)}${blush(65,47)}`;

  CH.moon = () => `
    <circle cx="50" cy="48" r="32" fill="#FFF0B8"/>
    <circle cx="38" cy="34" r="6" fill="#FFE79A" opacity=".7"/>
    <circle cx="60" cy="60" r="4.5" fill="#FFE79A" opacity=".7"/>
    <circle cx="62" cy="32" r="3" fill="#FFE79A" opacity=".7"/>
    ${eye(41,44,3)}${eye(57,44,3)}${smile(50,54,6)}${blush(34,52)}${blush(66,52)}`;

  CH.star = (col='#FFD93B', face=true) => {
    const pts = (() => { let p=[]; for(let i=0;i<10;i++){ const r = i%2? 16:34; const a = -Math.PI/2 + i*Math.PI/5; p.push(`${(50+r*Math.cos(a)).toFixed(1)},${(52+r*Math.sin(a)).toFixed(1)}`);} return p.join(' '); })();
    return `<polygon points="${pts}" fill="${col}" stroke="${C.sunD}" stroke-width="2" stroke-linejoin="round"/>
      ${face?`${eye(44,50,2.6)}${eye(56,50,2.6)}${smile(50,56,4)}`:''}`;
  };

  CH.sun = () => `
    ${[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return `<line x1="${50+34*Math.cos(a)}" y1="${50+34*Math.sin(a)}" x2="${50+46*Math.cos(a)}" y2="${50+46*Math.sin(a)}" stroke="${C.sunD}" stroke-width="5" stroke-linecap="round"/>`}).join('')}
    <circle cx="50" cy="50" r="30" fill="${C.sun}"/>
    ${eye(41,46)}${eye(59,46)}${smile(50,56,6)}${blush(34,54)}${blush(66,54)}`;

  CH.cloud = () => `<g fill="#FFFFFF"><circle cx="36" cy="52" r="16"/><circle cx="56" cy="46" r="20"/><circle cx="70" cy="56" r="14"/><rect x="26" y="52" width="54" height="16" rx="8"/></g>`;

  CH.tree = (leaf=C.grassD) => `
    <rect x="45" y="62" width="10" height="34" rx="4" fill="${C.brownD}"/>
    <circle cx="50" cy="42" r="24" fill="${leaf}"/>
    <circle cx="32" cy="52" r="15" fill="${leaf}"/>
    <circle cx="68" cy="52" r="15" fill="${leaf}"/>`;

  CH.palm = () => `
    <path d="M50 96 q-4 -30 0 -44" stroke="${C.brown}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M50 50 q-20 -14 -30 -2 q18 -4 30 4" fill="${C.grassD}"/>
    <path d="M50 50 q20 -14 30 -2 q-18 -4 -30 4" fill="${C.grass}"/>
    <path d="M50 50 q-6 -22 -22 -24 q10 12 22 24" fill="${C.grassD}"/>
    <path d="M50 50 q6 -22 22 -24 q-10 12 -22 24" fill="${C.grass}"/>`;

  CH.house = (wall='#FFE0B8', roof='#E88A6A') => `
    <rect x="24" y="50" width="52" height="44" rx="4" fill="${wall}"/>
    <path d="M16 52 L50 22 L84 52 z" fill="${roof}"/>
    <rect x="42" y="66" width="16" height="28" rx="3" fill="${C.brown}"/>
    <circle cx="55" cy="80" r="1.8" fill="${C.sun}"/>
    <rect x="28" y="60" width="12" height="12" rx="2" fill="${C.sky}" stroke="#fff" stroke-width="2"/>`;

  CH.fish = (col='#FF9F45') => `
    <path d="M20 50 l-14 -14 v28 z" fill="${col}" opacity=".85"/>
    <ellipse cx="52" cy="50" rx="30" ry="18" fill="${col}"/>
    ${eye(64,46,3)}${smile(64,54,4)}
    <path d="M44 34 q6 -10 12 -2" stroke="${col}" stroke-width="4" fill="none" stroke-linecap="round"/>`;

  CH.boat = () => `
    <path d="M14 66 h72 l-12 18 h-48 z" fill="${C.coralD}"/>
    <rect x="49" y="16" width="3" height="50" fill="${C.brownD}"/>
    <path d="M52 20 l26 34 h-26 z" fill="#FFFFFF"/>
    <path d="M48 24 l-22 30 h22 z" fill="${C.sun}"/>`;

  CH.flower = (petal='#FF9EC4') => `
    <path d="M50 96 v-30" stroke="${C.grassD}" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 78 q-12 -2 -14 -12 q12 0 14 12" fill="${C.grass}"/>
    ${[0,72,144,216,288].map(a=>`<ellipse cx="${50+11*Math.cos(a*Math.PI/180)}" cy="${44+11*Math.sin(a*Math.PI/180)}" rx="9" ry="9" fill="${petal}"/>`).join('')}
    <circle cx="50" cy="44" r="7" fill="${C.sun}"/>`;

  CH.butterfly = () => `
    <ellipse cx="38" cy="42" rx="16" ry="13" fill="${C.grape}" opacity=".9"/>
    <ellipse cx="62" cy="42" rx="16" ry="13" fill="${C.grape}" opacity=".9"/>
    <ellipse cx="40" cy="62" rx="12" ry="10" fill="${C.pink}" opacity=".9"/>
    <ellipse cx="60" cy="62" rx="12" ry="10" fill="${C.pink}" opacity=".9"/>
    <rect x="47" y="34" width="6" height="36" rx="3" fill="${C.ink}"/>
    <path d="M50 34 q-6 -10 -12 -12 M50 34 q6 -10 12 -12" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;

  CH.lemon = () => `
    <ellipse cx="50" cy="56" rx="26" ry="20" fill="${C.lemon}"/>
    <path d="M24 56 q-6 -2 -6 2 q0 4 6 2" fill="${C.lemonD}"/>
    <path d="M76 56 q6 -2 6 2 q0 4 -6 2" fill="${C.lemonD}"/>
    <path d="M52 36 q10 -10 18 -6 q-6 12 -18 6" fill="${C.grassD}"/>`;

  CH.apple = () => `
    <path d="M50 34 q-22 -12 -26 12 q-4 30 18 44 q6 4 8 0 q2 4 8 0 q22 -14 18 -44 q-4 -24 -26 -12" fill="${C.red}"/>
    <path d="M50 34 q0 -12 8 -16" stroke="${C.brownD}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M50 28 q12 -8 16 0 q-10 6 -16 0" fill="${C.grassD}"/>`;

  CH.bed = () => `
    <rect x="14" y="52" width="72" height="34" rx="6" fill="#F0E2D0"/>
    <rect x="14" y="46" width="72" height="12" rx="6" fill="#C9A98A"/>
    <rect x="18" y="40" width="24" height="14" rx="7" fill="#FFFFFF"/>
    <path d="M46 46 h34 a6 6 0 0 1 6 6 v10 h-40 z" fill="${C.sky}"/>
    <rect x="18" y="84" width="6" height="10" rx="3" fill="${C.brownD}"/>
    <rect x="76" y="84" width="6" height="10" rx="3" fill="${C.brownD}"/>`;

  CH.toothbrush = () => `
    <rect x="44" y="26" width="12" height="58" rx="6" fill="${C.teal}"/>
    <rect x="40" y="18" width="20" height="14" rx="5" fill="#FFFFFF" stroke="#DCE7E5" stroke-width="2"/>
    <path d="M42 18 v-6 M48 18 v-6 M54 18 v-6 M60 18 v-6" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>`;

  CH.cup = () => `
    <path d="M28 40 h34 l-4 40 a6 6 0 0 1 -6 6 h-14 a6 6 0 0 1 -6 -6 z" fill="#FFFFFF" stroke="#E6D8C8" stroke-width="2"/>
    <path d="M62 48 q14 2 12 14 q-2 10 -12 10" fill="none" stroke="#E6D8C8" stroke-width="4"/>
    <path d="M38 34 q4 -8 0 -14 M50 34 q4 -8 0 -14" stroke="#D9C8B6" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`;

  CH.shadow = () => `<ellipse cx="50" cy="60" rx="34" ry="30" fill="#2C2A54" opacity=".55"/>`;

  CH.ball = (col=C.coral) => `
    <circle cx="50" cy="50" r="30" fill="${col}"/>
    <path d="M20 50 q30 -18 60 0 q-30 18 -60 0" fill="#FFFFFF" opacity=".75"/>`;

  CH.giraffe = () => `
    <rect x="40" y="60" width="26" height="46" rx="10" fill="#F2B04A"/>
    <ellipse cx="48" cy="76" rx="22" ry="24" fill="#F2B04A"/>
    <circle cx="40" cy="28" r="16" fill="#F2B04A"/>
    <path d="M30 16 v-10 M46 14 v-10" stroke="#C98A2E" stroke-width="3" stroke-linecap="round"/>
    <circle cx="30" cy="6" r="3.4" fill="#C98A2E"/><circle cx="46" cy="4" r="3.4" fill="#C98A2E"/>
    ${eye(34,26)}<ellipse cx="24" cy="32" rx="4" ry="3" fill="#C98A2E"/>
    <circle cx="56" cy="70" r="4" fill="#D99A38"/><circle cx="40" cy="88" r="4" fill="#D99A38"/>
    <circle cx="60" cy="92" r="4" fill="#D99A38"/>
    <path d="M40 100 v-8 M62 100 v-8" stroke="#C98A2E" stroke-width="4" stroke-linecap="round"/>`;

  CH.castle = () => `
    <rect x="20" y="58" width="60" height="40" rx="4" fill="#F6DDA8"/>
    <rect x="20" y="46" width="14" height="14" rx="3" fill="#F6DDA8"/>
    <rect x="42" y="42" width="14" height="18" rx="3" fill="#F6DDA8"/>
    <rect x="66" y="46" width="14" height="14" rx="3" fill="#F6DDA8"/>
    <rect x="40" y="74" width="20" height="24" rx="8" fill="#E7C681"/>
    <path d="M50 44 v-22" stroke="#8D5A38" stroke-width="3"/>
    <path d="M50 24 l16 6 l-16 6 z" fill="#EF5B5B"/>`;

  CH.rabbit = () => `
    <ellipse cx="50" cy="74" rx="24" ry="22" fill="#F5F0E6"/>
    <ellipse cx="50" cy="46" rx="20" ry="18" fill="#F5F0E6"/>
    <ellipse cx="40" cy="16" rx="6" ry="18" fill="#F5F0E6"/><ellipse cx="60" cy="16" rx="6" ry="18" fill="#F5F0E6"/>
    <ellipse cx="40" cy="16" rx="3" ry="12" fill="#FFC6D3"/><ellipse cx="60" cy="16" rx="3" ry="12" fill="#FFC6D3"/>
    ${eye(43,44)}${eye(57,44)}<ellipse cx="50" cy="52" rx="3.4" ry="2.6" fill="#E88A9B"/>
    ${smile(50,55,4)}${blush(34,50)}${blush(66,50)}`;

  CH.turtle = () => `
    <ellipse cx="50" cy="62" rx="34" ry="24" fill="#6FCF7A"/>
    <path d="M18 62 q32 -34 64 0 z" fill="#4CB45B"/>
    <circle cx="80" cy="60" r="12" fill="#8FD99A"/>
    ${eye(84,57,2.4)}${smile(82,65,3)}
    <rect x="26" y="82" width="9" height="10" rx="4" fill="#4CB45B"/>
    <rect x="62" y="82" width="9" height="10" rx="4" fill="#4CB45B"/>`;

  CH.mouse = () => `
    <ellipse cx="50" cy="70" rx="20" ry="18" fill="#C9C2CE"/>
    <circle cx="50" cy="48" r="16" fill="#C9C2CE"/>
    <circle cx="36" cy="34" r="9" fill="#C9C2CE"/><circle cx="64" cy="34" r="9" fill="#C9C2CE"/>
    <circle cx="36" cy="34" r="4.5" fill="#FFC6D3"/><circle cx="64" cy="34" r="4.5" fill="#FFC6D3"/>
    ${eye(44,46,2.6)}${eye(56,46,2.6)}<circle cx="50" cy="52" r="2.8" fill="#E88A9B"/>
    <path d="M50 55 q-6 6 -10 1 M50 55 q6 6 10 1" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M30 66 q-16 2 -14 12" stroke="#C9C2CE" stroke-width="4" fill="none" stroke-linecap="round"/>`;

  CH.lion = () => `
    <circle cx="50" cy="48" r="30" fill="#E9AE2A"/>
    ${[...Array(10)].map((_,i)=>{const a=i*Math.PI/5;return `<circle cx="${50+30*Math.cos(a)}" cy="${48+30*Math.sin(a)}" r="9" fill="#E9AE2A"/>`}).join('')}
    <circle cx="50" cy="48" r="21" fill="#F7C65A"/>
    ${eye(43,44)}${eye(57,44)}<path d="M50 52 l-4 4 h8 z" fill="#B5794F"/>
    ${smile(50,58,4)}${blush(33,54)}${blush(67,54)}`;

  CH.sheep = () => `
    <circle cx="36" cy="52" r="15" fill="#FFFFFF"/><circle cx="64" cy="52" r="15" fill="#FFFFFF"/>
    <circle cx="50" cy="44" r="16" fill="#FFFFFF"/>
    <ellipse cx="50" cy="74" rx="26" ry="18" fill="#FFFFFF"/>
    <ellipse cx="50" cy="52" rx="12" ry="10" fill="#F7D3B3"/>
    ${eye(44,50,2.6)}${eye(56,50,2.6)}<ellipse cx="50" cy="57" rx="3" ry="2.4" fill="${C.ink}"/>
    ${smile(50,62,3.5)}
    <path d="M32 88 v6 M46 90 v4 M58 90 v4 M68 88 v6" stroke="#8D5A38" stroke-width="4" stroke-linecap="round"/>`;

  CH.frog = () => `
    <ellipse cx="50" cy="66" rx="28" ry="22" fill="#6FCF7A"/>
    <circle cx="36" cy="40" r="13" fill="#6FCF7A"/><circle cx="64" cy="40" r="13" fill="#6FCF7A"/>
    <circle cx="36" cy="38" r="7" fill="#FFFFFF"/><circle cx="64" cy="38" r="7" fill="#FFFFFF"/>
    ${eye(36,38,3)}${eye(64,38,3)}
    ${smile(50,64,8)}${blush(28,58)}${blush(72,58)}
    <path d="M24 84 q-6 6 -2 10 M76 84 q6 6 2 10" stroke="#4CB45B" stroke-width="5" fill="none" stroke-linecap="round"/>`;

  CH.bee = () => `
    <ellipse cx="50" cy="58" rx="22" ry="17" fill="${C.sun}"/>
    <path d="M38 44 v28 M50 42 v32 M62 44 v28" stroke="${C.ink}" stroke-width="4" opacity=".8"/>
    <circle cx="74" cy="52" r="11" fill="${C.ink}"/>
    ${eye(77,50,2.4)}
    <path d="M74 41 q6 -10 12 -10 M74 63 q6 10 12 10" stroke="${C.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="44" cy="36" rx="14" ry="9" fill="#FFFFFF" opacity=".85" transform="rotate(-20 44 36)"/>
    <ellipse cx="58" cy="34" rx="14" ry="9" fill="#FFFFFF" opacity=".85" transform="rotate(20 58 34)"/>`;

  CH.monkey = () => `
    <ellipse cx="50" cy="70" rx="20" ry="19" fill="#B5794F"/>
    <circle cx="50" cy="46" r="18" fill="#B5794F"/>
    <circle cx="31" cy="40" r="9" fill="#B5794F"/><circle cx="69" cy="40" r="9" fill="#B5794F"/>
    <circle cx="31" cy="40" r="5" fill="#F7D3B3"/><circle cx="69" cy="40" r="5" fill="#F7D3B3"/>
    <ellipse cx="50" cy="52" rx="12" ry="10" fill="#F7D3B3"/>
    ${eye(44,44,2.8)}${eye(56,44,2.8)}<ellipse cx="50" cy="50" rx="2.6" ry="2" fill="${C.ink}"/>
    ${smile(50,57,5)}
    <path d="M30 74 q-14 4 -12 16 M70 74 q14 4 12 16" stroke="#B5794F" stroke-width="6" fill="none" stroke-linecap="round"/>`;

  CH.chick = () => `
    <ellipse cx="50" cy="66" rx="22" ry="19" fill="#FFD93B"/>
    <circle cx="54" cy="42" r="15" fill="#FFD93B"/>
    <path d="M68 42 l10 4 l-10 5 z" fill="${C.orange}"/>
    ${eye(58,39,2.6)}${blush(46,48)}
    <path d="M40 84 v6 M56 84 v6" stroke="${C.orange}" stroke-width="3" stroke-linecap="round"/>
    <path d="M40 56 q-10 -6 -14 2 q10 6 14 -2" fill="#F2C21F"/>`;

  CH.wave = () => `<path d="M0 30 q14 -16 28 0 t28 0 t28 0 t28 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".7"/>`;

  /* ---------------- scene ---------------- */
  const SKY = {
    day:   ['#BFE9FF','#E9F7FF'],
    night: ['#2C2A54','#4B477E'],
    sunset:['#FFC08A','#FFE2C0'],
    room:  ['#FFF1DE','#FFE3C6']
  };
  const GROUND = {
    grass: C.grass, sand: C.sand, sea: C.sky, floor:'#F0DCC2', none:null
  };

  function scene(o={}){
    const sky = SKY[o.sky || 'day'];
    const id = 'g' + Math.random().toString(36).slice(2,8);
    let s = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/>
      </linearGradient></defs>
      <rect width="400" height="300" fill="url(#${id})"/>`;
    const ground = o.ground || 'grass';
    if (ground === 'grass') s += `<path d="M0 240 q100 -18 200 0 t200 0 v60 h-400 z" fill="${C.grass}"/>`;
    else if (ground === 'sand') s += `<path d="M0 235 q120 -14 200 4 t200 -4 v65 h-400 z" fill="${C.sand}"/>`;
    else if (ground === 'sea') s += `<rect y="200" width="400" height="100" fill="${C.skyD}"/>
      <path d="M0 210 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".55"/>
      <path d="M0 232 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".4"/>`;
    else if (ground === 'floor') s += `<rect y="215" width="400" height="85" fill="${GROUND.floor}"/>`;

    (o.items||[]).forEach(it => {
      const fn = CH[it.t];
      if (!fn) return;
      const inner = typeof fn === 'function' ? fn(it.c || undefined) : fn;
      const sc = it.s || 1, x = it.x, y = it.y, flip = it.f ? -1 : 1;
      s += `<g transform="translate(${x} ${y}) scale(${flip*sc} ${sc}) translate(-50 -95)">${inner}</g>`;
    });
    return s + '</svg>';
  }

  /* ---------------- mascot & tiles ---------------- */
  function mascot(){
    return `<svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="60" cy="118" rx="30" ry="7" fill="#E7D3BC" opacity=".55"/>
      <ellipse cx="58" cy="86" rx="30" ry="26" fill="${C.coral}"/>
      <ellipse cx="58" cy="94" rx="17" ry="15" fill="#FFE1D5"/>
      <circle cx="72" cy="48" r="24" fill="${C.coral}"/>
      <path d="M78 30 q-4 -18 12 -22 q2 16 -12 22" fill="${C.coralD}"/>
      <path d="M94 48 l18 6 l-18 9 z" fill="${C.sun}"/>
      <circle cx="79" cy="44" r="4.6" fill="${C.ink}"/>
      <circle cx="80.6" cy="42.4" r="1.6" fill="#fff"/>
      <ellipse cx="62" cy="57" rx="6" ry="4" fill="${C.pink}" opacity=".7"/>
      <path d="M40 70 q-16 -4 -20 8 q14 8 24 -2" fill="${C.coralD}"/>
      <path d="M44 108 v10 M66 108 v10" stroke="${C.sunD}" stroke-width="5" stroke-linecap="round"/>
      <path d="M36 114 h12 M60 114 h12" stroke="${C.sunD}" stroke-width="5" stroke-linecap="round"/>
    </svg>`;
  }

  const TILES = {
    games: `<svg viewBox="0 0 100 100"><rect x="10" y="34" width="80" height="44" rx="22" fill="#3D2B24"/><rect x="10" y="30" width="80" height="44" rx="22" fill="#4B3A32"/>
      <circle cx="32" cy="52" r="4" fill="#FF7A59"/><circle cx="44" cy="52" r="4" fill="#FFC94A"/><circle cx="38" cy="45" r="4" fill="#6FCF7A"/><circle cx="38" cy="59" r="4" fill="#6FC3F0"/>
      <circle cx="68" cy="48" r="5.5" fill="#FFFFFF"/><circle cx="76" cy="58" r="5.5" fill="#FF9EC4"/></svg>`,
    stories: `<svg viewBox="0 0 100 100"><path d="M14 26 q18 -8 36 0 q18 -8 36 0 v50 q-18 -8 -36 0 q-18 -8 -36 0 z" fill="#FFFFFF"/><path d="M50 26 v50" stroke="#E8D6C3" stroke-width="3"/>
      <path d="M22 38 h18 M22 48 h16 M60 38 h18 M60 48 h16" stroke="#B9A593" stroke-width="3" stroke-linecap="round"/>
      <path d="M74 14 l4 9 l10 1 l-7 7 l2 10 l-9 -5 l-9 5 l2 -10 l-7 -7 l10 -1 z" fill="#FFC94A"/></svg>`,
    letters: `<svg viewBox="0 0 100 100"><rect x="12" y="16" width="76" height="68" rx="16" fill="#FFFFFF"/>
      <text x="50" y="66" font-size="46" font-weight="900" text-anchor="middle" fill="#E85C3B" font-family="system-ui,sans-serif">أ</text></svg>`,
    numbers: `<svg viewBox="0 0 100 100"><rect x="10" y="16" width="34" height="68" rx="12" fill="#FFFFFF"/><rect x="56" y="16" width="34" height="68" rx="12" fill="#FFFFFF"/>
      <text x="27" y="64" font-size="34" font-weight="900" text-anchor="middle" fill="#2BB3A3" font-family="system-ui,sans-serif">١</text>
      <text x="73" y="64" font-size="34" font-weight="900" text-anchor="middle" fill="#8B7BD8" font-family="system-ui,sans-serif">٢</text></svg>`,
    shapes: `<svg viewBox="0 0 100 100"><circle cx="32" cy="36" r="18" fill="#FF7A59"/><rect x="52" y="20" width="34" height="34" rx="7" fill="#6FC3F0"/>
      <path d="M34 62 l18 28 h-36 z" fill="#6FCF7A"/><path d="M74 60 l6 12 l13 1 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -1 z" fill="#FFC94A"/></svg>`,
    animals: `<svg viewBox="0 0 100 100"><path d="M28 44 l-2 -16 l16 8 z" fill="#F2A25C"/><path d="M72 44 l2 -16 l-16 8 z" fill="#F2A25C"/>
      <circle cx="50" cy="46" r="24" fill="#F2A25C"/><ellipse cx="50" cy="56" rx="13" ry="9" fill="#FFF3E4"/>
      <circle cx="41" cy="43" r="3.4" fill="#3D2B24"/><circle cx="59" cy="43" r="3.4" fill="#3D2B24"/>
      <path d="M50 51 l-3 3 h6 z" fill="#E85C3B"/><path d="M50 56 q-5 6 -9 1 M50 56 q5 6 9 1" stroke="#3D2B24" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
  };


  TILES.fruits = `<svg viewBox="0 0 100 100"><path d="M50 32 q-24 -12 -28 12 q-4 30 20 44 q6 4 8 0 q2 4 8 0 q24 -14 20 -44 q-4 -24 -28 -12" fill="#EF5B5B"/>
    <path d="M50 32 q0 -12 8 -16" stroke="#8D5A38" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M50 26 q14 -8 18 0 q-10 7 -18 0" fill="#4CB45B"/></svg>`;
  TILES.body = `<svg viewBox="0 0 100 100"><path d="M34 92 v-22 q-12 -4 -12 -18 v-14 a6 6 0 0 1 12 0 v10 h4 v-26 a6 6 0 0 1 12 0 v22 h4 v-30 a6 6 0 0 1 12 0 v30 h4 v-18 a6 6 0 0 1 12 0 v34 q0 20 -18 24 v8 z" fill="#F7D3B3" stroke="#E0B48F" stroke-width="2"/></svg>`;
  TILES.songs = `<svg viewBox="0 0 100 100"><path d="M40 70 V26 l34 -8 v40" fill="none" stroke="#8B7BD8" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="32" cy="72" rx="12" ry="9" fill="#8B7BD8"/><ellipse cx="66" cy="62" rx="12" ry="9" fill="#8B7BD8"/></svg>`;
  TILES.manners = `<svg viewBox="0 0 100 100"><path d="M50 84 C14 58 18 28 36 24 C44 22 50 30 50 34 C50 30 56 22 64 24 C82 28 86 58 50 84" fill="#FF9EC4"/>
    <circle cx="42" cy="44" r="3" fill="#fff"/><circle cx="58" cy="44" r="3" fill="#fff"/><path d="M44 52 q6 6 12 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  TILES.rewards = `<svg viewBox="0 0 100 100"><polygon points="50,10 61,38 92,38 67,57 77,88 50,69 23,88 33,57 8,38 39,38" fill="#FFC94A" stroke="#E9AE2A" stroke-width="3"/>
    <circle cx="42" cy="44" r="2.6" fill="#3D2B24"/><circle cx="58" cy="44" r="2.6" fill="#3D2B24"/><path d="M44 52 q6 6 12 0" stroke="#3D2B24" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
  TILES.store = `<svg viewBox="0 0 100 100"><path d="M22 34 h56 l-6 50 a8 8 0 0 1 -8 7 h-28 a8 8 0 0 1 -8 -7 z" fill="#FF9F45"/>
    <path d="M36 38 v-8 a14 14 0 0 1 28 0 v8" fill="none" stroke="#E07C1E" stroke-width="6" stroke-linecap="round"/></svg>`;
  TILES.personal = `<svg viewBox="0 0 100 100"><path d="M14 26 q18 -8 36 0 q18 -8 36 0 v48 q-18 -8 -36 0 q-18 -8 -36 0 z" fill="#FFFFFF"/>
    <path d="M50 26 v48" stroke="#E8D6C3" stroke-width="3"/>
    <polygon points="70,16 74,26 84,26 76,32 79,42 70,36 61,42 64,32 56,26 66,26" fill="#FFC94A"/></svg>`;
  TILES.coloring = `<svg viewBox="0 0 100 100"><path d="M50 14 q34 0 34 30 q0 14 -14 14 h-8 q-8 0 -8 8 q0 10 -14 10 q-24 0 -24 -32 q0 -30 34 -30" fill="#FFF6EA" stroke="#3D2B24" stroke-width="4"/>
    <circle cx="34" cy="36" r="6" fill="#EF5B5B"/><circle cx="52" cy="30" r="6" fill="#3FA5DB"/><circle cx="66" cy="44" r="6" fill="#4CB45B"/><circle cx="40" cy="58" r="6" fill="#FFC94A"/></svg>`;
  TILES.draw = `<svg viewBox="0 0 100 100"><path d="M24 76 l6 -20 l40 -40 l16 16 l-40 40 z" fill="#FFC94A" stroke="#E9AE2A" stroke-width="3"/>
    <path d="M64 22 l14 14" stroke="#E9AE2A" stroke-width="3"/><path d="M24 76 l-6 8 l14 -2 z" fill="#3D2B24"/></svg>`;
  TILES.find = `<svg viewBox="0 0 100 100"><circle cx="44" cy="42" r="24" fill="#DFF3FF" stroke="#3FA5DB" stroke-width="7"/>
    <path d="M62 60 l20 20" stroke="#3FA5DB" stroke-width="9" stroke-linecap="round"/></svg>`;
  TILES.action = `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="40" rx="24" ry="28" fill="#FF7A59"/><path d="M50 68 l-6 10 h12 z" fill="#E85C3B"/>
    <ellipse cx="42" cy="32" rx="6" ry="8" fill="#fff" opacity=".55"/></svg>`;
  TILES.puzzle = `<svg viewBox="0 0 100 100"><path d="M18 18 h26 a8 8 0 0 1 8 8 a8 8 0 0 0 16 0 a8 8 0 0 1 8 -8 h6 v26 a8 8 0 0 1 -8 8 a8 8 0 0 0 0 16 a8 8 0 0 1 8 8 v6 h-64 z" fill="#8B7BD8"/></svg>`;
  TILES.memory = `<svg viewBox="0 0 100 100"><rect x="16" y="24" width="34" height="48" rx="8" fill="#2BB3A3" transform="rotate(-10 33 48)"/>
    <rect x="50" y="28" width="34" height="48" rx="8" fill="#FFC94A" transform="rotate(10 67 52)"/></svg>`;

  return { C, CH, scene, mascot, tile: (n)=>TILES[n] || '', star: ()=>CH.star(), eye };
})();

try { window.ART = ART; } catch(e){}
