/* js/redox.js */
'use strict';
/* 10. sınıf: gözlem → elektron aktarımı → sembolik gösterim. */
const RedoxSim=(()=>{
  const examples=[
    {metal:'Zn',name:'Çinko',ion:'Zn²⁺',eq:'Zn(k) + Cu²⁺(suda) → Zn²⁺(suda) + Cu(k)',observation:'Çinko yüzeyinde kırmızımsı bakır birikir. Çinko çözünürken çözeltideki Cu²⁺ miktarı azalır; mavi renk zamanla açılır.'},
    {metal:'Mg',name:'Magnezyum',ion:'Mg²⁺',eq:'Mg(k) + Cu²⁺(suda) → Mg²⁺(suda) + Cu(k)',observation:'Magnezyum yüzeyinde bakır birikir. Magnezyum çözünürken Cu²⁺ iyonları tüketilir; çözeltinin mavi rengi zamanla açılır.'},
    {metal:'Fe',name:'Demir',ion:'Fe²⁺',eq:'Fe(k) + Cu²⁺(suda) → Fe²⁺(suda) + Cu(k)',observation:'Demir yüzeyinde kırmızımsı bakır birikir. Cu²⁺ miktarı azalırken Fe²⁺ oluşur; başlangıçtaki mavi renk değişir, yeterli Fe²⁺ oluştuğunda yeşilimsi bir ton görülebilir.'}
  ];
  let app=null,index=0,step=0,clock=null,answers={};
  function stop(){if(clock!==null){clearInterval(clock);clock=null;}}
  function unmount(){stop();app=null;}
  function mount(root){unmount();app=root;index=0;step=0;answers={};render();}
  function scene(x){
    const done=step===2,active=step===1;
    const liquid=done?(x.metal==='Fe'?'#aad6bb':'#cbe8f5'):'#63b9ed';
    return `<svg class="rx-scene ${active?'rx-moving':''}" viewBox="0 0 860 380" role="img" aria-label="${x.name} metalinden bakır iyonuna iki elektron aktarımı. ${done?'Metal iyonu ve bakır metali oluştu.':active?'Elektron aktarımı gösteriliyor.':'Başlangıç durumu.'}">
      <path d="M70 55V330Q70 350 90 350H770Q790 350 790 330V55" fill="none" stroke="#516579" stroke-width="5"/>
      <path d="M75 110H785V328Q785 345 768 345H92Q75 345 75 328Z" fill="${liquid}" opacity=".65"/>
      <rect x="140" y="50" width="110" height="250" rx="12" fill="#8b9cad" stroke="#42556a" stroke-width="3"/>
      <text x="195" y="88" text-anchor="middle" fill="#10213c" font-size="22" font-weight="800">${x.metal}(k)</text>
      ${done?'<g fill="#b96738" stroke="#864326">'+[0,1,2,3,4].map(n=>`<circle cx="${230+n%2*11}" cy="${160+n*29}" r="12"/>`).join('')+'</g>':''}
      <circle cx="320" cy="200" r="49" fill="${done?'#dce6ef':'#adbcca'}" stroke="#364c63" stroke-width="3"/>
      <text x="320" y="210" text-anchor="middle" fill="#10213c" font-size="27" font-weight="900">${done?x.ion:x.metal}</text>
      <circle cx="625" cy="200" r="49" fill="${done?'#c47b48':'#87c8ff'}" stroke="#364c63" stroke-width="3"/>
      <text x="625" y="210" text-anchor="middle" fill="#10213c" font-size="27" font-weight="900">${done?'Cu':'Cu²⁺'}</text>
      <text x="320" y="280" text-anchor="middle" fill="#10213c" font-size="19">${done?'Çözeltiye geçen iyon':'Yüzeydeki metal atomu'}</text>
      <text x="625" y="280" text-anchor="middle" fill="#10213c" font-size="19">${done?'Yüzeyde biriken bakır':'Çözeltideki bakır iyonu'}</text>
      ${step>0?'<path d="M390 165H552l-15-9m15 9-15 9" fill="none" stroke="#9333ea" stroke-width="4"/><text x="472" y="143" text-anchor="middle" fill="#581c87" font-size="20" font-weight="800">2 e⁻ aktarılır</text>':''}
      ${!done?[0,1].map(n=>`<g class="rx-electron rx-e${n}"><circle cx="${355+n*12}" cy="${187+n*29}" r="13" fill="#6d28d9"/><text x="${355+n*12}" y="${192+n*29}" text-anchor="middle" fill="white" font-size="15">e⁻</text></g>`).join(''):''}
      <text x="430" y="35" text-anchor="middle" fill="#10213c" font-size="18">Bakır(II) sülfat çözeltisine metal daldırılıyor</text>
      <text x="430" y="325" text-anchor="middle" fill="#10213c" font-size="17">SO₄²⁻ seyirci iyondur; elektron alışverişine katılmaz.</text>
    </svg>`;
  }
  function render(){
    if(!app) return;const x=examples[index],done=step===2;
    const narrative=[`${x.name} metali bakır(II) sülfat çözeltisinde. Tepkime başlamadan önce metal atomu yüksüz, bakır iyonu +2 yüklüdür.`,`${x.metal} atomu 2 elektron verir; Cu²⁺ iyonu bu 2 elektronu alır. İki olay birlikte gerçekleşir.`,`${x.metal}, ${x.ion} iyonuna dönüşerek yükseltgenir. Cu²⁺, Cu metaline dönüşerek indirgenir. Verilen ve alınan elektron sayıları eşittir.`][step];
    app.innerHTML=`<section class="screen redox lesson-handout" data-handout-key="${index}">
      <span class="tag">10. sınıf · Etkileşim · Redoks</span>
      <h1 class="screen-title">⚡ Elektronun Yolculuğu</h1>
      <p class="sub">Elektron veren yükseltgenir, elektron alan indirgenir. Tepkimeyi gözle, taneciklerle açıkla.</p>
      <div class="panel"><label for="rx-example"><b>Tepkime seç</b></label><select class="inp" id="rx-example">${examples.map((e,i)=>`<option value="${i}" ${i===index?'selected':''}>${e.name} + bakır(II) iyonu</option>`).join('')}</select></div>
      <ol class="rx-steps">${['Başlangıcı gözle','Elektron aktarımını izle','Sonucu açıkla'].map((t,i)=>`<li class="${i===step?'rx-current':''}" ${i===step?'aria-current="step"':''}>${i+1}. ${t}</li>`).join('')}</ol>
      <div class="rx-lab">${scene(x)}</div>
      <p class="rx-note">Tanecikler ve elektron yolu şematiktir; büyüklük, konum ve hızlar ölçekli değildir. Cu, çözeltide serbest kalmaz; metal yüzeyinde birikir. Elektronlar çözeltide serbest dolaşan tanecikler olarak düşünülmemelidir.</p>
      <div class="rx-controls"><button class="btn btn-ghost" id="rx-back" ${step===0?'disabled':''}>◀ Önceki</button><button class="btn btn-good" id="rx-play" ${done?'disabled':''}>${clock!==null?'⏸ Duraklat':'▶ Oynat'}</button><button class="btn btn-primary" id="rx-next" ${done?'disabled':''}>Sonraki adım ▶</button><button class="btn btn-ghost" id="rx-reset">↺ Baştan</button></div>
      <div class="panel rx-narrative" role="status">${narrative}</div>
      <div class="rx-pair"><div class="panel rx-oxidation"><h3>Elektron veren → Yükseltgenir</h3><div class="rx-equation">${x.metal} → ${x.ion} + 2e⁻</div><p>Yükseltgenme basamağı: <b>0 → +2</b></p><p><b>${x.metal}, indirgen maddedir.</b> Elektron vererek Cu²⁺ iyonunu indirger.</p></div><div class="panel rx-reduction"><h3>Elektron alan → İndirgenir</h3><div class="rx-equation">Cu²⁺ + 2e⁻ → Cu</div><p>Yükseltgenme basamağı: <b>+2 → 0</b></p><p><b>Cu²⁺, yükseltgen maddedir.</b> Elektron alarak ${x.metal} metalini yükseltger.</p></div></div>
      <div class="panel"><h3>Net iyon denklemi</h3><div class="rx-equation">${x.eq}</div><p>Elektronlar toplam denklemde sadeleşir. Toplam yük: solda +2, sağda +2. Atom türleri ve sayıları korunur.</p></div>
      ${done?`<div class="panel"><h3>🔍 Makroskobik gözlem</h3><p>${x.observation}</p><p class="help">Renk değişimi ve metal birikmesi kimyasal değişimin kanıtlarıdır. Renklerin şiddeti derişime ve tepkimenin ilerlemesine bağlıdır.</p></div><div class="panel"><h3>🎯 Kontrol et</h3>${checkHTML(x)}</div>`:''}
      <details class="panel"><summary><b>Konu özeti ve öğretmene not</b></summary><p>Yükseltgenme elektron verme, indirgenme elektron almadır. Yükseltgen madde kendisi indirgenir; indirgen madde kendisi yükseltgenir. Bu iki olay aynı redoks tepkimesinde birlikte gerçekleşir.</p><p>Önce öğrenciden tahmin isteyin: Metalin kütlesi ve çözeltinin rengi nasıl değişebilir? Ardından animasyonu durdurarak elektron, atom ve yük korunumu üzerine konuşun.</p><p>Bu örneklerde elektron aktarımı metal ile iyon arasında gösterilir. Her redoks tepkimesinin oksijen içermesi gerekmez. Kovalent maddelerde yükseltgenme basamağı, elektronların paylaşımını izlemek için kullanılan bir hesaplama modelidir.</p><p>Kapsam: KİM.10.1.3; gözlenebilir değişim, tanecik modeli ve sembolik denklem. <a href="https://tymm.meb.gov.tr/kimya-dersi/unite/138" target="_blank" rel="noopener">MEB öğretim programı</a></p></details>
    </section>`;
    $('#rx-example',app).onchange=e=>{stop();index=+e.target.value;step=0;answers={};render();};
    $('#rx-play',app).onclick=()=>{
      if(clock!==null){
        stop();$$('.rx-electron',app).forEach(e=>e.style.animationPlayState='paused');
      }else{
        $$('.rx-electron',app).forEach(e=>e.style.animationPlayState='running');
        clock=setInterval(()=>{if(!app)return stop();step=Math.min(2,step+1);if(step===2)stop();render();},2400);
      }
      $('#rx-play',app).textContent=clock!==null?'⏸ Duraklat':'▶ Oynat';
    };
    $('#rx-next',app).onclick=()=>{stop();step=Math.min(2,step+1);render();};
    $('#rx-back',app).onclick=()=>{stop();step=Math.max(0,step-1);render();};
    $('#rx-reset',app).onclick=()=>{stop();step=0;answers={};render();};
    $$('[data-rx-check]',app).forEach(b=>b.onclick=()=>{const k=+b.dataset.rxCheck;if(answers[k]!==undefined)return;answers[k]=+b.dataset.choice;render();});
  }
  function checkHTML(x){
    const checks=[{q:'Hangi tür yükseltgenir?',opts:[x.metal,'Cu²⁺'],a:0,why:`${x.metal}, 2 elektron vererek yükseltgenir.`},{q:'Bu tepkimenin yükseltgen maddesi hangisidir?',opts:[x.metal,'Cu²⁺'],a:1,why:'Cu²⁺ elektron alır, kendisi indirgenirken karşısındaki metali yükseltger.'},{q:'Bir metal atomunun verdiği elektron sayısı kaçtır?',opts:['1 elektron','2 elektron'],a:1,why:'Metal 0 yükseltgenme basamağından +2 basamağına geçer; 2 elektron verir.'}];
    return checks.map((c,k)=>`<div class="rx-check"><p><b>${k+1}. ${c.q}</b></p><div class="btn-row">${c.opts.map((o,i)=>`<button class="btn ${answers[k]===i?(i===c.a?'btn-good':'btn-danger'):'btn-ghost'}" data-rx-check="${k}" data-choice="${i}" ${answers[k]!==undefined?'disabled':''}>${o}</button>`).join('')}</div>${answers[k]!==undefined?`<p role="status">${answers[k]===c.a?'✓ Doğru.':'Tekrar düşün: '+c.opts[c.a]+'.'} ${c.why}</p>`:''}</div>`).join('');
  }
  return {mount,unmount};
})();

