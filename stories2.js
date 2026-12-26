/* حكايات إضافية — كلها أصلية، كل واحدة ليها قيمة أخلاقية. */
(function(){
const S2 = [
  {id:'mouse-rain', title:'الفأر الصغير والمطر', emoji:'🐭', moral:'الصبر',
   pages:[
    {t:'فأر صغير كان قاعد في بيته، وسمع صوت مطر قوي.', s:{sky:'room',ground:'floor',items:[{t:'mouse',x:170,y:265,s:1.5},{t:'house',x:310,y:260,s:0.9}]}},
    {t:'قال: أنا عايز ألعب برّه! بس الميّة بتملا كل حاجة.', s:{sky:'day',ground:'grass',items:[{t:'mouse',x:200,y:265,s:1.4},{t:'cloud',x:120,y:70,s:0.9},{t:'cloud',x:280,y:60,s:0.7}]}},
    {t:'قعد يستنى، وشرب شاي دافي مع أمه.', s:{sky:'room',ground:'floor',items:[{t:'mouse',x:150,y:265,s:1.4},{t:'cup',x:280,y:265,s:1.1}]}},
    {t:'بعد شوية، المطر وقف، والشمس طلعت.', s:{sky:'day',ground:'grass',items:[{t:'sun',x:320,y:80,s:1},{t:'mouse',x:170,y:265,s:1.4}]}},
    {t:'الفأر خرج يجري في الميّة، وكان أسعد فأر في الدنيا.', s:{sky:'day',ground:'grass',items:[{t:'mouse',x:200,y:265,s:1.5},{t:'flower',x:300,y:270,s:0.8}]}},
    {t:'اتعلم إن الصبر بيفتح أبواب حلوة.', s:{sky:'sunset',ground:'grass',items:[{t:'mouse',x:170,y:265,s:1.4},{t:'sun',x:90,y:100,s:0.8}]}}
   ]},
  {id:'chick-fly', title:'الكتكوت اللي عايز يطير', emoji:'🐤', moral:'الثقة في النفس',
   pages:[
    {t:'كتكوت صغير شاف عصفور بيطير، وقال: أنا كمان عايز أطير!', s:{sky:'day',ground:'grass',items:[{t:'chick',x:150,y:265,s:1.5},{t:'bird',x:300,y:160,s:1}]}},
    {t:'نطّ ونطّ، وبس وقع على الأرض.', s:{sky:'day',ground:'grass',items:[{t:'chick',x:200,y:265,s:1.5}]}},
    {t:'العصفور قال له: إنت لسه صغير، عندك حاجات تانية بتعملها حلو.', s:{sky:'day',ground:'grass',items:[{t:'chick',x:160,y:265,s:1.4},{t:'bird',x:290,y:230,s:0.9}]}},
    {t:'الكتكوت فكّر، ولقى إنه بيعرف يغنّي أحلى من الكل.', s:{sky:'day',ground:'grass',items:[{t:'chick',x:200,y:265,s:1.5},{t:'flower',x:110,y:270,s:0.8}]}},
    {t:'غنّى الصبح لكل الحيوانات، والكل صفّق له.', s:{sky:'sunset',ground:'grass',items:[{t:'chick',x:180,y:265,s:1.5},{t:'cat',x:300,y:270,s:1.1}]}},
    {t:'واتعلم إن كل واحد فيه حاجة حلوة، حتى لو مش زي التاني.', s:{sky:'day',ground:'grass',items:[{t:'chick',x:160,y:265,s:1.4},{t:'rabbit',x:290,y:270,s:1.1}]}}
   ]},
  {id:'sara-sun', title:'سارة والشمس اللي غابت', emoji:'🌇', moral:'الاطمئنان',
   pages:[
    {t:'سارة كانت بتلعب في الجنينة، وفجأة الشمس بدأت تغيب.', s:{sky:'sunset',ground:'grass',items:[{t:'girl',x:150,y:265,s:1.5},{t:'sun',x:300,y:150,s:1.1}]}},
    {t:'زعلت وقالت: أنا عايزة الشمس تفضل معايا!', s:{sky:'sunset',ground:'grass',items:[{t:'girl',x:200,y:265,s:1.5}]}},
    {t:'ماما قالت لها: الشمس بتروح تنام، وبترجع بكرة الصبح.', s:{sky:'sunset',ground:'grass',items:[{t:'girl',x:130,y:265,s:1.3},{t:'grandma',x:280,y:265,s:1.3}]}},
    {t:'سارة قالت: يعني زيي لما أنام وأصحى؟', s:{sky:'night',ground:'floor',items:[{t:'girl',x:160,y:265,s:1.4},{t:'bed',x:300,y:265,s:1.2}]}},
    {t:'نامت وهي مطمنة، والقمر قال لها: تصبح على خير.', s:{sky:'night',ground:'floor',items:[{t:'bed',x:190,y:260,s:1.6},{t:'moon',x:330,y:90,s:0.8}]}},
    {t:'وفي الصبح، الشمس رجعت زي ما وعدت.', s:{sky:'day',ground:'grass',items:[{t:'sun',x:300,y:80,s:1.1},{t:'girl',x:150,y:265,s:1.4}]}}
   ]},
  {id:'lion-water', title:'الأسد اللي كان بيخاف من الميّة', emoji:'🦁', moral:'الشجاعة',
   pages:[
    {t:'كان في أسد كبير، بيخاف من الميّة ومش بيحب يقرب من البركة.', s:{sky:'day',ground:'grass',items:[{t:'lion',x:150,y:265,s:1.5},{t:'palm',x:310,y:265,s:1.2}]}},
    {t:'في يوم، عصفور صغير وقع في البركة، ومحدش سمعه غير الأسد.', s:{sky:'day',ground:'sea',items:[{t:'bird',x:250,y:230,s:1},{t:'lion',x:110,y:250,s:1.3}]}},
    {t:'الأسد قال: أنا خايف… بس العصفور محتاجني.', s:{sky:'day',ground:'sea',items:[{t:'lion',x:200,y:245,s:1.4}]}},
    {t:'خد نفس، ودخل الميّة، وشال العصفور بسنانه براحة.', s:{sky:'day',ground:'sea',items:[{t:'lion',x:180,y:245,s:1.4},{t:'bird',x:260,y:200,s:0.9}]}},
    {t:'العصفور قال: شكرًا يا أشجع أسد في الغابة.', s:{sky:'sunset',ground:'grass',items:[{t:'lion',x:150,y:265,s:1.4},{t:'bird',x:280,y:200,s:1}]}},
    {t:'ومن يومها، الأسد بقى يدخل الميّة من غير خوف.', s:{sky:'day',ground:'sea',items:[{t:'lion',x:200,y:245,s:1.5}]}}
   ]},
  {id:'moon-forgot', title:'القمر اللي نسي يطلع', emoji:'🌙', moral:'المسؤولية',
   pages:[
    {t:'القمر كان نايم، ونسي إن دوره إنه يطلع ينوّر السما.', s:{sky:'night',ground:'none',items:[{t:'moon',x:200,y:150,s:1.6}]}},
    {t:'النجوم استنت، والدنيا بقت ضلمة خالص.', s:{sky:'night',ground:'grass',items:[{t:'star',x:120,y:100,s:0.7},{t:'star',x:280,y:90,s:0.6},{t:'house',x:200,y:260,s:1.3}]}},
    {t:'نجمة صغيرة طلعت صحّته: يا قمر، الناس مستنية نورك!', s:{sky:'night',ground:'none',items:[{t:'moon',x:170,y:160,s:1.4},{t:'star',x:290,y:130,s:0.9}]}},
    {t:'القمر فتح عينيه، وقال: آه، أنا آسف! وقام على طول.', s:{sky:'night',ground:'none',items:[{t:'moon',x:200,y:150,s:1.7}]}},
    {t:'نوّر السما، والبيوت بقت واضحة، والأطفال ناموا مبسوطين.', s:{sky:'night',ground:'grass',items:[{t:'moon',x:290,y:110,s:1.1},{t:'house',x:140,y:265,s:1.4}]}},
    {t:'واتعلم إن كل واحد ليه شغلانة، والناس مستنية منه.', s:{sky:'night',ground:'sand',items:[{t:'moon',x:200,y:150,s:1.6},{t:'star',x:90,y:80,s:0.5}]}}
   ]},
  {id:'grandpa-apple', title:'الجد والتفاحة الكبيرة', emoji:'🍎', moral:'المشاركة',
   pages:[
    {t:'الجد رجع من السوق ومعه تفاحة كبيرة أوي.', s:{sky:'day',ground:'grass',items:[{t:'grandma',x:160,y:265,s:1.5},{t:'apple',x:290,y:270,s:1.2}]}},
    {t:'حفيده شافها وقال: دي كلها ليا؟', s:{sky:'day',ground:'floor',items:[{t:'boy',x:150,y:265,s:1.4},{t:'apple',x:280,y:265,s:1.1}]}},
    {t:'الجد ضحك وقال: تعالى نقسمها، ونعمل منها حتت لكل واحد في البيت.', s:{sky:'day',ground:'floor',items:[{t:'grandma',x:120,y:265,s:1.3},{t:'boy',x:260,y:265,s:1.2},{t:'apple',x:200,y:270,s:0.9}]}},
    {t:'قطعوها حتت صغيرة، وحطوها في طبق.', s:{sky:'day',ground:'floor',items:[{t:'cup',x:160,y:260,s:1.2},{t:'apple',x:250,y:265,s:1}]}},
    {t:'كل واحد خد حتة، والحفيد خد أكبر حتة… وديّها لأمه.', s:{sky:'day',ground:'floor',items:[{t:'boy',x:150,y:265,s:1.4},{t:'grandma',x:290,y:265,s:1.3}]}},
    {t:'الجد قال: التفاحة بقت أحلى لما قسمناها.', s:{sky:'sunset',ground:'grass',items:[{t:'grandma',x:160,y:265,s:1.4},{t:'boy',x:280,y:270,s:1.2}]}}
   ]},
  {id:'yasmin-butterfly', title:'ياسمين والفراشة', emoji:'🦋', moral:'الرفق',
   pages:[
    {t:'ياسمين شافت فراشة حلوة واقفة على وردة.', s:{sky:'day',ground:'grass',items:[{t:'girl',x:150,y:265,s:1.4},{t:'butterfly',x:280,y:200,s:0.9},{t:'flower',x:300,y:270,s:0.8}]}},
    {t:'حبت تمسكها وتحطها في علبة عشان تفضل معاها.', s:{sky:'day',ground:'grass',items:[{t:'girl',x:200,y:265,s:1.5}]}},
    {t:'الفراشة خافت، وبقت ترفرف بسرعة ومش عارفة تطير.', s:{sky:'day',ground:'grass',items:[{t:'butterfly',x:200,y:200,s:1.1}]}},
    {t:'ياسمين قالت: أنا آسفة، إنتي بتخصلي في السما مش في علبة.', s:{sky:'day',ground:'grass',items:[{t:'girl',x:160,y:265,s:1.4},{t:'butterfly',x:270,y:180,s:0.9}]}},
    {t:'فتحت إيديها، والفراشة طارت لفوق ولفّت حواليها.', s:{sky:'day',ground:'grass',items:[{t:'girl',x:170,y:265,s:1.5},{t:'butterfly',x:270,y:140,s:1}]}},
    {t:'ياسمين ضحكت: أحلى حاجة إنك تسيب اللي بتحبه حر.', s:{sky:'sunset',ground:'grass',items:[{t:'girl',x:160,y:265,s:1.4},{t:'sun',x:320,y:110,s:0.9}]}}
   ]},
  {id:'baby-elephant', title:'الفيل الصغير وأمه', emoji:'🐘', moral:'حب الأم',
   pages:[
    {t:'الفيل الصغير كان بيمشي ورا أمه خطوة بخطوة.', s:{sky:'day',ground:'grass',items:[{t:'elephant',x:160,y:265,s:1.7},{t:'elephant',x:310,y:270,s:1.2}]}},
    {t:'شاف فراشة، وجري وراها، وبعد شوية لقى نفسه لوحده.', s:{sky:'day',ground:'grass',items:[{t:'elephant',x:200,y:265,s:1.4},{t:'butterfly',x:300,y:160,s:0.7}]}},
    {t:'خاف، ونادى: ماما! ماما!', s:{sky:'sunset',ground:'grass',items:[{t:'elephant',x:200,y:265,s:1.5}]}},
    {t:'سمع صوت خطوات كبيرة… أمه جاية تجري عليه.', s:{sky:'sunset',ground:'grass',items:[{t:'elephant',x:140,y:265,s:1.8},{t:'elephant',x:300,y:270,s:1.1}]}},
    {t:'حطّت خرطومها عليه، وقالت: أنا دايماً بلاقيك.', s:{sky:'sunset',ground:'grass',items:[{t:'elephant',x:200,y:265,s:1.7}]}},
    {t:'ومشي معاها، ومسك خرطومها بإيده الصغيرة.', s:{sky:'night',ground:'grass',items:[{t:'elephant',x:170,y:265,s:1.6},{t:'moon',x:320,y:90,s:0.8}]}}
   ]},
  {id:'giving-tree', title:'الشجرة اللي بتدي', emoji:'🌳', moral:'العطاء',
   pages:[
    {t:'كان في شجرة كبيرة في نص الجنينة، كل الناس بيستريحوا تحتها.', s:{sky:'day',ground:'grass',items:[{t:'tree',x:200,y:265,s:2}]}},
    {t:'العصافير بتبني عشها فوقها، والأولاد بيلعبوا تحتها.', s:{sky:'day',ground:'grass',items:[{t:'tree',x:170,y:265,s:1.9},{t:'bird',x:260,y:150,s:0.8},{t:'boy',x:320,y:275,s:1}]}},
    {t:'في يوم، الشجرة حسّت إنها تعبانة، وأوراقها بدأت تنشف.', s:{sky:'sunset',ground:'grass',items:[{t:'tree',x:200,y:265,s:1.9}]}},
    {t:'الأولاد قالوا: تعالي نسقيها كل يوم.', s:{sky:'day',ground:'grass',items:[{t:'girl',x:140,y:265,s:1.3},{t:'boy',x:250,y:270,s:1.2},{t:'tree',x:330,y:265,s:1.4}]}},
    {t:'سقوها، ونضّفوا حواليها، وحطوا لها تراب جديد.', s:{sky:'day',ground:'grass',items:[{t:'tree',x:200,y:265,s:1.9},{t:'flower',x:110,y:270,s:0.7}]}},
    {t:'الشجرة رجعت خضرا، وقالت: اللي بيدي، بيرجع له أحلى.', s:{sky:'day',ground:'grass',items:[{t:'tree',x:190,y:265,s:2},{t:'sun',x:320,y:80,s:0.9}]}}
   ]},
  {id:'truth-girl', title:'البنت اللي قالت الحقيقة', emoji:'💬', moral:'الصدق',
   pages:[
    {t:'مريم كانت بتلعب بالكورة جوه البيت.', s:{sky:'room',ground:'floor',items:[{t:'girl',x:180,y:265,s:1.5},{t:'ball',x:300,y:265,s:1}]}},
    {t:'الكورة خبطت في المزهرية، والمزهرية وقعت واتكسرت.', s:{sky:'room',ground:'floor',items:[{t:'girl',x:200,y:265,s:1.5},{t:'flower',x:300,y:265,s:0.9}]}},
    {t:'مريم خافت، وفكّرت تقول: القطة عملتها.', s:{sky:'room',ground:'floor',items:[{t:'girl',x:160,y:265,s:1.4},{t:'cat',x:290,y:270,s:1.1}]}},
    {t:'بس القطة بصّت لها، ومريم حسّت إن الحقيقة أحسن.', s:{sky:'room',ground:'floor',items:[{t:'girl',x:170,y:265,s:1.4},{t:'cat',x:280,y:270,s:1.1}]}},
    {t:'راحت لماما وقالت: أنا كسرتها، أنا آسفة.', s:{sky:'room',ground:'floor',items:[{t:'girl',x:140,y:265,s:1.3},{t:'grandma',x:280,y:265,s:1.4}]}},
    {t:'ماما حضنتها وقالت: الصدق أحلى من أي مزهرية.', s:{sky:'sunset',ground:'floor',items:[{t:'girl',x:170,y:265,s:1.4},{t:'grandma',x:290,y:265,s:1.4}]}}
   ]}
];
if (window.STORIES) window.STORIES.push(...S2);
window.STORIES2 = S2;
})();
