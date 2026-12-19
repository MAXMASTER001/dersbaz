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
    return `<g><circle cx="${x}" cy="${y}" r="23" fill="${color}" stroke="#34445b" stroke-width="1.5"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="${label.length>4?11:13}" font-weight="800" fill="#16233a">${label}</text></g>`;
  }

  function beaker(x,y,w,h,fill='#dceff9'){
    return `<path d="M${x} ${y}v${h-12}q0 12 12 12h${w-24}q12 0 12-12V${y}" fill="none" stroke="#52657c" stroke-width="4"/><path d="M${x+4} ${y+35}h${w-8}v${h-50}q0 11-11 11h${14-w}q-11 0-11-11Z" fill="${fill}" opacity=".95"/>`;
  }

  function layoutPairBeaker(ions,baseX){
    // Place cations/first row at y=150, second group at y=215/270 cleanly inside 270px beaker
    const firstLabel=ions[0][0];
    const top=ions.filter(d=>d[0]===firstLabel);
    const bot=ions.filter(d=>d[0]!==firstLabel);
    let out='';
    top.forEach((d,i)=>out+=ion(baseX+i%4*58,150,d[0],d[1]));
    bot.forEach((d,i)=>out+=ion(baseX+i%4*58,215+Math.floor(i/4)*55,d[0],d[1]));
    return out;
  }

  function scene(ex){
    let drawing='';
    if(stage===0){
      drawing+=beaker(45,75,270,240)+beaker(445,75,270,240);
      drawing+=`<text x="180" y="48" text-anchor="middle">${ex.leftTitle}</text><text x="580" y="48" text-anchor="middle">${ex.rightTitle}</text>`;
      drawing+=layoutPairBeaker(ex.leftIons,90);
      drawing+=layoutPairBeaker(ex.rightIons,490);
      drawing+='<text x="180" y="350" text-anchor="middle">Renksiz, berrak çözelti</text><text x="580" y="350" text-anchor="middle">Renksiz, berrak çözelti</text>';
    } else {
      drawing+=beaker(110,65,540,260,stage===1?ex.cloudColor:'#dceff9');
      const heading=stage===3
        ?'Süzüntü: çözünmüş seyirci iyonlar içerir'
        :stage===1
          ?`${ex.colorName.charAt(0).toUpperCase()+ex.colorName.slice(1)} bulanıklık: ${ex.solidLabel} katı tanecikleri oluşuyor`
          :`${ex.solidLabel} çökeleği dibe ayrılıyor`;
      drawing+=`<text x="380" y="40" text-anchor="middle">${heading}</text>`;
      ex.spectators.forEach((d,i)=>drawing+=ion(165+i%8*61,132+Math.floor(i/8)*58,d[0],d[1]));
      if(stage<3){
        for(let i=0;i<ex.solidCount;i++){
          const x=290+i*180,y=stage===1?258:292;
          drawing+=`<g class="${stage===2?'cp-settle':''}"><rect x="${x-50}" y="${y-19}" width="100" height="38" rx="8" fill="${ex.solidFill}" stroke="${ex.solidStroke}" stroke-width="2.2"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="16" font-weight="800" fill="#16233a">${ex.solidLabel}</text></g>`;
        }
      }
      if(stage===3){
        drawing+=`<path d="M675 110h75l-37 80Z" fill="#fffdf2" stroke="#52657c" stroke-width="3"/><path d="M713 190v55" stroke="#52657c" stroke-width="5"/><text x="710" y="85" text-anchor="middle">Filtre</text>`;
        for(let i=0;i<5;i++){
          drawing+=`<circle cx="${692+i*9}" cy="${126+i%2*12}" r="6.5" fill="${ex.solidFill}" stroke="${ex.solidStroke}" stroke-width="1.5"/>`;
        }
        drawing+=`<text x="710" y="276" text-anchor="middle" font-size="15" font-weight="800">${ex.solidLabel}</text><text x="710" y="296" text-anchor="middle" font-size="14">filtrede kaldı</text>`;
      }
      drawing+=`<text x="380" y="365" text-anchor="middle">${ex.spectatorText} seyirci iyonları çözeltide kalır.</text>`;
    }
    return `<svg class="cp-scene" viewBox="0 0 800 395" role="img" aria-label="${ex.title}: ${stage===0?'Karıştırılmadan önce iki berrak çözelti':ex.observations[stage]}"><g font-family="system-ui,sans-serif" font-size="19" fill="#16233a">${drawing}</g></svg>`;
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
