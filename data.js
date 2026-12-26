/* بيانات ابسط طفلك: حروف، أرقام، ألوان، أشكال، حيوانات، وحكايات أصلية. */

const LETTERS = [
  {l:'أ', name:'أَلِف', word:'أَسَد', emoji:'🦁', snd:'animal-lion-call.mp3'},
  {l:'ب', name:'بَا', word:'بَطَّة', emoji:'🦆', snd:'animal-duck.mp3'},
  {l:'ت', name:'تَا', word:'تِمْسَاح', emoji:'🐊', snd:null},
  {l:'ث', name:'ثَا', word:'ثَعْلَب', emoji:'🦊', snd:null},
  {l:'ج', name:'جِيم', word:'جَمَل', emoji:'🐪', snd:null},
  {l:'ح', name:'حَا', word:'حُصَان', emoji:'🐴', snd:'animal-horse.mp3'},
  {l:'خ', name:'خَا', word:'خَرُوف', emoji:'🐑', snd:'animal-sheep.mp3'},
  {l:'د', name:'دَال', word:'دُبّ', emoji:'🐻', snd:null},
  {l:'ذ', name:'ذَال', word:'ذِئْب', emoji:'🐺', snd:'animal-wolf.mp3'},
  {l:'ر', name:'رَا', word:'رُوبُوت', emoji:'🤖', snd:null},
  {l:'ز', name:'زَاي', word:'زَرَافَة', emoji:'🦒', snd:null},
  {l:'س', name:'سِين', word:'سَمَكَة', emoji:'🐟', snd:null},
  {l:'ش', name:'شِين', word:'شَمْس', emoji:'☀️', snd:null},
  {l:'ص', name:'صَاد', word:'صَقْر', emoji:'🦅', snd:null},
  {l:'ض', name:'ضَاد', word:'ضِفْدَع', emoji:'🐸', snd:'animal-frog.mp3'},
  {l:'ط', name:'طَا', word:'طَاوُوس', emoji:'🦚', snd:'animal-peacock.mp3'},
  {l:'ظ', name:'ظَا', word:'ظَبْي', emoji:'🦌', snd:null},
  {l:'ع', name:'عَيْن', word:'عُصْفُور', emoji:'🐦', snd:'animal-bird.mp3'},
  {l:'غ', name:'غَيْن', word:'غُرَاب', emoji:'🐦‍⬛', snd:null},
  {l:'ف', name:'فَا', word:'فِيل', emoji:'🐘', snd:'animal-elephant.mp3'},
  {l:'ق', name:'قَاف', word:'قِطَّة', emoji:'🐱', snd:'animal-cat.mp3'},
  {l:'ك', name:'كَاف', word:'كَلْب', emoji:'🐶', snd:'animal-dog.mp3'},
  {l:'ل', name:'لَام', word:'لَقْلَق', emoji:'🦢', snd:null},
  {l:'م', name:'مِيم', word:'مَيْمُون', emoji:'🐒', snd:null},
  {l:'ن', name:'نُون', word:'نَحْلَة', emoji:'🐝', snd:'animal-bee.mp3'},
  {l:'ه', name:'هَا', word:'هُدْهُد', emoji:'🐤', snd:null},
  {l:'و', name:'وَاو', word:'وَزَّة', emoji:'🦆', snd:'animal-goose.mp3'},
  {l:'ي', name:'يَا', word:'يَمَامَة', emoji:'🕊️', snd:null}
];

const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function arNum(n){
  return String(n).split('').map(d => AR_DIGITS[+d] ?? d).join('');
}
const NUM_NAMES = ['','واحد','اتنين','تلاتة','أربعة','خمسة','ستة','سبعة','تمانية','تسعة','عشرة',
  'حداشر','اتناشر','تلتاشر','أربعتاشر','خمستاشر','ستاشر','سبعتاشر','تمنتاشر','تسعتاشر','عشرين'];

const NUMBERS = Array.from({length:20}, (_,i) => {
  const n = i+1;
  const emoji = ['⭐','🍎','🐟','🌸','🐥','🍓','🚗','🎈','🦋','🍪'][i%10];
  return {n, label:arNum(n), name:NUM_NAMES[n], emoji};
});

const COLORS = [
  {name:'أَحْمَر', hex:'#EF5B5B'},
  {name:'أَزْرَق', hex:'#3FA5DB'},
  {name:'أَصْفَر', hex:'#FFD93B'},
  {name:'أَخْضَر', hex:'#4CB45B'},
  {name:'بُرْتُقَانِي', hex:'#FF9F45'},
  {name:'بَنَفْسَجِي', hex:'#8B7BD8'},
  {name:'وَرْدِي', hex:'#FF9EC4'},
  {name:'بُنِّي', hex:'#8D5A38'},
  {name:'أَسْوَد', hex:'#3D2B24'},
  {name:'أَبْيَض', hex:'#FFFFFF'}
];

const SHAPES = [
  {name:'دَايْرَة', key:'circle'},
  {name:'مُرَبَّع', key:'square'},
  {name:'مُثَلَّث', key:'triangle'},
  {name:'نَجْمَة', key:'star'},
  {name:'قَلْب', key:'heart'},
  {name:'مُسْتَطِيل', key:'rect'},
  {name:'بَيْضَة', key:'oval'}
];

const ANIMALS = [
  {name:'قِطَّة', sound:'مياو مياو', emoji:'🐱'},
  {name:'كَلْب', sound:'هَوْ هَوْ', emoji:'🐶'},
  {name:'بَقَرَة', sound:'مُوووو', emoji:'🐮'},
  {name:'خَرُوف', sound:'مَاعْ مَاعْ', emoji:'🐑'},
  {name:'بَطَّة', sound:'بَطْ بَطْ', emoji:'🦆'},
  {name:'دِيك', sound:'كُوكُوكُو', emoji:'🐓'},
  {name:'عُصْفُور', sound:'زِقْزِقَة', emoji:'🐦'},
  {name:'حُصَان', sound:'هِيهِيهِي', emoji:'🐴'},
  {name:'فِيل', sound:'بَارررر', emoji:'🐘'},
  {name:'أَسَد', sound:'أَررررر', emoji:'🦁'},
  {name:'ضِفْدَع', sound:'كْوَاك كْوَاك', emoji:'🐸'},
  {name:'نَحْلَة', sound:'زززززز', emoji:'🐝'}
];

/* كل مشهد: sky = day | night | sunset | room ، ground = grass | sand | sea | floor | none */
const STORIES = [
  {
    id:'cat-star', title:'القِطَّة الصغيرة والنَّجمة', emoji:'🐱', free:true,
    pages:[
      {t:'كان في قِطَّة صغيرة اسمها نونة، قاعدة في البلكونة وبتبص على السما.',
       s:{sky:'night', ground:'sand', items:[{t:'cat',x:150,y:255,s:1.4},{t:'star',x:80,y:80,s:0.6},{t:'star',x:320,y:60,s:0.45}]}},
      {t:'شافت نَجمة صغيرة بتلمع، قالت لها: تعالى العبي معايا!',
       s:{sky:'night', ground:'sand', items:[{t:'cat',x:120,y:260,s:1.3},{t:'star',x:290,y:120,s:1.1}]}},
      {t:'النَجمة ضحكت وقالت: أنا بعيدة أوي، بس أنا بشوفك كل يوم.',
       s:{sky:'night', ground:'sand', items:[{t:'moon',x:290,y:150,s:1.2},{t:'star',x:120,y:100,s:0.9}]}},
      {t:'نونة نامت وهي مبتسمة، والنَجمة سهرت تحرسها.',
       s:{sky:'night', ground:'sand', items:[{t:'cat',x:200,y:265,s:1.5},{t:'star',x:330,y:80,s:0.6},{t:'moon',x:80,y:100,s:0.8}]}},
      {t:'الصبح نونة قالت: أنا هعمل حاجة حلوة النهاردة، وهحكيها للنَجمة بالليل.',
       s:{sky:'day', ground:'grass', items:[{t:'sun',x:330,y:70,s:0.9},{t:'cat',x:170,y:260,s:1.4},{t:'flower',x:290,y:265,s:0.7}]}}
    ]
  },
  {
    id:'salma-lemon', title:'سلمى واللَّيمونة', emoji:'🍋', free:false,
    pages:[
      {t:'سلمى لقيت ليمونة صفرا وقعت من الشجرة.',
       s:{sky:'day', ground:'grass', items:[{t:'tree',x:300,y:250,s:1.5},{t:'girl',x:150,y:260,s:1.3},{t:'lemon',x:200,y:270,s:0.6}]}},
      {t:'شمّتها… ريحتها حلوة أوي! قالت: أنا هعمل عصير ليمون.',
       s:{sky:'day', ground:'grass', items:[{t:'girl',x:170,y:260,s:1.4},{t:'lemon',x:250,y:265,s:0.8}]}},
      {t:'تيتا قالت: تعالى نعمل عصير لكل العيلة.',
       s:{sky:'day', ground:'floor', items:[{t:'grandma',x:270,y:260,s:1.4},{t:'girl',x:120,y:260,s:1.3}]}},
      {t:'حطّوا سُكَّر وميّة وتلج، وقَلَّبوا كويس.',
       s:{sky:'day', ground:'floor', items:[{t:'cup',x:150,y:255,s:1.4},{t:'cup',x:250,y:255,s:1.4},{t:'lemon',x:330,y:265,s:0.6}]}},
      {t:'الكل شرب وقال: تِسْلَم إيدك يا سلمى!',
       s:{sky:'day', ground:'floor', items:[{t:'girl',x:130,y:260,s:1.4},{t:'grandma',x:280,y:260,s:1.4},{t:'cup',x:210,y:265,s:0.7}]}}
    ]
  },
  {
    id:'elephant-sneeze', title:'الفيل اللي مش عارف يَعْطِس', emoji:'🐘', free:false,
    pages:[
      {t:'كان في فيل صغير اسمه فوفو، عايز يَعْطِس ومش عارف.',
       s:{sky:'day', ground:'grass', items:[{t:'elephant',x:200,y:265,s:1.6}]}},
      {t:'شمّ وردة… ولا حاجة.',
       s:{sky:'day', ground:'grass', items:[{t:'elephant',x:150,y:265,s:1.5},{t:'flower',x:290,y:270,s:0.9}]}},
      {t:'شمّ تراب… ولا حاجة. فوفو زعل خالص.',
       s:{sky:'day', ground:'sand', items:[{t:'elephant',x:200,y:265,s:1.6}]}},
      {t:'العصفور قال له: خُد نَفَس عميق، وفكّر في حاجة مُضحكة!',
       s:{sky:'day', ground:'grass', items:[{t:'elephant',x:160,y:265,s:1.5},{t:'bird',x:290,y:190,s:1.1}]}},
      {t:'هاتشوووو! فوفو عَطَس، وكل الحيوانات ضحكت، وبقى أسعد فيل.',
       s:{sky:'day', ground:'grass', items:[{t:'elephant',x:200,y:265,s:1.6},{t:'star',x:100,y:90,s:0.6},{t:'bird',x:300,y:150,s:0.9}]}}
    ]
  },
  {
    id:'bulbul-song', title:'كوكو وأُغنية الصُّبح', emoji:'🐦', free:false,
    pages:[
      {t:'كل يوم الصبح، كوكو بيغنّي: صباح الخير يا شمس!',
       s:{sky:'sunset', ground:'grass', items:[{t:'tree',x:120,y:250,s:1.5},{t:'bird',x:150,y:170,s:1.1},{t:'sun',x:320,y:90,s:0.9}]}},
      {t:'الشمس بتسمع، وتبتسم، وتطلع شوية شوية.',
       s:{sky:'sunset', ground:'grass', items:[{t:'sun',x:200,y:150,s:1.6},{t:'cloud',x:90,y:70,s:0.7}]}},
      {t:'القِطَّة فتحت عينيها: مياو… صباح الخير يا كوكو.',
       s:{sky:'day', ground:'grass', items:[{t:'cat',x:150,y:265,s:1.4},{t:'bird',x:290,y:200,s:1}]}},
      {t:'الأولاد صحوا على الأغنية، وفتحوا الشباك.',
       s:{sky:'day', ground:'grass', items:[{t:'house',x:110,y:255,s:1.5},{t:'boy',x:260,y:265,s:1.3},{t:'bird',x:330,y:170,s:0.8}]}},
      {t:'وأغنية كوكو بتخلّي الصبح أحلى.',
       s:{sky:'day', ground:'grass', items:[{t:'bird',x:200,y:180,s:1.5},{t:'sun',x:330,y:70,s:0.8},{t:'flower',x:90,y:270,s:0.8}]}}
    ]
  },
  {
    id:'bear-shadow', title:'الدُّبدوب اللي خاف من الظِّل', emoji:'🐻', free:false,
    pages:[
      {t:'دبدوب شاف ظِلّ كبير على الحيطة، وخاف.',
       s:{sky:'room', ground:'floor', items:[{t:'bear',x:160,y:260,s:1.4},{t:'shadow',x:290,y:230,s:1.4}]}},
      {t:'قال: مين ده؟ الظِّل مردّش عليه.',
       s:{sky:'room', ground:'floor', items:[{t:'bear',x:150,y:260,s:1.4},{t:'shadow',x:300,y:235,s:1.3}]}},
      {t:'ماما ولّعت النور… والظِّل اختفى.',
       s:{sky:'room', ground:'floor', items:[{t:'grandma',x:270,y:260,s:1.4},{t:'bear',x:130,y:260,s:1.3},{t:'sun',x:330,y:80,s:0.6}]}},
      {t:'ماما قالت: الظِّل بيطلع من النور، مش حاجة تخوّف.',
       s:{sky:'room', ground:'floor', items:[{t:'grandma',x:250,y:260,s:1.4},{t:'bear',x:120,y:260,s:1.3}]}},
      {t:'دبدوب نام وهو مطمّن، وقال: أنا شجاع.',
       s:{sky:'night', ground:'floor', items:[{t:'bed',x:200,y:250,s:1.7},{t:'star',x:330,y:80,s:0.6},{t:'moon',x:80,y:90,s:0.8}]}}
    ]
  },
  {
    id:'habiba-sea', title:'حبيبة والبحر', emoji:'🌊', free:false,
    pages:[
      {t:'حبيبة راحت البحر أول مرة في حياتها.',
       s:{sky:'day', ground:'sea', items:[{t:'girl',x:120,y:255,s:1.3},{t:'sun',x:330,y:70,s:0.9}]}},
      {t:'شافت مَرْكَب بيعدّي، قالت له: بييييب! والمَرْكَب ردّ عليها بالبوق.',
       s:{sky:'day', ground:'sea', items:[{t:'boat',x:260,y:230,s:1.5},{t:'girl',x:90,y:255,s:1.2}]}},
      {t:'شافت سَمَكة برتقاني بتلعب في الميّة.',
       s:{sky:'day', ground:'sea', items:[{t:'fish',x:230,y:250,s:1.4},{t:'girl',x:110,y:255,s:1.2}]}},
      {t:'عملت قَلْعة من الرمل، وحطّت عليها صدفة.',
       s:{sky:'day', ground:'sand', items:[{t:'girl',x:150,y:265,s:1.4},{t:'star',x:280,y:265,s:0.5},{t:'butterfly',x:320,y:150,s:0.6}]}},
      {t:'والشمس غربت، وحبيبة قالت: أنا هاجي تاني بكرة.',
       s:{sky:'sunset', ground:'sea', items:[{t:'girl',x:140,y:255,s:1.3},{t:'sun',x:300,y:160,s:1.3},{t:'palm',x:60,y:265,s:1.2}]}}
    ]
  },
  {
    id:'duck-lost', title:'البَطَّة اللي غلطت الطريق', emoji:'🦆', free:false,
    pages:[
      {t:'بطة صغيرة مشيت ورا فراشة، وغلطت الطريق.',
       s:{sky:'day', ground:'grass', items:[{t:'duck',x:160,y:265,s:1.4},{t:'butterfly',x:280,y:170,s:0.9}]}},
      {t:'لقت نفسها في جنينة كبيرة، وخافت شوية.',
       s:{sky:'day', ground:'grass', items:[{t:'duck',x:200,y:265,s:1.3},{t:'tree',x:80,y:250,s:1.4},{t:'tree',x:330,y:250,s:1.3}]}},
      {t:'القِطَّة قالت: متخافيش، أنا هوريكي الطريق.',
       s:{sky:'day', ground:'grass', items:[{t:'cat',x:140,y:265,s:1.3},{t:'duck',x:270,y:265,s:1.2}]}},
      {t:'مشوا مع بعض لحد البِرْكة.',
       s:{sky:'day', ground:'sea', items:[{t:'cat',x:110,y:250,s:1.2},{t:'duck',x:270,y:240,s:1.2}]}},
      {t:'البطة قالت: شكرًا يا قطة! وبقوا أصحاب.',
       s:{sky:'sunset', ground:'grass', items:[{t:'duck',x:150,y:265,s:1.3},{t:'cat',x:260,y:265,s:1.3},{t:'sun',x:70,y:80,s:0.8}]}}
    ]
  },
  {
    id:'nono-brush', title:'نونو والفُرْشة', emoji:'🪥', free:false,
    pages:[
      {t:'نونو مش بيحب يغسل سنانه.',
       s:{sky:'room', ground:'floor', items:[{t:'boy',x:170,y:260,s:1.5},{t:'toothbrush',x:300,y:255,s:1.1}]}},
      {t:'الفُرْشة قالت له: أنا هعمل فقاقيع، تعالى!',
       s:{sky:'room', ground:'floor', items:[{t:'toothbrush',x:200,y:250,s:1.7},{t:'cup',x:310,y:260,s:1.1}]}},
      {t:'نونو غسل سنانه، وعدّ للعشرة.',
       s:{sky:'room', ground:'floor', items:[{t:'boy',x:170,y:260,s:1.5},{t:'toothbrush',x:290,y:250,s:1.2}]}},
      {t:'سنانه بقت بتلمع، والتفاحة بقت بتضحك.',
       s:{sky:'room', ground:'floor', items:[{t:'boy',x:150,y:260,s:1.4},{t:'apple',x:280,y:265,s:1.1}]}},
      {t:'ونام نونو وهو مبتسم.',
       s:{sky:'night', ground:'floor', items:[{t:'bed',x:200,y:250,s:1.7},{t:'moon',x:330,y:80,s:0.7},{t:'star',x:70,y:80,s:0.5}]}}
    ]
  },
  {
    id:'moon-night', title:'القَمَر بيقول تِصْبَح على خير', emoji:'🌙', free:false,
    pages:[
      {t:'لما الدنيا تهدى، القَمَر بيطلع يقول: تِصْبَح على خير.',
       s:{sky:'night', ground:'grass', items:[{t:'moon',x:200,y:140,s:1.5},{t:'house',x:110,y:260,s:1.3}]}},
      {t:'النُّجوم بتعدّ مع الأطفال: واحد، اتنين، تلاتة…',
       s:{sky:'night', ground:'grass', items:[{t:'star',x:100,y:90,s:0.8},{t:'star',x:200,y:70,s:0.6},{t:'star',x:300,y:100,s:0.7}]}},
      {t:'القِطَّة نامت على السجادة.',
       s:{sky:'night', ground:'floor', items:[{t:'cat',x:200,y:270,s:1.5}]}},
      {t:'والقَمَر بيراقب لحد ما الكل ينام.',
       s:{sky:'night', ground:'floor', items:[{t:'bed',x:160,y:255,s:1.6},{t:'moon',x:320,y:90,s:0.8}]}},
      {t:'تِصْبَح على خير يا حبيبي.',
       s:{sky:'night', ground:'sand', items:[{t:'moon',x:200,y:150,s:1.6},{t:'star',x:70,y:70,s:0.5},{t:'star',x:330,y:70,s:0.5}]}}
    ]
  }
];

try { window.LETTERS=LETTERS; window.STORIES=STORIES; window.NUMBERS=NUMBERS; window.COLORS=COLORS; window.SHAPES=SHAPES; window.ANIMALS=ANIMALS; window.arNum=arNum; } catch(e){}
