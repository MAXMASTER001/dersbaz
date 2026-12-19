/* js/chemical-calculations.js */
'use strict';
const ChemicalCalculations=(()=>{
  let root=null,topic=-1,example=0,step=0;
  let quizMode=false,quizFilter='all',quizIndex=0,quizChoice=-1,quizWrong=false,quizHint=false;
  const quizSolved=new Set();

  const water='2H₂ + O₂ → 2H₂O',ammonia='N₂ + 3H₂ → 2NH₃',magnesium='2Mg + O₂ → 2MgO',carbonate='CaCO₃ → CaO + CO₂';
  const data=[
    {title:'Temel kavramlar',icon:'📘',cat:null,intro:[
      ['Tam verimli tepkime','Verilen koşullarda hesaplanan teorik ürünün tamamının elde edildiği tepkimedir. Verim %100’dür. Artan madde bulunabilir.'],
      ['Artanlı tepkime','Tepkenler denklemdeki mol oranına uygun miktarlarda alınmamıştır. Tepkime tam verimle yürürken sınırlayıcı bileşen biter; diğer tepkenin bir kısmı artar.'],
      ['Artansız tepkime','Tepkenler denklemdeki mol oranında alınır ve tam verimle tepkimeye girerse hepsi tükenir. Tepken artmaz.'],
      ['Sınırlayıcı bileşen','Tepkime ilerlerken ilk tükenen ve oluşabilecek ürün miktarını belirleyen tepkendir.']],
      note:'Tam verim ile artansız olma farklıdır. Tam verimli bir tepkime artanlı da olabilir, artansız da.',
      examples:[
        {eq:water,q:'4 mol H₂ ile 2 mol O₂ tam verimle tepkimeye giriyor. Kaç mol H₂O oluşur? Artan madde var mı?',steps:['Denkleme göre 2 mol H₂ için 1 mol O₂ gerekir ve 2 mol H₂O oluşur.','Miktarlar iki katına çıkmış: 4 mol H₂ için 2 mol O₂ gerekir. İki tepken de biter.','4 mol H₂O oluşur. Tepkime tam verimli ve artansızdır.'],rows:[['H₂','4 mol','4 mol','0'],['O₂','2 mol','2 mol','0'],['H₂O','0','4 mol oluşur','4 mol']]},
        {eq:water,q:'4 mol H₂ ile 3 mol O₂ tam verimle tepkimeye giriyor. Kaç mol su oluşur, hangi madde artar?',steps:['4 mol H₂ için 2 mol O₂ gerekir. Elimizde 3 mol O₂ vardır.','H₂ tamamen tükenir; O₂’den 3 − 2 = 1 mol artar.','4 mol H₂O oluşur. Verim %100 olmasına rağmen O₂ artmıştır.'],rows:[['H₂','4 mol','4 mol','0'],['O₂','3 mol','2 mol','1 mol'],['H₂O','0','4 mol oluşur','4 mol']]}]},
    {title:'Eşit mol',icon:'⚖️',cat:'esit_mol',intro:[['Eşit mol ne demektir?','Tepkenlerin başlangıçtaki mol sayıları aynıdır. Hangi maddenin önce biteceğini denklemdeki katsayılarla belirleriz.'],['Nasıl çözeriz?','Bir tepkenin tamamı harcanırsa diğerinden ne kadar gerektiğini orantıyla bul. Yeterli olup olmadığını kontrol et.']],note:'Eşit mol alınması, tepkenlerin artansız biteceği anlamına gelmez. Aşağıdaki örnekler tam verimlidir.',examples:[
      {eq:water,q:'Eşit mol, 2’şer mol H₂ ve O₂ alınıyor. Kaç mol su oluşur, kaç mol madde artar?',steps:['2 mol H₂’nin tamamı için 1 mol O₂ gerekir. 2 mol O₂ yeterlidir.','H₂ biter. O₂’den 2 − 1 = 1 mol artar.','2 mol H₂O oluşur.'],rows:[['H₂','2 mol','2 mol','0'],['O₂','2 mol','1 mol','1 mol'],['H₂O','0','2 mol oluşur','2 mol']]},
      {eq:ammonia,q:'3’er mol N₂ ve H₂ tam verimle tepkimeye giriyor. Kaç mol NH₃ oluşur, kaç mol N₂ artar?',steps:['1 mol N₂, 3 mol H₂ ile tepkimeye girer.','3 mol H₂ yalnız 1 mol N₂’yi tüketebilir. H₂ sınırlayıcı bileşendir.','2 mol NH₃ oluşur; N₂’den 3 − 1 = 2 mol artar.'],rows:[['N₂','3 mol','1 mol','2 mol'],['H₂','3 mol','3 mol','0'],['NH₃','0','2 mol oluşur','2 mol']]}]},
    {title:'Eşit kütle',icon:'🧱',cat:'esit_kutle',intro:[['Eşit kütle ne demektir?','Tepkenlerin başlangıç kütleleri aynıdır. Mol kütleleri farklı olduğunda mol sayıları genellikle farklıdır.'],['Nasıl çözeriz?','Önce verilen gramların kaç mol olduğunu bul. Sonra denklemdeki mol oranını kullan.']],note:'Eşit gram, eşit mol demek değildir. Örneklerde verim %100’dür.',examples:[
      {eq:magnesium,q:'24’er gram Mg ve O₂ alınıyor. Kaç gram MgO oluşur, hangi maddeden kaç gram artar?',steps:['Mg’nin 1 molü 24 g, O₂’nin 1 molü 32 g’dır. Denklem: 48 g Mg + 32 g O₂ → 80 g MgO.','48 g Mg için 32 g O₂ gerekiyorsa 24 g Mg için 16 g O₂ gerekir.','Mg biter. O₂’den 24 − 16 = 8 g artar. 24 + 16 = 40 g MgO oluşur.'],rows:[['Mg','24 g','24 g','0'],['O₂','24 g','16 g','8 g'],['MgO','0','40 g oluşur','40 g']]},
      {eq:water,q:'32’şer gram H₂ ve O₂ alınıyor. Kaç gram su oluşur, hangi maddeden kaç gram artar?',steps:['Denklemde 4 g H₂, 32 g O₂ ile birleşerek 36 g H₂O oluşturur.','32 g O₂’nin tamamı için yalnız 4 g H₂ gerekir. O₂ sınırlayıcıdır.','36 g H₂O oluşur. H₂’den 32 − 4 = 28 g artar. Kütle kontrolü: 64 = 36 + 28 g.'],rows:[['H₂','32 g','4 g','28 g'],['O₂','32 g','32 g','0'],['H₂O','0','36 g oluşur','36 g']]}]},
    {title:'Artan madde',icon:'📦',cat:'artan',intro:[['Artan madde','Tepkime sonunda harcanmadan kalan tepken miktarıdır. Başlangıç miktarından harcanan miktar çıkarılır.'],['İzlenecek yol','Denklemi denkleştir → gereken miktarı orantıyla bul → sınırlayıcıyı belirle → ürünü ve artanı hesapla.']],note:'Ürün miktarı, sınırlayıcı bileşene göre hesaplanır. Örnekler tam verimlidir.',examples:[
      {eq:water,q:'5 mol H₂ ve 2 mol O₂ tepkimeye giriyor. Kaç mol su oluşur? Hangi maddeden kaç mol artar?',steps:['2 mol O₂ için 4 mol H₂ gerekir. 5 mol H₂ yeterlidir.','O₂ biter. H₂’den 5 − 4 = 1 mol artar.','Denklemde 1 mol O₂’den 2 mol su oluşur; 2 mol O₂’den 4 mol H₂O oluşur.'],rows:[['H₂','5 mol','4 mol','1 mol'],['O₂','2 mol','2 mol','0'],['H₂O','0','4 mol oluşur','4 mol']]},
      {eq:magnesium,q:'48 g Mg ile 48 g O₂ tepkimeye giriyor. Oluşan MgO ve artan O₂ kaç gramdır?',steps:['2 mol Mg = 48 g; 1 mol O₂ = 32 g; 2 mol MgO = 80 g.','48 g Mg için 32 g O₂ gerekir. Mg tamamen biter.','80 g MgO oluşur. O₂’den 48 − 32 = 16 g artar. 96 = 80 + 16 g.'],rows:[['Mg','48 g','48 g','0'],['O₂','48 g','32 g','16 g'],['MgO','0','80 g oluşur','80 g']]}]},
    {title:'Saflık ve safsızlık',icon:'🔍',cat:null,intro:[['Saflık yüzdesi','Örneğin toplam kütlesinin yüzde kaçının istenen saf madde olduğunu gösterir.'],['Safsızlık','Örnekte bulunan diğer maddelerdir. Bu sorularda safsızlıkların tepkimeye girmediği kabul edilir.'],['Nasıl çözeriz?','Önce yüzde oranından saf madde kütlesini bul. Tepkime hesabını yalnız saf madde üzerinden yap.']],note:'Bu bölümde aksi belirtilmedikçe diğer tepken yeterli, verim %100 ve safsızlık tepkimeye girmiyor.',examples:[
      {eq:magnesium,q:'Kütlece %80 saf 30 g Mg örneği, yeterli O₂ ile tepkimeye giriyor. Kaç gram MgO oluşur?',steps:['100 g örnekte 80 g Mg varsa 30 g örnekte 24 g saf Mg vardır.','Tepkimeye girmeyen safsızlık: 30 − 24 = 6 g.','24 g Mg için 16 g O₂ harcanır ve 40 g MgO oluşur. 6 g safsızlık MgO kütlesine eklenmez.']},
      {eq:carbonate,q:'Kütlece %80 saf 125 g CaCO₃ örneği tamamen ayrışıyor. Kaç gram CO₂ oluşur?',steps:['100 g örnekte 80 g CaCO₃ varsa 125 g örnekte 100 g saf CaCO₃ bulunur.','1 mol CaCO₃ = 100 g; 1 mol CO₂ = 44 g.','100 g CaCO₃ → 44 g CO₂. 25 g safsızlık tepkimeye girmez.']} ]},
    {title:'Verim problemleri',icon:'🎯',cat:'verim',intro:[['Teorik ürün','Verilen saf tepkenler ve sınırlayıcı bileşene göre %100 verimde elde edilebilecek ürün miktarıdır.'],['Gerçek ürün','Uygulamada elde edilen ürün miktarıdır.'],['Yüzde verim','Gerçek ürün miktarının teorik ürün miktarına oranının yüzdesidir. Orantıda teorik ürünü %100 kabul ederiz.']],note:'Önce teorik ürünü bul; sonra yüzde orantısını kur. Saflık ve verim farklı kavramlardır.',examples:[
      {eq:magnesium,q:'24 g saf Mg, yeterli O₂ ile %80 verimle tepkimeye giriyor. Kaç gram MgO elde edilir?',steps:['%100 verimde 24 g Mg’den 40 g MgO elde edilir. Teorik ürün 40 g’dır.','%100 verim → 40 g; %80 verim → 32 g.','Gerçekte 32 g MgO elde edilir. Düşük verimden tek başına ne kadar tepken arttığı çıkarılamaz.']},
      {eq:carbonate,q:'Kütlece %80 saf 125 g CaCO₃ örneğinden 22 g CO₂ elde ediliyor. Tepkimenin yüzde verimi kaçtır?',steps:['125 g örneğin %80’i = 100 g saf CaCO₃.','100 g saf CaCO₃’ten %100 verimde 44 g CO₂ oluşur.','Teorik 44 g → %100; gerçek 22 g → %50. Tepkime verimi %50’dir.']} ]}
  ];

  const quiz=[
    // --- EŞİT MOL (2 kolay soru) ---
    {
      cat:'esit_mol',
      label:'Eşit mol',
      eq:water,
      badges:[['4 mol H₂','4 mol O₂'],['Tam verim','Kaç mol H₂O?']],
      q:'2H₂ + O₂ → 2H₂O tepkimesi için başlangıçta 4’er mol H₂ ve O₂ alınıyor. Tepkime tam verimle gerçekleştiğinde kaç mol H₂O oluşur?',
      options:['2 mol','4 mol','6 mol','8 mol'],
      correct:1,
      hint:'Denklemde 2 mol H₂ için 1 mol O₂ gerekir. 4 mol H₂’nin tamamı harcandığında kaç mol H₂O oluşur?',
      why:'4 mol H₂ için 2 mol O₂ gerekir. H₂ sınırlayıcı bileşendir ve tamamen biter (2 mol O₂ artar). 4 mol H₂’den 4 mol H₂O oluşur.'
    },
    {
      cat:'esit_mol',
      label:'Eşit mol',
      eq:ammonia,
      badges:[['6 mol N₂','6 mol H₂'],['Tam verim','Artan madde?']],
      q:'N₂ + 3H₂ → 2NH₃ tepkimesi için başlangıçta 6’şar mol N₂ ve H₂ alınıyor. Tepkime tam verimle gerçekleştiğinde hangi maddeden kaç mol artar?',
      options:['4 mol N₂ artar','2 mol N₂ artar','2 mol H₂ artar','Hiç madde artmaz'],
      correct:0,
      hint:'3 mol H₂ yalnız 1 mol N₂ ile tepkimeye girer. 6 mol H₂ kaç mol N₂ harcar?',
      why:'6 mol H₂’nin tamamı yalnızca 2 mol N₂ ile tepkimeye girer (H₂ biter). N₂’den 6 − 2 = 4 mol artar.'
    },

    // --- EŞİT KÜTLE (2 kolay soru) ---
    {
      cat:'esit_kutle',
      label:'Eşit kütle',
      eq:magnesium,
      badges:[['48 g Mg','48 g O₂'],['Mg: 24 · O: 16','Kaç g MgO?']],
      q:'2Mg + O₂ → 2MgO tepkimesine göre 48’er gram Mg ve O₂ tam verimle tepkimeye giriyor. Kaç gram MgO oluşur? (Mg: 24, O: 16 g/mol)',
      options:['40 g','64 g','80 g','96 g'],
      correct:2,
      hint:'2 mol Mg = 48 g ve 1 mol O₂ = 32 g tepkimeye girer. Kütlenin korunumundan toplam kaç g MgO oluşur?',
      why:'Denkleme göre 48 g Mg ile 32 g O₂ birleşerek 48 + 32 = 80 g MgO oluşturur. Mg tamamen biter, 16 g O₂ artar.'
    },
    {
      cat:'esit_kutle',
      label:'Eşit kütle',
      eq:water,
      badges:[['16 g H₂','16 g O₂'],['H: 1 · O: 16','Artan kaç g?']],
      q:'2H₂ + O₂ → 2H₂O tepkimesine göre 16’şar gram H₂ ve O₂ tam verimle tepkimeye giriyor. Hangi maddeden kaç gram artar? (H: 1, O: 16 g/mol)',
      options:['14 g H₂ artar','8 g H₂ artar','14 g O₂ artar','2 g O₂ artar'],
      correct:0,
      hint:'Denklemde 4 g H₂ ile 32 g O₂ birleşir. O hâlde 16 g O₂ için kaç g H₂ gerekir?',
      why:'32 g O₂ için 4 g H₂ gerekiyorsa 16 g O₂ için yalnız 2 g H₂ gerekir. O₂ biter; H₂’den 16 − 2 = 14 g artar.'
    },

    // --- ARTAN MADDE (2 kolay soru) ---
    {
      cat:'artan',
      label:'Artan madde',
      eq:water,
      badges:[['6 mol H₂','4 mol O₂'],['Tam verim','Artan madde?']],
      q:'2H₂ + O₂ → 2H₂O tepkimesinde 6 mol H₂ ile 4 mol O₂ tam verimle tepkimeye giriyor. Hangi maddeden kaç mol artar?',
      options:['1 mol H₂ artar','1 mol O₂ artar','2 mol O₂ artar','Madde artmaz'],
      correct:1,
      hint:'2 mol H₂ için 1 mol O₂ gerekiyorsa 6 mol H₂ için kaç mol O₂ gerekir?',
      why:'6 mol H₂’nin tamamı için 3 mol O₂ yeterlidir. H₂ tükenir; O₂’den 4 − 3 = 1 mol artar.'
    },
    {
      cat:'artan',
      label:'Artan madde',
      eq:ammonia,
      badges:[['2 mol N₂','3 mol H₂'],['Tam verim','Ürün ve artan?']],
      q:'N₂ + 3H₂ → 2NH₃ tepkimesinde 2 mol N₂ ile 3 mol H₂ tam verimle tepkimeye giriyor. Oluşan NH₃ ve artan madde miktarı hangisidir?',
      options:[
        '2 mol NH₃ oluşur, 1 mol N₂ artar',
        '4 mol NH₃ oluşur, 1 mol N₂ artar',
        '2 mol NH₃ oluşur, 1 mol H₂ artar',
        '3 mol NH₃ oluşur, madde artmaz'
      ],
      correct:0,
      hint:'3 mol H₂’nin tamamı kaç mol N₂ ile tepkimeye girip kaç mol NH₃ oluşturur?',
      why:'Denkleme göre 3 mol H₂ (sınırlayıcı), 1 mol N₂ ile tepkimeye girerek 2 mol NH₃ oluşturur. N₂’den 2 − 1 = 1 mol artar.'
    },

    // --- VERİM PROBLEMLERİ (2 kolay soru) ---
    {
      cat:'verim',
      label:'Verim',
      eq:carbonate,
      badges:[['Teorik: 2 mol CO₂','Gerçek: 1 mol CO₂'],['% Verim = ?','']],
      q:'CaCO₃ → CaO + CO₂ tepkimesinde 2 mol CaCO₃’ten %100 verimde 2 mol CO₂ oluşması beklenirken gerçekte 1 mol CO₂ elde ediliyor. Tepkimenin yüzde verimi kaçtır?',
      options:['%25','%50','%75','%80'],
      correct:1,
      hint:'Yüzde verim = (Gerçek ürün / Teorik ürün) × 100 formülünü uygula.',
      why:'Teorik ürün 2 mol, gerçek ürün 1 mol olduğundan yüzde verim = (1 / 2) × 100 = %50’dir.'
    },
    {
      cat:'verim',
      label:'Verim',
      eq:magnesium,
      badges:[['Teorik: 40 g MgO','Verim: %75'],['Gerçek MgO = ?','']],
      q:'2Mg + O₂ → 2MgO tepkimesinde 24 g Mg yeterli O₂ ile tepkimeye girdiğinde %100 verimde 40 g MgO oluşması beklenmektedir. Tepkime %75 verimle gerçekleşirse kaç gram MgO elde edilir?',
      options:['20 g','25 g','30 g','35 g'],
      correct:2,
      hint:'40 gramın %75’ini (dörtte üçünü) hesapla: 40 × 75 / 100.',
      why:'Teorik ürün 40 g’dır. %75 verimde elde edilen gerçek ürün = 40 × 75 / 100 = 30 g MgO’dur.'
    }
  ];

  const filteredQuiz=()=>quiz.map((q,i)=>({q,i})).filter(x=>quizFilter==='all'||x.q.cat===quizFilter).map(x=>x.i);

  function menu(){
    topic=-1;quizMode=false;
    root.innerHTML=`<section class="screen">
      <h1 class="screen-title">🧮 Kimyasal Hesaplamalar</h1>
      <p class="sub">10. sınıf (Maarif Modeli) · Konu anlatımı, 12 çözümlü örnek ve 8 dört şıklı soru kartı</p>
      <div class="mode-pick sy-menu-compact">
        ${data.map((t,i)=>`<button type="button" class="mode-card" data-cc-topic="${i}"><div class="mi">${t.icon}</div><h4>${t.title}</h4><p>Konuyu anlat, örnekleri adım adım aç.</p></button>`).join('')}
        <button type="button" class="mode-card" id="cc-quiz-menu"><div class="mi">🎯</div><h4>Soru Kartları (4 Şıklı)</h4><p>Eşit mol, eşit kütle, artan madde ve verim · 2’şer kolay soru (${quizSolved.size}/${quiz.length})</p></button>
      </div>
    </section>`;
    root.querySelectorAll('[data-cc-topic]').forEach(b=>b.onclick=()=>{topic=+b.dataset.ccTopic;example=0;step=0;quizMode=false;render();});
    root.querySelector('#cc-quiz-menu').onclick=()=>{quizFilter='all';quizMode=true;renderQuizMenu();};
  }

  function renderQuizMenu(){
    const list=filteredQuiz();
    root.innerHTML=`<section class="screen lesson-handout periodic-foy">
      <nav class="topic-back"><button type="button" class="btn btn-sm btn-ghost" id="cc-q-back">← Kimyasal Hesaplamalar menüsüne dön</button></nav>
      <h1 class="screen-title" style="font-size:clamp(21px,2.5vw,27px)!important">🎯 Kimyasal Hesaplamalar · Soru Kartları</h1>
      <p class="sub">${quiz.length} kolay 4 şıklı soru · Eşit mol (2), Eşit kütle (2), Artan madde (2), Verim (2) · Tamamlanan: <b>${quizSolved.size} / ${quiz.length}</b></p>
      <nav class="topic-back" aria-label="Soru kategorisi">
        ${[['all','Tümü (8)'],['esit_mol','⚖️ Eşit mol (2)'],['esit_kutle','🧱 Eşit kütle (2)'],['artan','📦 Artan madde (2)'],['verim','🎯 Verim (2)']].map(([k,lbl])=>`<button type="button" class="btn btn-sm ${quizFilter===k?'btn-primary':'btn-ghost'}" data-cc-filter="${k}">${lbl}</button>`).join('')}
      </nav>
      <div class="pp-question-grid">
        ${list.map(idx=>{
          const q=quiz[idx],done=quizSolved.has(idx);
          return `<button type="button" class="pp-question-tile ${done?'pp-solved':''}" data-cc-open="${idx}"><b>${idx+1}</b><span>${q.label}</span><small>${done?'✓ Tamamlandı':'4 şıklı soru'}</small></button>`;
        }).join('')}
      </div>
    </section>`;
    root.querySelector('#cc-q-back').onclick=menu;
    root.querySelectorAll('[data-cc-filter]').forEach(b=>b.onclick=()=>{if(typeof FX!=='undefined'&&FX.sfx)FX.sfx.click();quizFilter=b.dataset.ccFilter;renderQuizMenu();});
    root.querySelectorAll('[data-cc-open]').forEach(b=>b.onclick=()=>{if(typeof FX!=='undefined'&&FX.sfx)FX.sfx.click();quizIndex=+b.dataset.ccOpen;quizChoice=-1;quizWrong=false;quizHint=false;renderQuizQuestion();});
  }

  function renderQuizQuestion(){
    const list=filteredQuiz(),pos=Math.max(0,list.indexOf(quizIndex)),q=quiz[quizIndex],ok=quizChoice===q.correct;
    root.innerHTML=`<section class="screen lesson-handout periodic-foy" data-handout-key="cc:quiz:${quizIndex}">
      <nav class="topic-back">
        <button type="button" class="btn btn-sm btn-ghost" id="cc-q-list">← Soru kartlarına dön</button>
        <span class="tag">${q.label}</span>
      </nav>
      <h1 class="screen-title" style="font-size:clamp(20px,2.3vw,24px)!important">${q.label} · Soru ${quizIndex+1} / ${quiz.length}</h1>
      <p class="cc-equation" style="margin:6px 0">${q.eq}</p>
      <div class="pp-atom-labels">${q.badges.map(([a,b])=>`<span><b>${a}</b>${b?`<small>${b}</small>`:''}</span>`).join('')}</div>
      <h2 style="font-size:clamp(15.5px,1.9vw,18.5px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
      <div class="pp-choice-grid">
        ${q.options.map((opt,i)=>ok&&i!==q.correct?'':`<button type="button" class="pp-choice ${ok?'pp-correct':''}" data-cc-choice="${i}" ${ok?'disabled':''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`).join('')}
      </div>
      <div role="status" aria-live="polite">
        ${ok?`<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>`:quizWrong?'<p class="pp-retry">Yanlış cevap. İpucuna bakıp tekrar deneyebilirsin.</p>':''}
      </div>
      ${!ok?`<div style="margin:10px 0"><button type="button" class="btn btn-sm btn-ghost" id="cc-q-hint">💡 İpucu</button>${quizHint?`<p style="margin:8px 0 0;font-size:14.5px;color:#002395">${q.hint}</p>`:''}</div>`:''}
      <nav class="topic-back" style="margin-top:14px">
        <button type="button" class="btn btn-ghost" id="cc-q-prev" ${pos===0?'disabled':''}>← Önceki soru</button>
        <button type="button" class="btn btn-primary" id="cc-q-next">${pos>=list.length-1?'Soru kartlarına dön':'Sonraki soru →'}</button>
      </nav>
    </section>`;
    root.querySelector('#cc-q-list').onclick=renderQuizMenu;
    root.querySelectorAll('[data-cc-choice]').forEach(b=>b.onclick=()=>{
      quizChoice=+b.dataset.ccChoice;quizWrong=quizChoice!==q.correct;
      if(quizWrong){if(typeof FX!=='undefined'&&FX.sfx)FX.sfx.wrong();}
      else{
        if(typeof FX!=='undefined'&&FX.sfx)FX.sfx.correct();
        if(!quizSolved.has(quizIndex)){
          quizSolved.add(quizIndex);
          if(typeof Game!=='undefined'&&Game.finishActivity&&(quizSolved.size===quiz.length||quizSolved.size%4===0)){
            Game.finishActivity({activityId:'chemicalcalculations',mode:'cards',correct:quizSolved.size,total:quiz.length,xp:quizSolved.size===quiz.length?60:25,badge:quizSolved.size===quiz.length?'molMaster':null});
          }
        }
      }
      renderQuizQuestion();
    });
    const hb=root.querySelector('#cc-q-hint');if(hb)hb.onclick=()=>{quizHint=true;renderQuizQuestion();};
    root.querySelector('#cc-q-prev').onclick=()=>{if(pos>0){quizIndex=list[pos-1];quizChoice=-1;quizWrong=false;quizHint=false;renderQuizQuestion();}};
    root.querySelector('#cc-q-next').onclick=()=>{if(pos>=list.length-1){renderQuizMenu();return;}quizIndex=list[pos+1];quizChoice=-1;quizWrong=false;quizHint=false;renderQuizQuestion();};
  }

  function render(){
    const t=data[topic],e=t.examples[example];
    root.innerHTML=`<section class="screen lesson-handout periodic-foy" data-handout-key="cc:${topic}:${example}">
      <nav class="topic-back pf-no-print">
        <button type="button" class="btn btn-sm btn-ghost" id="cc-back">← Kimyasal Hesaplamalar menüsüne dön</button>
        ${t.cat?`<button type="button" class="btn btn-sm btn-primary" id="cc-topic-quiz">🎯 ${t.title} 4 şıklı sorular (2)</button>`:''}
        <button type="button" class="btn btn-sm btn-ghost" id="cc-print">Yazdır / PDF kaydet</button>
      </nav>
      <h1 class="screen-title">${t.title}</h1>
      <p>10. SINIF KİMYA · KİMYASAL HESAPLAMALAR</p>
      <div class="pf-four">${t.intro.map(([h,p])=>`<article><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
      <div class="pf-notes"><p>${t.note}</p></div>
      <h3>Hesaplamada kullanacağımız mol kütleleri</h3>
      <p>H₂: 2 · O₂: 32 · H₂O: 18 · N₂: 28 · NH₃: 17 · Mg: 24 · MgO: 40 · CaCO₃: 100 · CaO: 56 · CO₂: 44 g/mol</p>
      <article class="cc-example">
        <h2>Örnek ${example+1} / ${t.examples.length}</h2>
        <p class="cc-equation">${e.eq}</p>
        <p class="cc-question">${e.q}</p>
        <div class="cc-workspace" aria-label="Çözüm için boş alan"></div>
        <div aria-live="polite">${e.steps.slice(0,step).map((s,i)=>`<p class="cc-step"><b>${i+1}. adım:</b> ${s}</p>`).join('')}</div>
        ${step===e.steps.length&&e.rows?`<p class="cc-equation">${e.eq}</p><table class="pf-data cc-amounts"><thead><tr><th scope="col">Miktar</th>${e.rows.map(r=>`<th scope="col">${r[0]}</th>`).join('')}</tr></thead><tbody>${['Başlangıç','Harcanan / Oluşan','Kalan'].map((label,i)=>`<tr><th scope="row">${label}</th>${e.rows.map(r=>`<td>${r[i+1]}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''}
        <div class="topic-back pf-no-print">
          <button type="button" class="btn btn-primary" id="cc-step" ${step===e.steps.length?'disabled':''}>${step?'Sonraki çözüm adımı':'Çözümü adım adım aç'}</button>
          <button type="button" class="btn btn-ghost" id="cc-hide" ${step?'':'disabled'}>Çözümü kapat</button>
        </div>
      </article>
      <nav class="topic-back pf-no-print">
        <button type="button" class="btn btn-ghost" id="cc-prev" ${example===0?'disabled':''}>← Önceki örnek</button>
        <button type="button" class="btn btn-primary" id="cc-next" ${example===t.examples.length-1?'disabled':''}>Sonraki örnek →</button>
        ${topic<data.length-1?'<button type="button" class="btn btn-ghost" id="cc-next-topic">Sonraki konu →</button>':''}
      </nav>
    </section>`;
    root.querySelector('#cc-back').onclick=menu;
    root.querySelector('#cc-print').onclick=()=>window.print();
    const tq=root.querySelector('#cc-topic-quiz');
    if(tq)tq.onclick=()=>{quizFilter=t.cat;quizMode=true;const list=filteredQuiz();quizIndex=list[0]||0;quizChoice=-1;quizWrong=false;quizHint=false;renderQuizQuestion();};
    root.querySelector('#cc-step').onclick=()=>{step++;render();};
    root.querySelector('#cc-hide').onclick=()=>{step=0;render();};
    root.querySelector('#cc-prev').onclick=()=>{example--;step=0;render();};
    root.querySelector('#cc-next').onclick=()=>{example++;step=0;render();};
    const next=root.querySelector('#cc-next-topic');if(next)next.onclick=()=>{topic++;example=0;step=0;render();};
  }
  return {mount(app){root=app;menu();},unmount(){root=null;}};
})();
