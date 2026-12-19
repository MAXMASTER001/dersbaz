/* js/precipitation.js */
'use strict';
/* 10. sınıf Çökelme Deneyleri: PbI₂, AgCl ve BaSO₄ — gözlem, iyon modeli, süzme. */
const PrecipitationSim=(()=>{
  const EXPS=[
    {
      id:'pbi2',
      tab:'🟡 Kurşun(II) İyodür (PbI₂)',
      title:'Kurşun(II) iyodür çökelmesi',
      leftTitle:'Pb(NO₃)₂ çözeltisi',
      rightTitle:'KI çözeltisi',
      leftIons:[
        ['Pb²⁺','#cbd5e1'],['Pb²⁺','#cbd5e1'],
        ['NO₃⁻','#bfdbfe'],['NO₃⁻','#bfdbfe'],['NO₃⁻','#bfdbfe'],['NO₃⁻','#bfdbfe']
      ],
      rightIons:[
        ['I⁻','#ddd6fe'],['I⁻','#ddd6fe'],['I⁻','#ddd6fe'],['I⁻','#ddd6fe'],
        ['K⁺','#fde68a'],['K⁺','#fde68a'],['K⁺','#fde68a'],['K⁺','#fde68a']
      ],
      spectators:[
        ['K⁺','#fde68a'],['K⁺','#fde68a'],['K⁺','#fde68a'],['K⁺','#fde68a'],
        ['NO₃⁻','#bfdbfe'],['NO₃⁻','#bfdbfe'],['NO₃⁻','#bfdbfe'],['NO₃⁻','#bfdbfe']
      ],
      solidLabel:'PbI₂(k)',
      solidCount:2,
      solidFill:'#facc15',
      solidStroke:'#a16207',
      cloudColor:'#fef08a',
      colorName:'parlak sarı',
      eq:'Pb(NO₃)₂(suda) + 2KI(suda) → PbI₂(k) ↓ + 2KNO₃(suda)',
      netEq:'Pb²⁺(suda) + 2I⁻(suda) → PbI₂(k) ↓',
      spectatorText:'K⁺ ve NO₃⁻',
      explain:'Pb²⁺ ve I⁻ iyonları birleşerek suda az çözünen <b>parlak sarı kurşun(II) iyodür (PbI₂)</b> katısını oluşturur. Bu klasik çökelme tepkimesi “altın yağmuru” olarak da bilinir.',
      observations:[
        'İki çözelti de (Pb(NO₃)₂ ve KI) renksiz ve berraktır. Karıştırıldığında ne olacağını gözle.',
        'Karışım anında parlak sarı renge dönerek bulanıklaşır. Suda az çözünen sarı PbI₂ katısı oluşmuştur.',
        'Bekletildiğinde sarı PbI₂ çökeleği kabın dibine çöker; üstteki çözelti daha berrak hâle gelir.',
        'Sarı PbI₂ katısı filtre kâğıdında kalır. K⁺ ve NO₃⁻ seyirci iyonları suyla birlikte süzüntüye geçer.'
      ],
      q:'Pb(NO₃)₂ ile KI çözeltileri karıştırıldığında oluşan çökelek ve seyirci iyonlar hangileridir?',
      opts:['Sarı PbI₂ çöker; K⁺ ve NO₃⁻ seyirci iyondur.','Beyaz KNO₃ çöker; Pb²⁺ ve I⁻ seyirci iyondur.','Çökelme olmaz; karışım renksiz kalır.'],
      correct:0
    },
    {
      id:'agcl',
      tab:'⚪ Gümüş Klorür (AgCl)',
      title:'Gümüş klorür çökelmesi',
      leftTitle:'AgNO₃ çözeltisi',
      rightTitle:'NaCl çözeltisi',
      leftIons:[
        ['Ag⁺','#e2e8f0'],['Ag⁺','#e2e8f0'],
        ['NO₃⁻','#bfdbfe'],['NO₃⁻','#bfdbfe']
      ],
      rightIons:[
        ['Cl⁻','#a7f3d0'],['Cl⁻','#a7f3d0'],
        ['Na⁺','#fde68a'],['Na⁺','#fde68a']
      ],
      spectators:[
        ['Na⁺','#fde68a'],['Na⁺','#fde68a'],
        ['NO₃⁻','#bfdbfe'],['NO₃⁻','#bfdbfe']
      ],
      solidLabel:'AgCl(k)',
      solidCount:2,
      solidFill:'#fffdf2',
      solidStroke:'#64748b',
      cloudColor:'#e9eef2',
      colorName:'beyaz',
      eq:'AgNO₃(suda) + NaCl(suda) → AgCl(k) ↓ + NaNO₃(suda)',
      netEq:'Ag⁺(suda) + Cl⁻(suda) → AgCl(k) ↓',
      spectatorText:'Na⁺ ve NO₃⁻',
      explain:'Ag⁺ ve Cl⁻ iyonları birleşerek suda az çözünen <b>beyaz gümüş klorür (AgCl)</b> katısını oluşturur. Bu tepkime klorür (Cl⁻) iyonunun tanınmasında da kullanılır.',
      observations:[
        'İki çözelti de (AgNO₃ ve NaCl) renksiz ve berraktır. Karıştırıldığında ne olacağını gözle.',
        'Karışım süt gibi beyazlaşıp bulanıklaşır. Suda az çözünen beyaz AgCl katısı oluşmuştur.',
        'Bekletildiğinde beyaz AgCl çökeleği kabın dibine çöker; üstteki sıvı berraklaşır.',
        'Beyaz AgCl katısı filtre kâğıdında kalır. Çözünmüş Na⁺ ve NO₃⁻ seyirci iyonları süzüntüye geçer.'
      ],
      q:'AgNO₃ ile NaCl çözeltileri karıştırıldığında oluşan çökelek ve net iyon denklemi hangisidir?',
      opts:['NaNO₃ çöker · Na⁺ + NO₃⁻ → NaNO₃(k)','AgCl çöker · Ag⁺(suda) + Cl⁻(suda) → AgCl(k) ↓','Çökelek oluşmaz; karışım berrak kalır.'],
      correct:1
    },
    {
      id:'baso4',
      tab:'⚪ Baryum Sülfat (BaSO₄)',
      title:'Baryum sülfat çökelmesi',
      leftTitle:'BaCl₂ çözeltisi',
      rightTitle:'Na₂SO₄ çözeltisi',
      leftIons:[
        ['Ba²⁺','#c4b5fd'],['Ba²⁺','#c4b5fd'],
        ['Cl⁻','#a7f3d0'],['Cl⁻','#a7f3d0'],['Cl⁻','#a7f3d0'],['Cl⁻','#a7f3d0']
      ],
      rightIons:[
        ['SO₄²⁻','#fdba74'],['SO₄²⁻','#fdba74'],
        ['Na⁺','#fde68a'],['Na⁺','#fde68a'],['Na⁺','#fde68a'],['Na⁺','#fde68a']
      ],
      spectators:[
        ['Na⁺','#fde68a'],['Na⁺','#fde68a'],['Na⁺','#fde68a'],['Na⁺','#fde68a'],
        ['Cl⁻','#a7f3d0'],['Cl⁻','#a7f3d0'],['Cl⁻','#a7f3d0'],['Cl⁻','#a7f3d0']
      ],
      solidLabel:'BaSO₄(k)',
      solidCount:2,
      solidFill:'#ffffff',
      solidStroke:'#64748b',
      cloudColor:'#eceff4',
      colorName:'beyaz',
      eq:'BaCl₂(suda) + Na₂SO₄(suda) → BaSO₄(k) ↓ + 2NaCl(suda)',
      netEq:'Ba²⁺(suda) + SO₄²⁻(suda) → BaSO₄(k) ↓',
      spectatorText:'Na⁺ ve Cl⁻',
      explain:'Ba²⁺ ve SO₄²⁻ iyonları birleşerek suda çözünürlüğü çok düşük olan <b>beyaz baryum sülfat (BaSO₄)</b> katısını oluşturur. Bu tepkime sülfat (SO₄²⁻) iyonunun tanınmasında kullanılır.',
      observations:[
        'İki çözelti de (BaCl₂ ve Na₂SO₄) renksiz ve berraktır. Karıştırıldığında ne olacağını gözle.',
        'Karışım yoğun beyaz renkte bulanıklaşır. Suda az çözünen beyaz BaSO₄ katısı oluşmuştur.',
        'Bekletildiğinde beyaz BaSO₄ çökeleği dibe çöker; üstteki sıvı daha berrak görünür.',
        'Beyaz BaSO₄ katısı filtre kâğıdında kalır. Na⁺ ve Cl⁻ seyirci iyonları süzüntüye geçer.'
      ],
      q:'BaCl₂ ile Na₂SO₄ çözeltileri karıştırıldığında oluşan çökelek ve seyirci iyonlar hangileridir?',
      opts:['Beyaz NaCl çöker; Ba²⁺ ve SO₄²⁻ seyirci iyondur.','Gaz çıkışı olur; katı oluşmaz.','Beyaz BaSO₄ çöker; Na⁺ ve Cl⁻ seyirci iyondur.'],
      correct:2
    }
  ];

  let root=null,expIdx=0,stage=0,choice=null;

  function mount(app){root=app;expIdx=0;stage=0;choice=null;render();}
  function unmount(){root=null;}

  function ion(x,y,label,color){
    return `<g><circle cx="${x}" cy="${y}" r="16" fill="${color}" stroke="#34445b" stroke-width="1.4"/><text x="${x}" y="${y+3.8}" text-anchor="middle" font-size="${label.length>4?8.8:10.5}" font-weight="800" fill="#16233a">${label}</text></g>`;
  }

  function beaker(x,y,w,h,fill='#dceff9'){
    const r=10,liqr=8;
    return `<path d="M${x} ${y}v${h-r}q0 ${r} ${r} ${r}h${w-2*r}q${r} 0 ${r}-${r}V${y}" fill="none" stroke="#52657c" stroke-width="3.2"/>`
      +`<path d="M${x+3} ${y+24}h${w-6}v${h-27-liqr}q0 ${liqr}-${liqr} ${liqr}h${6+2*liqr-w}q-${liqr} 0-${liqr}-${liqr}Z" fill="${fill}" opacity=".95"/>`;
  }

  function layoutPairBeaker(ions,baseX){
    const firstLabel=ions[0][0];
    const top=ions.filter(d=>d[0]===firstLabel);
    const bot=ions.filter(d=>d[0]!==firstLabel);
    let out='';
    top.forEach((d,i)=>out+=ion(baseX+i%4*44,108,d[0],d[1]));
    bot.forEach((d,i)=>out+=ion(baseX+i%4*44,154+Math.floor(i/4)*42,d[0],d[1]));
    return out;
  }

  function scene(ex){
    let drawing='';
    if(stage===0){
      drawing+=beaker(32,50,215,165)+beaker(353,50,215,165);
      drawing+=`<text x="140" y="32" text-anchor="middle" font-size="14.5" font-weight="800">${ex.leftTitle}</text><text x="460" y="32" text-anchor="middle" font-size="14.5" font-weight="800">${ex.rightTitle}</text>`;
      drawing+=layoutPairBeaker(ex.leftIons,72);
      drawing+=layoutPairBeaker(ex.rightIons,393);
      drawing+='<text x="140" y="242" text-anchor="middle" font-size="12.5" font-weight="700">Renksiz, berrak çözelti</text><text x="460" y="242" text-anchor="middle" font-size="12.5" font-weight="700">Renksiz, berrak çözelti</text>';
    } else {
      const bw=stage===3?385:430,bx=stage===3?38:85;
      drawing+=beaker(bx,46,bw,186,stage===1?ex.cloudColor:'#dceff9');
      const heading=stage===3
        ?'Süzüntü: çözünmüş seyirci iyonlar içerir'
        :stage===1
          ?`${ex.colorName.charAt(0).toUpperCase()+ex.colorName.slice(1)} bulanıklık: ${ex.solidLabel} oluşuyor`
          :`${ex.solidLabel} çökeleği dibe ayrılıyor`;
      drawing+=`<text x="300" y="28" text-anchor="middle" font-size="14" font-weight="800">${heading}</text>`;
      const cols=stage===3?6:8,stepX=stage===3?46:46,startX=bx+46;
      ex.spectators.forEach((d,i)=>drawing+=ion(startX+(i%cols)*stepX,96+Math.floor(i/cols)*40,d[0],d[1]));
      if(stage<3){
        for(let i=0;i<ex.solidCount;i++){
          const x=bx+130+i*165,y=stage===1?184:206;
          drawing+=`<g class="${stage===2?'cp-settle':''}"><rect x="${x-38}" y="${y-14}" width="76" height="28" rx="7" fill="${ex.solidFill}" stroke="${ex.solidStroke}" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#16233a">${ex.solidLabel}</text></g>`;
        }
      }
      if(stage===3){
        drawing+=`<path d="M475 82h64l-32 66Z" fill="#fffdf2" stroke="#52657c" stroke-width="2.6"/><path d="M507 148v44" stroke="#52657c" stroke-width="4"/><text x="507" y="64" text-anchor="middle" font-size="13" font-weight="800">Filtre</text>`;
        for(let i=0;i<5;i++){
          drawing+=`<circle cx="${491+i*8}" cy="${96+i%2*10}" r="5" fill="${ex.solidFill}" stroke="${ex.solidStroke}" stroke-width="1.3"/>`;
        }
        drawing+=`<text x="507" y="212" text-anchor="middle" font-size="12.5" font-weight="800">${ex.solidLabel}</text><text x="507" y="228" text-anchor="middle" font-size="11.5">filtrede kaldı</text>`;
      }
      drawing+=`<text x="300" y="258" text-anchor="middle" font-size="12.5" font-weight="700">${ex.spectatorText} seyirci iyonları çözeltide kalır.</text>`;
    }
    return `<svg class="cp-scene" viewBox="0 0 600 272" role="img" aria-label="${ex.title}: ${stage===0?'Karıştırılmadan önce iki berrak çözelti':ex.observations[stage]}"><g font-family="system-ui,sans-serif" fill="#16233a">${drawing}</g></svg>`;
  }

  function render(){
    if(!root) return;
    const ex=EXPS[expIdx];
    root.innerHTML=`<section class="screen precipitation lesson-handout" data-handout-key="${ex.id}:${stage}">
      <span class="tag">10. sınıf · Kimyasal tepkimeler</span>
      <h1 class="screen-title">🧪 Çökelme Deneyleri</h1>
      <p class="sub">Kurşun(II) iyodür, gümüş klorür ve baryum sülfat çökelme deneylerini adım adım gözle ve iyonlarla açıkla.</p>

      <nav class="mv-tabs cp-exp-tabs" aria-label="Çökelme deneyi seç">
        ${EXPS.map((e,i)=>`<button type="button" class="btn btn-sm ${i===expIdx?'btn-primary':'btn-ghost'}" data-cp-exp="${i}" aria-pressed="${i===expIdx}">${e.tab}</button>`).join('')}
      </nav>

      <div class="cp-main-wrap">
        <div class="cp-steps" role="group" aria-label="Deney adımları">
          ${['Hazırla','Karıştır','Beklet','Süz'].map((t,i)=>`<button type="button" class="cp-step-btn ${stage===i?'cp-active':''}" data-cp-stage="${i}" aria-pressed="${stage===i}">${i+1}. ${t}</button>`).join('')}
          <button type="button" class="cp-step-btn cp-reset-btn" id="cp-reset">↺ Sıfırla</button>
        </div>
        <div class="cp-lab">${scene(ex)}</div>
        <p class="help">Şematik iyon modeli: H₂O molekülleri gösterilmemiştir. ${ex.solidLabel} kutuları iyonik katının çökelek birimlerini temsil eder.</p>
        <div class="panel cp-observation" role="status"><h3>Gözlem · ${ex.title}</h3><p>${ex.observations[stage]}</p></div>
      </div>

      ${stage>0?`
        <div class="panel">
          <h3>${ex.solidLabel} çökeleği nasıl oluştu?</h3>
          <p>${ex.explain}</p>
          <div class="cp-eq">${ex.eq}</div>
          <h4>Net iyon denklemi</h4>
          <div class="cp-eq">${ex.netEq}</div>
          <p><b>Seyirci iyonlar:</b> ${ex.spectatorText}. Katıyı oluşturmaz, çözeltide kalırlar. (k) katıyı, ↓ çökeleği gösterir.</p>
          <p>Atom türleri ve sayıları ile toplam yük korunur. <b>Elektron aktarımı yoktur; çökelme tepkimeleri redoks değildir.</b></p>
        </div>
        <div class="panel">
          <h3>🎯 Sonucu yorumla</h3>
          <p>${ex.q}</p>
          <div class="btn-row">${ex.opts.map((t,i)=>`<button class="btn btn-sm ${choice===i?(i===ex.correct?'btn-good':'btn-danger'):'btn-ghost'}" data-cp-answer="${i}" ${choice!==null?'disabled':''}>${t}</button>`).join('')}</div>
          ${choice!==null?`<p role="status">${choice===ex.correct?'✓ Doğru!':'Tekrar düşün:'} ${ex.opts[ex.correct]}</p>`:''}
        </div>`:''}

      <details class="panel"><summary><b>Sınıfta gerçek deney için öğretmen rehberi</b></summary>
        <p><b>Üç klasik 10. sınıf çökelme deneyi:</b></p>
        <ol>
          <li><b>Kurşun(II) iyodür (PbI₂):</b> Pb(NO₃)₂ + 2KI → PbI₂(k) ↓ + 2KNO₃ (parlak sarı çökelek).</li>
          <li><b>Gümüş klorür (AgCl):</b> AgNO₃ + NaCl → AgCl(k) ↓ + NaNO₃ (beyaz çökelek).</li>
          <li><b>Baryum sülfat (BaSO₄):</b> BaCl₂ + Na₂SO₄ → BaSO₄(k) ↓ + 2NaCl (beyaz çökelek).</li>
        </ol>
        <p>Güvenlik: Gözlük ve eldiven kullanın; özellikle kurşun ve baryum tuzlarını lavaboya dökmeyin, okulun kimyasal atık kurallarına göre toplayın. Kapsam: KİM.10.1.3.</p>
      </details>
    </section>`;

    $$('[data-cp-exp]',root).forEach(btn=>btn.onclick=()=>{expIdx=+btn.dataset.cpExp;stage=0;choice=null;if(typeof FX!=='undefined'&&FX.sfx)FX.sfx.click();render();});
    $$('[data-cp-stage]',root).forEach(btn=>btn.onclick=()=>{stage=+btn.dataset.cpStage;if(stage===0)choice=null;if(typeof FX!=='undefined'&&FX.sfx)(stage?FX.sfx.pop:FX.sfx.click)();render();});
    $('#cp-reset',root).onclick=()=>{stage=0;choice=null;if(typeof FX!=='undefined'&&FX.sfx)FX.sfx.click();render();};
    $$('[data-cp-answer]',root).forEach(btn=>btn.onclick=()=>{if(choice===null){choice=+btn.dataset.cpAnswer;if(typeof FX!=='undefined'&&FX.sfx)(choice===ex.correct?FX.sfx.correct:FX.sfx.wrong)();render();}});
  }

  return {mount,unmount};
})();
