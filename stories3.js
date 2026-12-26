/* حكايات إضافية (٢) — أصلية بالكامل. */
(function(){
const S3 = [
  {id:'cloud-sea', title:'الغيمة اللي عايزة تشوف البحر', emoji:'☁️', moral:'الفضول',
   pages:[
    {t:'غيمة صغيرة كانت ماشية في السما، وسمعت عن حاجة اسمها البحر.', s:{sky:'day',ground:'none',items:[{t:'cloud',x:200,y:140,s:1.6}]}},
    {t:'سألت الشمس: البحر ده إيه؟ الشمس قالت: ميّة كبيرة أوي، بترمي موج.', s:{sky:'day',ground:'none',items:[{t:'cloud',x:150,y:150,s:1.3},{t:'sun',x:310,y:110,s:1}]}},
    {t:'الغيمة مشيت ورا الريح، ويوم ورا يوم، لحد ما شافت ميّة زرقا.', s:{sky:'day',ground:'sea',items:[{t:'cloud',x:200,y:120,s:1.4},{t:'boat',x:280,y:235,s:1.1}]}},
    {t:'نزلت مطر خفيف على البحر، والموج ضحك وقال: أهلاً بيكي.', s:{sky:'day',ground:'sea',items:[{t:'cloud',x:180,y:110,s:1.5},{t:'fish',x:290,y:250,s:1}]}},
    {t:'الغيمة بقت تيجي كل يوم، تسقي البحر وتسمع حكاياته.', s:{sky:'sunset',ground:'sea',items:[{t:'cloud',x:150,y:120,s:1.3},{t:'sun',x:300,y:160,s:1.2}]}},
    {t:'واتعلمت إن اللي بيسأل ويكتشف، بيلاقي دنيا أحلى.', s:{sky:'day',ground:'sea',items:[{t:'cloud',x:200,y:120,s:1.5},{t:'palm',x:70,y:265,s:1.1}]}}
   ]},
  {id:'bird-leaf', title:'عصفور وورقة', emoji:'🍃', moral:'الصداقة',
   pages:[
    {t:'عصفور صغير كان عايش على شجرة، وكل يوم بيكلّم ورقة من أوراقها.', s:{sky:'day',ground:'grass',items:[{t:'bird',x:170,y:200,s:1.2},{t:'tree',x:170,y:265,s:1.8}]}},
    {t:'الورقة قالت: أنا خضرا وحلوة، بس أنا ثابتة مش بعرف أطير.', s:{sky:'day',ground:'grass',items:[{t:'tree',x:200,y:265,s:1.9}]}},
    {t:'العصفور قال: وأنا بغني لك كل يوم عشان متزهقيش.', s:{sky:'sunset',ground:'grass',items:[{t:'bird',x:150,y:180,s:1.2},{t:'tree',x:200,y:265,s:1.8}]}},
    {t:'لما جه الخريف، الورقة صفرت ووقعت على الأرض.', s:{sky:'sunset',ground:'grass',items:[{t:'tree',x:200,y:265,s:1.8},{t:'bird',x:300,y:230,s:0.9}]}},
    {t:'العصفور نزل جنبها، وقعد يغني لها لحد ما نامت.', s:{sky:'sunset',ground:'grass',items:[{t:'bird',x:180,y:255,s:1.1},{t:'tree',x:120,y:265,s:1.4}]}},
    {t:'وفي الربيع، طلعت ورقة جديدة، والعصفور رجع يغني.', s:{sky:'day',ground:'grass',items:[{t:'tree',x:200,y:265,s:1.9},{t:'bird',x:290,y:180,s:1}]}}
   ]},
  {id:'turtle-race', title:'السلحفاة البطيئة اللي كسبت', emoji:'🐢', moral:'المثابرة',
   pages:[
    {t:'الأرنب كان بيجري بسرعة، والسلحفاة بتمشي واحدة واحدة.', s:{sky:'day',ground:'grass',items:[{t:'rabbit',x:140,y:265,s:1.4},{t:'turtle',x:290,y:270,s:1.3}]}},
    {t:'الأرنب ضحك: إنتي مش هتوصلي أبداً!', s:{sky:'day',ground:'grass',items:[{t:'rabbit',x:180,y:265,s:1.4},{t:'turtle',x:300,y:270,s:1.2}]}},
    {t:'السلحفاة قالت: أنا مش بسرعة، بس أنا مش بوقف.', s:{sky:'day',ground:'grass',items:[{t:'turtle',x:200,y:270,s:1.4}]}},
    {t:'الأرنب جري بسرعة، وبعد شوية تعب ونام تحت شجرة.', s:{sky:'day',ground:'grass',items:[{t:'rabbit',x:200,y:265,s:1.4},{t:'tree',x:300,y:265,s:1.5}]}},
    {t:'السلحفاة فضلت ماشية… ماشية… لحد ما وصلت.', s:{sky:'sunset',ground:'grass',items:[{t:'turtle',x:200,y:270,s:1.4},{t:'flower',x:300,y:270,s:0.8}]}},
    {t:'وصحيت الأرنب ولقى السلحفاة وصلت، وقال: إنتي علمتيني حاجة.', s:{sky:'sunset',ground:'grass',items:[{t:'rabbit',x:150,y:265,s:1.3},{t:'turtle',x:280,y:270,s:1.2}]}}
   ]},
  {id:'busy-bee', title:'النحلة الشغالة', emoji:'🐝', moral:'الاجتهاد',
   pages:[
    {t:'نحلة صغيرة كانت بتصحى بدري كل يوم، وتطير تجمع رحيق.', s:{sky:'day',ground:'grass',items:[{t:'bee',x:200,y:170,s:1.3},{t:'flower',x:300,y:270,s:0.9}]}},
    {t:'الفراشة قالت لها: إنتي بتشتغلي كتير! تعالى نلعب.', s:{sky:'day',ground:'grass',items:[{t:'bee',x:150,y:180,s:1.2},{t:'butterfly',x:280,y:190,s:1}]}},
    {t:'النحلة قالت: بعد ما أخلص، أنا هجيب حاجة حلوة للكل.', s:{sky:'day',ground:'grass',items:[{t:'bee',x:200,y:180,s:1.3},{t:'flower',x:120,y:270,s:0.8}]}},
    {t:'جمعت رحيق كتير، وعملت عسل في خليتها.', s:{sky:'day',ground:'grass',items:[{t:'bee',x:180,y:200,s:1.4}]}},
    {t:'وجابت العسل لكل الحيوانات، والكل شكّرها.', s:{sky:'sunset',ground:'grass',items:[{t:'bee',x:160,y:190,s:1.3},{t:'cup',x:280,y:265,s:1.1}]}},
    {t:'وقالت: الشغل الصغير كل يوم، بيعمل حاجة كبيرة.', s:{sky:'day',ground:'grass',items:[{t:'bee',x:200,y:180,s:1.3},{t:'sun',x:320,y:80,s:0.9}]}}
   ]},
  {id:'cat-fish', title:'القطة والسمكة', emoji:'🐱', moral:'العدل',
   pages:[
    {t:'القطة لقت سمكة كبيرة، والقطة التانية لقت سمكة صغيرة.', s:{sky:'day',ground:'floor',items:[{t:'cat',x:140,y:265,s:1.3},{t:'fish',x:220,y:265,s:0.9},{t:'fish',x:330,y:265,s:0.6}]}},
    {t:'القطة الكبيرة قالت: أنا هاخد الكبيرة عشان أنا أكبر.', s:{sky:'day',ground:'floor',items:[{t:'cat',x:200,y:265,s:1.4},{t:'fish',x:300,y:265,s:1}]}},
    {t:'القطة الصغيرة زعلت وقعدت في الركن.', s:{sky:'room',ground:'floor',items:[{t:'kitten',x:200,y:270,s:1.4}]}},
    {t:'بعد شوية، القطة الكبيرة فكّرت: لو أنا مكانها، كنت هزعل برضه.', s:{sky:'room',ground:'floor',items:[{t:'cat',x:170,y:265,s:1.4},{t:'fish',x:290,y:265,s:0.9}]}},
    {t:'قسمت السمكة نصين، وكل واحدة خدت نص كبير.', s:{sky:'day',ground:'floor',items:[{t:'cat',x:140,y:265,s:1.3},{t:'kitten',x:260,y:270,s:1.2},{t:'fish',x:330,y:265,s:0.7}]}},
    {t:'وأكلوا مع بعض، والأكل طعمه بقى أحلى.', s:{sky:'sunset',ground:'floor',items:[{t:'cat',x:160,y:265,s:1.3},{t:'kitten',x:280,y:270,s:1.2}]}}
   ]},
  {id:'bear-lost-star', title:'الدبدوب والنجمة الضايعة', emoji:'⭐', moral:'الطمأنينة',
   pages:[
    {t:'دبدوب كان كل ليلة بيعدّ النجوم قبل ما ينام.', s:{sky:'night',ground:'floor',items:[{t:'bear',x:170,y:265,s:1.4},{t:'star',x:290,y:110,s:0.8}]}},
    {t:'في ليلة، النجوم كانت مخبية ورا السحاب.', s:{sky:'night',ground:'floor',items:[{t:'bear',x:200,y:265,s:1.4},{t:'cloud',x:290,y:110,s:0.9}]}},
    {t:'دبدوب خاف: النجوم راحت فين؟', s:{sky:'night',ground:'floor',items:[{t:'bear',x:200,y:265,s:1.5}]}},
    {t:'ماما قالت: النجوم موجودة، بس السحاب مغطيها.', s:{sky:'night',ground:'floor',items:[{t:'grandma',x:270,y:265,s:1.4},{t:'bear',x:130,y:265,s:1.3}]}},
    {t:'قعدوا يستنوا، والسحاب مشي، والنجمة ظهرت تاني.', s:{sky:'night',ground:'floor',items:[{t:'bear',x:150,y:265,s:1.3},{t:'star',x:290,y:120,s:1}]}},
    {t:'دبدوب نام وهو بيقول: أي حاجة غايبة، بترجع تاني.', s:{sky:'night',ground:'floor',items:[{t:'bed',x:200,y:260,s:1.6},{t:'moon',x:320,y:90,s:0.8}]}}
   ]},
  {id:'duck-duckling', title:'البطة وبطبوط', emoji:'🦆', moral:'الحب بين الأخوات',
   pages:[
    {t:'البطة كان عندها أخ صغير اسمه بطبوط.', s:{sky:'day',ground:'grass',items:[{t:'duck',x:150,y:265,s:1.5},{t:'chick',x:280,y:270,s:1.2}]}},
    {t:'بطبوط كان بيعمل كل حاجة وراها، وبيعطلها.', s:{sky:'day',ground:'grass',items:[{t:'duck',x:200,y:265,s:1.4},{t:'chick',x:300,y:270,s:1.1}]}},
    {t:'البطة زهقت وقالت: سيبيني ألعب لوحدي!', s:{sky:'day',ground:'grass',items:[{t:'duck',x:180,y:265,s:1.5}]}},
    {t:'بطبوط زعل، وقعد لوحده جنب البركة.', s:{sky:'sunset',ground:'sea',items:[{t:'chick',x:200,y:250,s:1.2}]}},
    {t:'البطة حسّت إن اللعب لوحدها مش حلو، وراحت له.', s:{sky:'sunset',ground:'sea',items:[{t:'duck',x:150,y:250,s:1.3},{t:'chick',x:280,y:250,s:1.1}]}},
    {t:'قالت له: تعالى نلعب مع بعض، إنت أحلى أخ.', s:{sky:'day',ground:'sea',items:[{t:'duck',x:170,y:250,s:1.4},{t:'chick',x:280,y:250,s:1.2}]}}
   ]},
  {id:'three-monkeys', title:'القرود التلاتة والموزة', emoji:'🐒', moral:'التعاون',
   pages:[
    {t:'تلات قرود لقوا موزة عالية على الشجرة، ومش عارفين يوصلوا لها.', s:{sky:'day',ground:'grass',items:[{t:'monkey',x:110,y:270,s:1.2},{t:'monkey',x:200,y:270,s:1.2},{t:'monkey',x:290,y:270,s:1.2},{t:'tree',x:200,y:250,s:1.8}]}},
    {t:'قعدوا يجرّبوا لوحدهم، وكل واحد بيقع.', s:{sky:'day',ground:'grass',items:[{t:'monkey',x:200,y:270,s:1.4},{t:'tree',x:280,y:255,s:1.5}]}},
    {t:'قال واحد: تعالى نعمل برج! واحد يقف فوق التاني.', s:{sky:'day',ground:'grass',items:[{t:'monkey',x:170,y:270,s:1.2},{t:'monkey',x:250,y:270,s:1.1}]}},
    {t:'وقفوا فوق بعض، ووصلوا للموزة.', s:{sky:'day',ground:'grass',items:[{t:'monkey',x:200,y:280,s:1.5},{t:'apple',x:300,y:200,s:0.8}]}},
    {t:'نزّلوا الموزة، وقسموها تلاتة.', s:{sky:'sunset',ground:'grass',items:[{t:'monkey',x:140,y:270,s:1.1},{t:'monkey',x:220,y:270,s:1.1},{t:'monkey',x:300,y:270,s:1.1}]}},
    {t:'واتعلموا إن اللي بنعمله مع بعض، بنعمله أحسن.', s:{sky:'sunset',ground:'grass',items:[{t:'monkey',x:200,y:270,s:1.3},{t:'sun',x:70,y:100,s:0.8}]}}
   ]},
  {id:'sheep-sleep', title:'الخروف اللي مش عايز ينام', emoji:'🐑', moral:'النوم بدري',
   pages:[
    {t:'خروف صغير قال: أنا مش عايز أنام، أنا عايز ألعب!', s:{sky:'night',ground:'grass',items:[{t:'sheep',x:200,y:270,s:1.5}]}},
    {t:'قعد يعدّ في النجوم، ويعدّ في الأغنام.', s:{sky:'night',ground:'grass',items:[{t:'sheep',x:160,y:270,s:1.3},{t:'star',x:290,y:100,s:0.8}]}},
    {t:'في الصبح، كان تعبان ومش قادر يلعب.', s:{sky:'day',ground:'grass',items:[{t:'sheep',x:200,y:270,s:1.5}]}},
    {t:'أمه قالت: النوم هو اللي بيخليك قوي.', s:{sky:'day',ground:'grass',items:[{t:'sheep',x:140,y:270,s:1.4},{t:'sheep',x:290,y:275,s:1.2}]}},
    {t:'الخروف قرر ينام بدري الليلة دي.', s:{sky:'night',ground:'grass',items:[{t:'sheep',x:200,y:270,s:1.4},{t:'moon',x:310,y:90,s:0.8}]}},
    {t:'وفي الصبح صحّى نشيط، ولعب طول اليوم.', s:{sky:'day',ground:'grass',items:[{t:'sheep',x:180,y:270,s:1.5},{t:'sun',x:320,y:80,s:0.9}]}}
   ]},
  {id:'frog-big', title:'الضفدع اللي عايز يبقى كبير', emoji:'🐸', moral:'الرضا',
   pages:[
    {t:'ضفدع صغير كان بيقول: أنا عايز أبقى كبير زي الفيل.', s:{sky:'day',ground:'grass',items:[{t:'frog',x:150,y:270,s:1.2},{t:'elephant',x:300,y:275,s:1.6}]}},
    {t:'قعد ينفخ في نفسه، ويقول: أنا كبير… أنا كبير!', s:{sky:'day',ground:'grass',items:[{t:'frog',x:200,y:270,s:1.4}]}},
    {t:'بس كل ما ينفخ، يحسّ نفسه تعبان.', s:{sky:'day',ground:'grass',items:[{t:'frog',x:200,y:270,s:1.5}]}},
    {t:'الفيل قال له: أنا كبير، بس إنت بتعرف تنطّ في الميّة وأنا لأ.', s:{sky:'day',ground:'grass',items:[{t:'frog',x:160,y:270,s:1.2},{t:'elephant',x:290,y:275,s:1.6}]}},
    {t:'الضفدع نطّ في البركة، وعمل دوائر حلوة في الميّة.', s:{sky:'day',ground:'sea',items:[{t:'frog',x:200,y:255,s:1.3}]}},
    {t:'وقال: أنا مبسوط إني أنا.', s:{sky:'sunset',ground:'sea',items:[{t:'frog',x:200,y:255,s:1.3},{t:'sun',x:310,y:150,s:1}]}}
   ]},
  {id:'mama-love', title:'ماما بتحبني', emoji:'💞', moral:'الحب غير المشروط',
   pages:[
    {t:'الولد سأل ماما: إنتي بتحبيني ليه؟', s:{sky:'room',ground:'floor',items:[{t:'boy',x:160,y:265,s:1.4},{t:'grandma',x:290,y:265,s:1.4}]}},
    {t:'ماما قالت: بحبك عشان إنت إنت.', s:{sky:'room',ground:'floor',items:[{t:'grandma',x:200,y:265,s:1.5}]}},
    {t:'قال: حتى لو كسرت حاجة؟ قالت: حتى لو كسرت حاجة.', s:{sky:'room',ground:'floor',items:[{t:'boy',x:150,y:265,s:1.4},{t:'cup',x:280,y:265,s:1}]}},
    {t:'قال: حتى لو زعقت؟ قالت: حتى لو زعقت، بس بنتعلم مع بعض.', s:{sky:'room',ground:'floor',items:[{t:'boy',x:170,y:265,s:1.4},{t:'grandma',x:290,y:265,s:1.3}]}},
    {t:'الولد حضن ماما، وقال: وأنا كمان بحبك أوي.', s:{sky:'sunset',ground:'floor',items:[{t:'boy',x:170,y:265,s:1.4},{t:'grandma',x:280,y:265,s:1.4}]}},
    {t:'ونام وهو عارف إن في حد بيحبه مهما حصل.', s:{sky:'night',ground:'floor',items:[{t:'bed',x:200,y:260,s:1.6},{t:'moon',x:320,y:90,s:0.8}]}}
   ]}
];
if (window.STORIES) window.STORIES.push(...S3);
window.STORIES3 = S3;
})();
