/* js/redox.js */
'use strict';
/* 10. sınıf: gözlem → elektron aktarımı → tahterevalli benzetmesi → sembolik gösterim. */
const RedoxSim=(()=>{
  const examples=[
    {metal:'Zn',name:'Çinko',ion:'Zn²⁺',eq:'Zn(k) + Cu²⁺(suda) → Zn²⁺(suda) + Cu(k)',observation:'Çinko yüzeyinde kırmızımsı bakır birikir. Çinko çözünürken çözeltideki Cu²⁺ miktarı azalır; mavi renk zamanla açılır.'},
    {metal:'Mg',name:'Magnezyum',ion:'Mg²⁺',eq:'Mg(k) + Cu²⁺(suda) → Mg²⁺(suda) + Cu(k)',observation:'Magnezyum yüzeyinde bakır birikir. Magnezyum çözünürken Cu²⁺ iyonları tüketilir; çözeltinin mavi rengi zamanla açılır.'},
    {metal:'Fe',name:'Demir',ion:'Fe²⁺',eq:'Fe(k) + Cu²⁺(suda) → Fe²⁺(suda) + Cu(k)',observation:'Demir yüzeyinde kırmızımsı bakır birikir. Cu²⁺ miktarı azalırken Fe²⁺ oluşur; başlangıçtaki mavi renk değişir, yeterli Fe²⁺ oluştuğunda yeşilimsi bir ton görülebilir.'}
  ];
  let app=null,index=0,step=0,clock=null,answers={},showInfo=false;
  function stop(){if(clock!==null){clearInterval(clock);clock=null;}}
  function unmount(){stop();app=null;}
  function mount(root){unmount();app=root;index=0;step=0;answers={};showInfo=false;render();}

  function seesawSVG(x){
    const tilted=step>=1,done=step===2;
    const angle=done?14:tilted?9:0;
    return `<svg class="rx-seesaw-svg" viewBox="0 0 660 215" role="img" aria-label="Tahterevalli benzetmesi: ${x.metal} 2 elektron vererek yükseltgenir (yukarı çıkar), Cu²⁺ 2 elektron alarak indirgenir (aşağı iner).">
      <defs>
        <marker id="rx-arr-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#ea580c"/></marker>
        <marker id="rx-arr-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#7c3aed"/></marker>
        <marker id="rx-arr-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#6d28d9"/></marker>
      </defs>
      <!-- Zemin ve dayanak üçgeni -->
      <line x1="70" y1="192" x2="590" y2="192" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
      <polygon points="330,126 296,192 364,192" fill="#64748b" stroke="#334155" stroke-width="2.5"/>
      <circle cx="330" cy="126" r="8" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>

      <!-- Sol/sağ durum okları -->
      ${tilted?`<g>
        <path d="M92 135 V72" fill="none" stroke="#ea580c" stroke-width="3.5" marker-end="url(#rx-arr-up)"/>
        <text x="92" y="56" text-anchor="middle" fill="#c2410c" font-size="13" font-weight="900">YÜKSELTGENME ↑</text>
        <text x="92" y="72" text-anchor="middle" fill="#9a3412" font-size="11.5" font-weight="700">(0 → +2 · 2e⁻ verdi)</text>
        <path d="M568 82 V146" fill="none" stroke="#7c3aed" stroke-width="3.5" marker-end="url(#rx-arr-dn)"/>
        <text x="568" y="56" text-anchor="middle" fill="#6d28d9" font-size="13" font-weight="900">İNDİRGENME ↓</text>
        <text x="568" y="72" text-anchor="middle" fill="#581c87" font-size="11.5" font-weight="700">(+2 → 0 · 2e⁻ aldı)</text>
      </g>`:`<text x="330" y="34" text-anchor="middle" fill="#475569" font-size="13" font-weight="800">Başlangıçta tahterevalli dengede — elektron aktarımı başlayınca biri yükselir, diğeri iner!</text>`}

      <!-- Elektron transfer yayı -->
      ${tilted?`<path d="M222 78 Q330 22 438 104" fill="none" stroke="#6d28d9" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#rx-arr-e)"/>
        <rect x="288" y="30" width="84" height="22" rx="11" fill="#6d28d9"/>
        <text x="330" y="45" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">2 e⁻ geçer</text>`:''}

      <!-- Tahterevalli kolu -->
      <g class="rx-beam" transform="rotate(${angle} 330 126)">
        <rect x="135" y="120" width="390" height="12" rx="6" fill="#002395"/>
        <!-- Sol kefe: Yükseltgenen metal -->
        <g transform="translate(185, 120)">
          <rect x="-46" y="-44" width="92" height="40" rx="10" fill="${done?'#ffedd5':'#e2e8f0'}" stroke="#ea580c" stroke-width="2.5"/>
          <text y="-22" text-anchor="middle" fill="#9a3412" font-size="17" font-weight="900">${done?x.ion:x.metal}</text>
          <text y="-8" text-anchor="middle" fill="#7c2d12" font-size="10.5" font-weight="700">${done?'Yükseltgendi (+2)':'Yük: 0'}</text>
        </g>
        <!-- Sağ kefe: İndirgenen Cu²⁺ -->
        <g transform="translate(475, 120)">
          <rect x="-46" y="-44" width="92" height="40" rx="10" fill="${done?'#ede9fe':'#dbeafe'}" stroke="#7c3aed" stroke-width="2.5"/>
          <text y="-22" text-anchor="middle" fill="#581c87" font-size="17" font-weight="900">${done?'Cu':'Cu²⁺'}</text>
          <text y="-8" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="700">${done?'İndirgendi (0)':'Yük: +2'}</text>
        </g>
      </g>
    </svg>`;
  }

  function scene(x){
    const done=step===2,active=step===1;
    const liquid=done?(x.metal==='Fe'?'#aad6bb':'#cbe8f5'):'#63b9ed';
    return `<svg class="rx-scene ${active?'rx-moving':''}" viewBox="0 0 860 365" role="img" aria-label="${x.name} metalinden bakır iyonuna iki elektron aktarımı. ${done?'Metal iyonu ve bakır metali oluştu.':active?'Elektron aktarımı gösteriliyor.':'Başlangıç durumu.'}">
      <path d="M70 50V320Q70 340 90 340H770Q790 340 790 320V50" fill="none" stroke="#516579" stroke-width="5"/>
      <path d="M75 102H785V318Q785 335 768 335H92Q75 335 75 318Z" fill="${liquid}" opacity=".65"/>
      <rect x="140" y="46" width="106" height="240" rx="12" fill="#8b9cad" stroke="#42556a" stroke-width="3"/>
      <text x="193" y="82" text-anchor="middle" fill="#10213c" font-size="20" font-weight="800">${x.metal}(k)</text>
      ${done?'<g fill="#b96738" stroke="#864326">'+[0,1,2,3,4].map(n=>`<circle cx="${228+n%2*11}" cy="${152+n*27}" r="11"/>`).join('')+'</g>':''}
      <circle cx="320" cy="192" r="45" fill="${done?'#dce6ef':'#adbcca'}" stroke="#364c63" stroke-width="3"/>
      <text x="320" y="201" text-anchor="middle" fill="#10213c" font-size="24" font-weight="900">${done?x.ion:x.metal}</text>
      <circle cx="625" cy="192" r="45" fill="${done?'#c47b48':'#87c8ff'}" stroke="#364c63" stroke-width="3"/>
      <text x="625" y="201" text-anchor="middle" fill="#10213c" font-size="24" font-weight="900">${done?'Cu':'Cu²⁺'}</text>
      <text x="320" y="266" text-anchor="middle" fill="#10213c" font-size="16">${done?'Çözeltiye geçen iyon':'Yüzeydeki metal atomu'}</text>
      <text x="625" y="266" text-anchor="middle" fill="#10213c" font-size="16">${done?'Yüzeyde biriken bakır':'Çözeltideki bakır iyonu'}</text>
      ${step>0?'<path d="M390 158H552l-15-9m15 9-15 9" fill="none" stroke="#9333ea" stroke-width="4"/><text x="472" y="138" text-anchor="middle" fill="#581c87" font-size="18" font-weight="800">2 e⁻ aktarılır</text>':''}
      ${!done?[0,1].map(n=>`<g class="rx-electron rx-e${n}"><circle cx="${355+n*12}" cy="${180+n*27}" r="12" fill="#6d28d9"/><text x="${355+n*12}" y="${184+n*27}" text-anchor="middle" fill="white" font-size="13">e⁻</text></g>`).join(''):''}
      <text x="430" y="32" text-anchor="middle" fill="#10213c" font-size="16">Bakır(II) sülfat çözeltisine metal daldırılıyor</text>
      <text x="430" y="314" text-anchor="middle" fill="#10213c" font-size="15">SO₄²⁻ seyirci iyondur; elektron alışverişine katılmaz.</text>
    </svg>`;
  }

  function render(){
    if(!app) return;const x=examples[index],done=step===2;
    const narrative=[`${x.name} metali bakır(II) sülfat çözeltisinde. Başlangıçta metal atomu yüksüz (0), bakır iyonu +2 yüklüdür.`,`${x.metal} atomu 2 elektron verir; Cu²⁺ iyonu bu 2 elektronu alır. Yükseltgenme ve indirgenme aynı anda gerçekleşir.`,`${x.metal} → ${x.ion} (yükseltgendi, 0 → +2). Cu²⁺ → Cu (indirgendi, +2 → 0). Verilen ve alınan elektron sayıları eşittir.`][step];
    app.innerHTML=`<section class="screen redox lesson-handout" data-handout-key="${index}">
      <div class="rx-head-row">
        <div>
          <span class="tag">10. sınıf · Etkileşim · Redoks</span>
          <h1 class="screen-title">⚡ Elektronun Yolculuğu</h1>
          <p class="sub">Elektron veren yükseltgenir, elektron alan indirgenir. Tepkimeyi gözle, tahterevalli ve taneciklerle açıkla.</p>
        </div>
        <div class="rx-head-actions">
          <button type="button" class="btn btn-sm ${showInfo?'btn-primary':'btn-gold'}" id="rx-info-toggle" aria-expanded="${showInfo}">${showInfo?'📘 Ön Bilgiyi Gizle':'📘 Ön Bilgi'}</button>
        </div>
      </div>

      ${showInfo?`<div class="panel rx-preinfo">
        <h3>📘 Ön Bilgi · Yükseltgenme ve İndirgenme</h3>
        <ul>
          <li><b>Yükseltgenme:</b> Bir taneciğin <b>elektron vermesidir</b>; yükseltgenme basamağı (yükü) <b>artar</b> (ör. 0 → +2).</li>
          <li><b>İndirgenme:</b> Bir taneciğin <b>elektron almasıdır</b>; yükseltgenme basamağı (yükü) <b>azalır</b> (ör. +2 → 0).</li>
          <li><b>İndirgen madde:</b> Elektron verip kendisi yükseltgenirken karşısındaki maddeyi indirger.</li>
          <li><b>Yükseltgen madde:</b> Elektron alıp kendisi indirgenirken karşısındaki maddeyi yükseltger.</li>
          <li><b>Birlikte gerçekleşir:</b> Bir redoks tepkimesinde verilen elektron sayısı, alınan elektron sayısına daima eşittir. Her redoks tepkimesinde oksijen bulunması şart değildir.</li>
        </ul>
        <p class="help">Kapsam: KİM.10.1.3 · Gözlenebilir değişim, tanecik modeli ve sembolik denklem.</p>
      </div>`:''}

      <!-- Alt kısımdaki bilgiler üst tarafa, Elektronun Yolculuğu başlığının altına yerleştirildi -->
      <div class="rx-top-bar">
        <div class="panel rx-select-box"><label for="rx-example"><b>Tepkime seç:</b></label><select class="inp" id="rx-example">${examples.map((e,i)=>`<option value="${i}" ${i===index?'selected':''}>${e.name} (${e.metal}) + bakır(II) iyonu (Cu²⁺)</option>`).join('')}</select></div>
        <div class="panel rx-net-box"><span class="rx-net-lbl">Net iyon denklemi:</span> <b class="rx-equation">${x.eq}</b> <small>(Toplam yük: solda +2, sağda +2)</small></div>
      </div>

      <div class="rx-pair">
        <div class="panel rx-oxidation"><h3>↑ Elektron veren → Yükseltgenir</h3><div class="rx-equation">${x.metal} → ${x.ion} + 2e⁻</div><p>Yükseltgenme basamağı: <b>0 → +2</b> · <b>${x.metal}, indirgen maddedir</b> (Cu²⁺’yi indirger).</p></div>
        <div class="panel rx-reduction"><h3>↓ Elektron alan → İndirgenir</h3><div class="rx-equation">Cu²⁺ + 2e⁻ → Cu</div><p>Yükseltgenme basamağı: <b>+2 → 0</b> · <b>Cu²⁺, yükseltgen maddedir</b> (${x.metal}’yi yükseltger).</p></div>
      </div>

      <!-- Tahterevalli Analojisi -->
      <div class="panel rx-seesaw-panel">
        <div class="rx-seesaw-head">
          <h3>⚖️ Tahterevalli ile Anla: Biri Yükselirken Diğeri İner</h3>
          <button type="button" class="btn btn-sm ${step===0?'btn-primary':'btn-ghost'}" id="rx-seesaw-toggle">${step===0?'⚖️ Elektron aktar (tahterevalliyi eğ)':'↺ Tahterevalliyi dengele'}</button>
        </div>
        ${seesawSVG(x)}
        <p class="rx-note" style="margin:4px 0 0">Tahterevallide bir uç yukarı çıkarken diğer uç zorunlu olarak aşağı iner. Redoksta da <b>elektron veren yükseltgenir (↑)</b>, <b>elektron alan indirgenir (↓)</b> — ikisi birbirinden ayrı gerçekleşmez.</p>
      </div>

      <!-- Elektron Aktarımı Deney Sahnesi -->
      <ol class="rx-steps">${['Başlangıcı gözle','Elektron aktarımını izle','Sonucu açıkla'].map((t,i)=>`<li class="${i===step?'rx-current':''}" ${i===step?'aria-current="step"':''}>${i+1}. ${t}</li>`).join('')}</ol>
      <div class="rx-controls"><button class="btn btn-sm btn-ghost" id="rx-back" ${step===0?'disabled':''}>◀ Önceki</button><button class="btn btn-sm btn-good" id="rx-play" ${done?'disabled':''}>${clock!==null?'⏸ Duraklat':'▶ Oynat'}</button><button class="btn btn-sm btn-primary" id="rx-next" ${done?'disabled':''}>Sonraki adım ▶</button><button class="btn btn-sm btn-ghost" id="rx-reset">↺ Baştan</button></div>
      <div class="panel rx-narrative" role="status">${narrative}</div>
      <div class="rx-lab">${scene(x)}</div>
      <p class="rx-note">Tanecikler ve elektron yolu şematiktir. Cu metal yüzeyinde birikir; elektronlar çözeltide serbest dolaşan tanecikler değildir.</p>

      ${done?`<div class="panel"><h3>🔍 Makroskobik gözlem</h3><p>${x.observation}</p></div><div class="panel"><h3>🎯 Kontrol et</h3>${checkHTML(x)}</div>`:''}
    </section>`;

    $('#rx-info-toggle',app).onclick=()=>{showInfo=!showInfo;if(typeof FX!=='undefined'&&FX.sfx)FX.sfx.click();render();};
    $('#rx-seesaw-toggle',app).onclick=()=>{stop();step=step===0?2:0;if(typeof FX!=='undefined'&&FX.sfx)FX.sfx.pop();render();};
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
    $$('[data-rx-check]',app).forEach(b=>b.onclick=()=>{
      const k=+b.dataset.rxCheck;if(answers[k]!==undefined)return;
      answers[k]=+b.dataset.choice;
      const right=[0,1,1][k]===answers[k];
      if(typeof FX!=='undefined'&&FX.sfx)(right?FX.sfx.correct:FX.sfx.wrong)();
      render();
    });
  }
  function checkHTML(x){
    const checks=[{q:'Hangi tür yükseltgenir?',opts:[x.metal,'Cu²⁺'],a:0,why:`${x.metal}, 2 elektron vererek yükseltgenir.`},{q:'Bu tepkimenin yükseltgen maddesi hangisidir?',opts:[x.metal,'Cu²⁺'],a:1,why:'Cu²⁺ elektron alır, kendisi indirgenirken karşısındaki metali yükseltger.'},{q:'Bir metal atomunun verdiği elektron sayısı kaçtır?',opts:['1 elektron','2 elektron'],a:1,why:'Metal 0 yükseltgenme basamağından +2 basamağına geçer; 2 elektron verir.'}];
    return checks.map((c,k)=>`<div class="rx-check"><p><b>${k+1}. ${c.q}</b></p><div class="btn-row">${c.opts.map((o,i)=>`<button class="btn btn-sm ${answers[k]===i?(i===c.a?'btn-good':'btn-danger'):'btn-ghost'}" data-rx-check="${k}" data-choice="${i}" ${answers[k]!==undefined?'disabled':''}>${o}</button>`).join('')}</div>${answers[k]!==undefined?`<p role="status">${answers[k]===c.a?'✓ Doğru.':'Tekrar düşün: '+c.opts[c.a]+'.'} ${c.why}</p>`:''}</div>`).join('');
  }
  return {mount,unmount};
})();
