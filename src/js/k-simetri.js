/* js/k-simetri.js */
'use strict';
/* =========================================================
   Küresel Simetri — 9. sınıf (Maarif Modeli)
   Elektron dizilimi s¹, s², p³, p⁶, d⁵, d¹⁰ ile biten (yani tüm
   orbitalleri ya tam ya yarı dolu olan) atom ve iyonlar küresel
   simetriktir.
   Keşfet: element/iyon seç, orbitallerini ve "küresini" gör.
   Avcı: kartlardan küresel simetrik olanların hepsini seç.
   ========================================================= */
const ChemX = {
  cap:l=>2*(2*l+1),
  conf(z,q=0){return electronConfig(z,z-q);},
  state(x){const c=ChemX.cap(x.l);return x.e===c?'full':x.e*2===c?'half':'part';},
  isSym(conf){return conf.length>0&&conf.every(x=>ChemX.state(x)!=='part');},
  last(conf){return conf[conf.length-1];},
  subHTML(x){return x.n+LCHAR[x.l]+'<sup>'+x.e+'</sup>';},
  confHTML(conf,mark){
    return conf.map((x,i)=>mark&&i===conf.length-1?`<b class="cx-last ${ChemX.state(x)}">${ChemX.subHTML(x)}</b>`:ChemX.subHTML(x)).join(' ');
  },
  ionHTML(sym,q){return sym+(q?`<sup>${chargeStr(q)}</sup>`:'');},
  /* Soy gaz kısaltması: [Ar] 4s² 3d⁶ */
  shortHTML(conf,mark){
    let core=0,k=0,cum=0;
    conf.forEach((x,i)=>{cum+=x.e;if([2,10,18,36].includes(cum)&&ChemX.state(x)==='full'&&i<conf.length-1){core=cum;k=i+1;}});
    if(!core) return ChemX.confHTML(conf,mark);
    const name={2:'He',10:'Ne',18:'Ar',36:'Kr'}[core];
    return `[${name}] `+ChemX.confHTML(conf.slice(k),mark);
  },
  /* Orbital kutuları (Hund kuralına göre) */
  boxesHTML(conf){
    return `<div class="sy-boxes">${conf.map(x=>{
      const k=2*x.l+1,ups=Math.min(x.e,k),downs=Math.max(0,x.e-k);
      return `<div class="sy-sub ${ChemX.state(x)}"><div class="bx">${Array.from({length:k},(_,i)=>`<i>${i<ups?'↑':''}${i<downs?'↓':''}</i>`).join('')}</div><span class="lb">${ChemX.subHTML(x)}</span></div>`;
    }).join('')}</div>`;
  },
  /* Elektron bulutu: simetrikse kusursuz küre, değilse yamuk bir bulut */
  sphereSVG(ok,label,seed=1){
    const id='sg'+Math.random().toString(36).slice(2,8);
    let body;
    if(ok){
      body=`<circle cx="100" cy="100" r="70" fill="url(#${id})"/>
        <g class="sp-rings"><circle cx="100" cy="100" r="86" fill="none" stroke-width="2" stroke-dasharray="4 7" style="stroke:var(--good)"/>
        <ellipse cx="100" cy="100" rx="86" ry="30" fill="none" stroke-width="1.5" stroke-dasharray="3 6" opacity=".7" style="stroke:var(--good)"/>
        <ellipse cx="100" cy="100" rx="30" ry="86" fill="none" stroke-width="1.5" stroke-dasharray="3 6" opacity=".7" style="stroke:var(--good)"/></g>`;
    } else {
      const R=rng(seed*97+13),N=9,pts=[];
      for(let i=0;i<N;i++){const a=i/N*Math.PI*2,r=60+R()*30;pts.push([100+r*Math.cos(a),100+r*Math.sin(a)*.86]);}
      let d=`M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
      for(let i=0;i<N;i++){
        const p0=pts[(i-1+N)%N],p1=pts[i],p2=pts[(i+1)%N],p3=pts[(i+2)%N];
        const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
        d+=` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
      }
      body=`<path class="sp-blob" d="${d}Z" fill="url(#${id})"/>`;
    }
    const c1=ok?'var(--good-soft)':'var(--warn-soft)',c2=ok?'var(--good)':'var(--warn)';
    return `<svg class="sphere ${ok?'ok':'no'}" viewBox="0 0 200 200" role="img" aria-label="${ok?'Küresel simetrik':'Küresel simetrik değil'}">
      <defs><radialGradient id="${id}" cx="38%" cy="34%" r="75%"><stop offset="0" style="stop-color:#fff;stop-opacity:.95"/><stop offset=".35" style="stop-color:${c1}"/><stop offset="1" style="stop-color:${c2};stop-opacity:.85"/></radialGradient></defs>
      ${body}
      <circle cx="100" cy="100" r="17" style="fill:var(--paper);stroke:var(--ink)" stroke-width="2"/>
      <text x="100" y="105" text-anchor="middle" font-size="14" font-weight="900" style="fill:var(--ink)">${label}</text>
    </svg>`;
  },
  verdictHTML(conf){
    const ok=ChemX.isSym(conf),L=ChemX.last(conf);
    if(ok) return `<b>✔ Küresel simetrik.</b> Tüm orbitaller ya <b>tam dolu</b> ya <b>yarı dolu</b>; dizilim <b>${ChemX.subHTML(L)}</b> ile bitiyor.`;
    const bad=conf.filter(x=>ChemX.state(x)==='part')[0];
    const c=ChemX.cap(bad.l);
    return `<b>✘ Küresel simetrik değil.</b> <b>${ChemX.subHTML(bad)}</b> ne yarı dolu (${LCHAR[bad.l]}<sup>${c/2}</sup>) ne tam dolu (${LCHAR[bad.l]}<sup>${c}</sup>).`;
  },
};

const SYM_IONS=[
  [11,1],[12,2],[13,3],[8,-2],[9,-1],[17,-1],[16,-2],[7,-3],[19,1],[20,2],
  [26,2],[26,3],[29,1],[29,2],[25,2],[30,2],[24,3],[27,2],[28,2],[21,3],[22,2],[23,3],[24,2],[3,1],[4,2],
];

const KSimetri = (()=>{
  const LEVELS={
    kolay:{name:'Dizilimi gör',icon:'👁️',grade:'Dizilim kartta yazılı · Z 1–20',max:20,showConf:true,single:true},
    orta:{name:'Atom numarası',icon:'🎯',grade:'Atom numarası ve sembol · Z 1–20',max:20,single:true},
    zor:{name:'d orbitali',icon:'⚡',grade:'Cr, Mn, Cu, Zn… · Z 1–36',max:36,single:true},
    iyon:{name:'İyonlar',icon:'💎',grade:'Na⁺, Fe³⁺, Cu⁺, Cl⁻…',ion:true,single:true},
  };
  const ROUNDS=10,PER=4;
  let S=null;
  const single=lv=>!!LEVELS[lv].single;
  const scoreKey=lv=>lv==='kolay'?'simetri_kolay_10':'simetri_'+lv+'_tek10';
  const rounds=()=>ROUNDS;
  const maxScore=lv=>rounds(lv)*(single(lv)?1:PER);

  function mount(app){
    const prof=Store.profile();
    app.innerHTML=`<section class="screen simetri">
      <h1 class="screen-title">💎 Küresel Simetri</h1>
      <p class="sub">Elektron dizilimi <span class="sy-chip sy-half">s¹</span> <span class="sy-chip">s²</span> <span class="sy-chip sy-half">p³</span> <span class="sy-chip">p⁶</span> <span class="sy-chip sy-half">d⁵</span> <span class="sy-chip">d¹⁰</span> ile biten atomlar <b>küresel simetriktir</b>: orbitallerinin hepsi ya tam dolu ya yarı doludur.</p>
      <div class="mode-pick sy-menu-compact">
        <button type="button" class="mode-card" id="sy-theory"><div class="mi">📖</div><h4>Küresel simetri nedir?</h4><p>İki örnek, krom ve bakır istisnaları.</p></button>
        <button class="mode-card sy-lv" data-l="kesfet"><div class="mi">🔍</div><h4>Keşfet</h4><p>Bir element ya da iyon seç; orbitallerini ve elektron küresini gör.</p></button>
        <button type="button" class="mode-card" id="sy-questions"><div class="mi">🎯</div><h4>Küresel Simetri Soruları</h4><p>1., 2. veya 3. seviyeyi seç.</p></button>
        <button type="button" class="mode-card sy-lv" data-l="iyon"><div class="mi">💎</div><h4>İyonlar</h4><p>${LEVELS.iyon.grade} · 10 soru · 4 kart, tek doğru</p><p style="margin-top:6px;color:var(--gold)">🏆 En iyi: ${(prof.games[scoreKey('iyon')]||{}).best||0}/${maxScore('iyon')}</p></button>
      </div>
    </section>`;
    $('#sy-theory',app).onclick=()=>theory(app);
    $('#sy-questions',app).onclick=()=>levelMenu(app);
    $$('.sy-lv',app).forEach(b=>b.onclick=()=>{if(b.dataset.l==='kesfet'||!single(b.dataset.l))FX.sfx.pop();b.dataset.l==='kesfet'?explore(app):start(app,b.dataset.l);});
  }

  function theory(app){
    S=null;
    app.innerHTML=`<section class="screen simetri lesson-handout" data-handout-key="theory">
      ${UI.topicBack('simetri','Küresel Simetri')}
      <h1 class="screen-title">📖 Küresel simetri nedir?</h1>
      <div class="panel sy-theory"><p>Bir alt kabuktaki eş enerjili orbitallerin <b>yarı dolu</b> veya <b>tam dolu</b> olması, elektronların dengeli dağılımını sağlar. Bu dağılım küresel simetri olarak adlandırılır ve kararlılıkla ilişkilidir.</p>
      <p><b>Yarı dolu:</b> s¹, p³, d⁵ · <b>Tam dolu:</b> s², p⁶, d¹⁰.</p></div>
      <div class="sy-theory-grid">
        <article class="panel sy-theory"><h2>1. Örnek: Azot (N, Z = 7)</h2><p class="fml">1s² 2s² 2p³</p><p>Üç 2p orbitalinin her birinde bir elektron bulunur. 2p alt kabuğu <b>yarı doludur</b>; azot küresel simetri gösterir.</p>${ChemX.boxesHTML(ChemX.conf(7))}</article>
        <article class="panel sy-theory"><h2>2. Örnek: Neon (Ne, Z = 10)</h2><p class="fml">1s² 2s² 2p⁶</p><p>Üç 2p orbitalinin her birinde iki elektron bulunur. 2p alt kabuğu <b>tam doludur</b>; neon küresel simetri gösterir.</p>${ChemX.boxesHTML(ChemX.conf(10))}</article>
      </div>
      <div class="panel sy-theory"><h2>Krom ve bakır neden istisna?</h2><p>Cr ve Cu, basit orbital dolma sırasıyla tahmin edilen <b>temel hâl dizilimine istisnadır</b>. Küresel simetri kuralına aykırı değildir.</p><p>4s ile 3d alt kabuklarının enerjileri birbirine yakındır. Bu atomlarda 4s’deki elektronlardan birinin 3d’de bulunması, atomun <b>toplam enerjisini düşüren</b> dizilimi verir. Lise düzeyinde bu durum, d alt kabuğunun yarı ya da tam dolu olmasının sağladığı kararlılıkla açıklanır.</p></div>
      <div class="sy-theory-grid">
        <article class="panel sy-theory"><h2>Krom · Cr · Z = 24</h2><p>Basit sırayla tahmin: <s>[Ar] 4s² 3d⁴</s></p><p class="fml good"><b>Doğru: [Ar] 4s¹ 3d⁵</b></p><p>1s² 2s² 2p⁶ 3s² 3p⁶ <b>4s¹ 3d⁵</b></p><p>3d’nin beş orbitalinde birer elektron vardır: <b>yarı dolu d⁵</b>.</p>${ChemX.boxesHTML(ChemX.conf(24))}</article>
        <article class="panel sy-theory"><h2>Bakır · Cu · Z = 29</h2><p>Basit sırayla tahmin: <s>[Ar] 4s² 3d⁹</s></p><p class="fml good"><b>Doğru: [Ar] 4s¹ 3d¹⁰</b></p><p>1s² 2s² 2p⁶ 3s² 3p⁶ <b>4s¹ 3d¹⁰</b></p><p>3d’nin beş orbitalinde ikişer elektron vardır: <b>tam dolu d¹⁰</b>.</p>${ChemX.boxesHTML(ChemX.conf(29))}</article>
      </div>
      <p class="muted">[Ar], ilk 18 elektronun dizilimidir. [Ar] 3d⁵ 4s¹ ve [Ar] 4s¹ 3d⁵ aynı elektron dağılımını anlatır.</p>

    </section>`;
  }
  const correctCard=c=>c.exception?c.answer:ChemX.isSym(c.conf);
  function exceptionQuestion(){
    return shuffle([
      {cr:'4s¹ 3d⁵',cu:'4s¹ 3d¹⁰',answer:true},
      {cr:'4s² 3d⁴',cu:'4s² 3d⁹',answer:false},
      {cr:'4s¹ 3d⁵',cu:'4s² 3d⁹',answer:false},
      {cr:'4s² 3d⁴',cu:'4s¹ 3d¹⁰',answer:false}
    ].map(x=>({...x,z:24,q:0,exception:true})));
  }

  function levelMenu(app){
    S=null;
    const prof=Store.profile();
    app.innerHTML=`<section class="screen simetri">
      ${UI.topicBack('simetri','Küresel Simetri')}
      <h1 class="screen-title">🎯 Küresel Simetri Soruları</h1>
      <p class="sub">Seviyeni seç · 10 soru · Her soruda 4 kart, tek doğru.</p>
      <div class="sy-level-options">${['kolay','orta','zor'].map((k,i)=>{const l=LEVELS[k],best=(prof.games[scoreKey(k)]||{}).best||0;
        return `<button type="button" class="sy-level-option" data-l="${k}"><strong>${['1. Seviye','2. Seviye','3. Seviye'][i]}</strong><span>${l.name}</span><small>🏆 ${best}/${maxScore(k)}</small></button>`;}).join('')}</div>
    </section>`;
    $$('.sy-level-option',app).forEach(b=>b.onclick=()=>start(app,b.dataset.l));
  }

  /* ---------- Keşfet ---------- */
  function explore(app){
    S={app,z:7,q:0,show:false};
    app.innerHTML=`<section class="screen simetri">
      <div class="bal-top"><div><h1 class="screen-title">🔍 Küresel Simetri · Keşfet</h1>
        <p class="sub" style="margin:0">Tablodan bir elemente dokun. İyon yapmak için yükü değiştir.</p></div>
        <a class="btn btn-ghost btn-sm" href="#/simetri">← Geri · Küresel Simetri menüsü</a></div>
      <div class="sy-layout">
        <div class="panel">
          <div class="sy-tools"><button class="btn btn-sm btn-gold" id="syshow">💎 Küresel simetrikleri göster</button></div>
          <div class="ptable" id="sytable"></div>
          <p class="muted" style="font-size:13px;font-weight:700;margin:10px 0 0">İpucu: Aynı gruptaki elementlerin dizilimi aynı tür orbitalle biter. Gruplara göre bir örüntü görüyor musun?</p>
        </div>
        <div class="panel sy-view" id="syview"></div>
      </div>
    </section>`;
    const cells=[];
    for(let p=1;p<=4;p++) for(let c=1;c<=18;c++){
      const el=ELEMENTS.find(e=>e.period===p&&e.col===c);
      cells.push(el?`<button class="pt" data-z="${el.z}" style="--cat:${CAT_INFO[el.cat].color}" title="${el.name} (${el.z})">${el.sym}</button>`:'<span class="pt-empty"></span>');
    }
    $('#sytable').innerHTML=cells.join('');
    $$('#sytable .pt').forEach(b=>b.onclick=()=>{S.z=+b.dataset.z;S.q=0;FX.sfx.pop();view(true);});
    $('#syshow').onclick=()=>{S.show=!S.show;FX.sfx.click();marks();};
    view(false);
  }
  function marks(){
    $$('#sytable .pt').forEach(b=>{
      const ok=ChemX.isSym(ChemX.conf(+b.dataset.z));
      b.classList.toggle('sym',S.show&&ok);b.classList.toggle('nosym',S.show&&!ok);
      b.classList.toggle('cur',+b.dataset.z===S.z);
    });
    $('#syshow').innerHTML=S.show?'🙈 İşaretleri gizle':'💎 Küresel simetrikleri göster';
  }
  function view(fromUser=false){
    const el=ELEMENTS[S.z-1],conf=ChemX.conf(S.z,S.q),ok=ChemX.isSym(conf);
    const e=S.z-S.q;
    $('#syview').innerHTML=`
      <div class="sy-head">
        <div class="orb-el" style="--cat:${CAT_INFO[el.cat].color}"><span class="z">${el.z}</span><b>${ChemX.ionHTML(el.sym,S.q)}</b><small>${el.name}</small></div>
        <div class="sy-charge"><span>Yük</span>
          <button class="pbtn" id="qm" aria-label="Yükü azalt">−</button><b class="pval" style="min-width:44px;text-align:center">${S.q>0?'+'+S.q:S.q}</b><button class="pbtn" id="qp" aria-label="Yükü artır">+</button>
          <span class="muted" style="font-size:13px">${e} elektron</span></div>
      </div>
      ${ChemX.sphereSVG(ok,ChemX.ionHTML(el.sym,S.q).replace(/<\/?sup>/g,''),S.z*10+S.q)}
      <div class="stage-tools">${App.spinButton()}</div>
      <div class="sy-verdict ${ok?'good':'bad'}">${ChemX.verdictHTML(conf)}</div>
      ${ChemX.boxesHTML(conf)}
      <div class="orb-notation">Elektron dizilimi: <span class="fml">${ChemX.confHTML(conf,true)}</span></div>
      ${S.q?`<p class="muted" style="font-size:13px;font-weight:700;margin:0">İyon oluşurken elektronlar önce <b>en dış katmandan</b> (en büyük n) kopar. Örneğin Fe → Fe³⁺: önce 4s, sonra 3d elektronları gider.</p>`:''}`;
    $('#qm').onclick=()=>charge(-1);
    $('#qp').onclick=()=>charge(1);
    marks();
    if(ok){FX.celebrate($('#syview .sphere'));if(fromUser)FX.sfx.applause();}
  }
  function charge(d){
    const q=clamp(S.q+d,-3,4),e=S.z-q;
    if(q===S.q||e<1||e>36){FX.sfx.down();return;}
    S.q=q;d>0?FX.sfx.up():FX.sfx.down();view(true);
  }

  /* ---------- Avcı ---------- */
  function pool(lv){
    const L=LEVELS[lv];
    if(L.ion) return SYM_IONS.map(([z,q])=>({z,q}));
    return ELEMENTS.slice(0,L.max).map(e=>({z:e.z,q:0}));
  }
  function questionDeck(lv){
    const P=pool(lv),correct=shuffle(P.filter(x=>ChemX.isSym(ChemX.conf(x.z,x.q)))),wrong=P.filter(x=>!ChemX.isSym(ChemX.conf(x.z,x.q)));
    const triples=[];
    for(let a=0;a<wrong.length-2;a++)for(let b=a+1;b<wrong.length-1;b++)for(let c=b+1;c<wrong.length;c++)triples.push([wrong[a],wrong[b],wrong[c]]);
    const choices=shuffle(triples);
    const deck=Array.from({length:rounds(lv)},(_,i)=>shuffle([correct[i%correct.length],...choices[i%choices.length]]));
    if(lv==='zor')deck[deck.length-1]=exceptionQuestion();
    return shuffle(deck);
  }
  function start(app,lv){
    S={app,lv,round:0,score:0,res:[],questions:questionDeck(lv)};
    app.innerHTML=`<section class="screen simetri">
      ${lv==='iyon'?UI.topicBack('simetri','Küresel Simetri'):'<nav class="topic-back" aria-label="Seviyelere dönüş"><button type="button" class="btn btn-sm btn-ghost" id="sy-level-back">← Geri · Seviyeler</button></nav>'}
      <div class="q-hud" style="grid-template-columns:1fr auto">
        <div><div class="q-progress" id="sydots"></div><div class="q-count" id="sycount"></div></div>
        <div class="score-box"><span>PUAN</span><b id="syscore">0</b></div>
      </div>
      <div class="challenge-bar"><div class="ct"><span id="sy-instruction">${single(lv)?'Dört karttan <b>küresel simetrik olan tek kartı</b> seç, sonra <b>Kontrol Et</b>.':'Küresel simetrik olan <b>bütün</b> kartları seç, sonra <b>Kontrol Et</b>.'}</span>
        <div class="muted" style="font-size:13px;margin-top:6px">Hatırla: <span class="sy-chip sy-half">s¹</span> <span class="sy-chip">s²</span> <span class="sy-chip sy-half">p³</span> <span class="sy-chip">p⁶</span> <span class="sy-chip sy-half">d⁵</span> <span class="sy-chip">d¹⁰</span></div></div></div>
      <div class="sy-grid ${single(lv)?'sy-grid-four':''}" id="sygrid"></div>
      <div id="symsg"></div>
    </section>`;
    if(lv!=='iyon')$('#sy-level-back',app).onclick=()=>levelMenu(app);
    round();
  }
  function dots(){
    $('#sydots').innerHTML=Array.from({length:rounds(S.lv)},(_,k)=>`<i class="${k===S.round?'cur':S.res[k]===true?'ok':S.res[k]===false?'no':''}"></i>`).join('');
    $('#sycount').textContent=`${single(S.lv)?'Soru':'Tur'} ${S.round+1} / ${rounds(S.lv)}`;
  }
  function round(){
    $('#sygrid').classList.remove('sy-solved');
    dots();
    const orbList=S.lv==='zor'?['1s','2s','2p','3s','3p','4s','3d','4p']:['1s','2s','2p','3s','3p','4s','3d'];
    S.cards=S.questions[S.round].map(x=>({...x,on:false,conf:ChemX.conf(x.z,x.q),built:[],activeOrb:'1s'}));
    S.checked=false;
    const L=LEVELS[S.lv],exception=!!S.cards[0].exception;
    $('#sy-instruction').innerHTML=exception?'Krom (<sub>24</sub>Cr) ve bakırın (<sub>29</sub>Cu) doğru temel hâl dizilimlerini birlikte veren kart hangisidir?':'Dört karttan küresel simetrik olan tek kartı seç, sonra Kontrol Et.';
    $('#sygrid').innerHTML=S.cards.map((c,i)=>{const el=ELEMENTS[c.z-1];
      const showBuilder=(S.lv==='orta'||S.lv==='zor')&&!c.exception;
      return `<article class="sy-card" data-i="${i}" style="--d:${i*60}ms"><span class="z">${c.exception?'24 · 29':c.z}</span><span class="tick">✔</span>
        <div class="sy">${c.exception?'<sub>24</sub>Cr · <sub>29</sub>Cu':ChemX.ionHTML(el.sym,c.q)}</div><div class="nm">${c.exception?'Krom (24) ve bakır (29)':el.name}${c.q?' iyonu':''}</div>
        <div class="cf">${c.exception?`<sub>24</sub>Cr: [Ar] ${c.cr}<br><sub>29</sub>Cu: [Ar] ${c.cu}`:L.showConf?ChemX.confHTML(c.conf):''}</div>
        ${showBuilder?`<div class="sy-writing" data-builder="${i}">
          <div class="sy-write-head"><span>Dizilimi oluştur</span><span class="sy-sum-badge" data-sum="${i}">0 e⁻</span></div>
          <div class="sy-builder-cols">
            <div><span class="sy-col-lbl">Orbital</span><div class="sy-orb-grid">${orbList.map(o=>`<button type="button" class="sy-orb-btn ${o==='1s'?'active':''}" data-orb="${o}" data-card="${i}">${o}</button>`).join('')}</div></div>
            <div><span class="sy-col-lbl">Elektron (1–10)</span><div class="sy-num-grid">${Array.from({length:10},(_,k)=>`<button type="button" class="sy-num-btn" data-num="${k+1}" data-card="${i}">${k+1}</button>`).join('')}</div></div>
          </div>
          <div class="sy-built-seq" data-seq="${i}" aria-label="${el.name} oluşturulan elektron dizilimi"><span class="sy-built-empty">Orbital + sayı seçerek sırala…</span></div>
          <div class="sy-ink-tools"><button type="button" class="btn btn-sm btn-ghost" data-seq-undo="${i}">Geri al</button><button type="button" class="btn btn-sm btn-ghost" data-seq-clear="${i}">Temizle</button></div>
        </div>`:''}
        <div class="vd"></div><button type="button" class="btn btn-sm btn-ghost sy-select" aria-pressed="false">Bu kartı seç</button></article>`;}).join('');
    bindOrbitalBuilder(orbList);
    $$('.sy-card',S.app).forEach(b=>b.onclick=e=>{
      if(e&&e.target.closest('.sy-writing'))return;
      if(S.checked) return;
      const c=S.cards[+b.dataset.i],next=!c.on;
      if(L.single) S.cards.forEach(x=>x.on=false);
      c.on=next;
      $$('.sy-card',S.app).forEach(x=>{const on=S.cards[+x.dataset.i].on;x.classList.toggle('on',on);const pick=$('.sy-select',x);pick.setAttribute('aria-pressed',String(on));pick.textContent=on?'✓ Seçildi':'Bu kartı seç';});
      if(!L.single) c.on?FX.sfx.up():FX.sfx.down();
    });
    $('#symsg').innerHTML=`<div style="text-align:center;margin-top:16px"><button class="btn btn-big btn-good" id="sycheck">Kontrol Et ✔</button></div>`;
    $('#sycheck').onclick=check;
  }
  function bindOrbitalBuilder(orbList){
    const paintCard=idx=>{
      const card=S.cards[idx];
      const box=$(`[data-builder="${idx}"]`,S.app);
      if(!box)return;
      $$(`[data-orb][data-card="${idx}"]`,box).forEach(btn=>btn.classList.toggle('active',btn.dataset.orb===card.activeOrb));
      const seq=$(`[data-seq="${idx}"]`,box);
      const sum=card.built.reduce((t,item)=>t+item.e,0);
      const sumEl=$(`[data-sum="${idx}"]`,box);
      if(sumEl)sumEl.textContent=`${sum} e⁻`;
      if(!card.built.length){
        seq.innerHTML='<span class="sy-built-empty">Orbital + sayı seçerek sırala…</span>';
      }else{
        seq.innerHTML=card.built.map((item,k)=>`<button type="button" class="sy-built-chip" data-rm="${k}" title="Kaldırmak için tıkla">${item.o}<sup>${item.e}</sup></button>`).join('');
        $$('[data-rm]',seq).forEach(ch=>ch.onclick=ev=>{
          ev.stopPropagation();
          card.built.splice(+ch.dataset.rm,1);
          FX.sfx.click();
          paintCard(idx);
        });
      }
    };
    $$('[data-builder]',S.app).forEach(box=>{
      const idx=+box.dataset.builder;
      const card=S.cards[idx];
      $$('[data-orb]',box).forEach(btn=>btn.onclick=ev=>{
        ev.stopPropagation();
        card.activeOrb=btn.dataset.orb;
        FX.sfx.click();
        paintCard(idx);
      });
      $$('[data-num]',box).forEach(btn=>btn.onclick=ev=>{
        ev.stopPropagation();
        if(!card.activeOrb)card.activeOrb=orbList[0];
        const eCount=+btn.dataset.num;
        card.built.push({o:card.activeOrb,e:eCount});
        const pos=orbList.indexOf(card.activeOrb);
        if(pos>=0&&pos<orbList.length-1)card.activeOrb=orbList[pos+1];
        FX.sfx.pop();
        paintCard(idx);
      });
      $(`[data-seq-undo="${idx}"]`,box).onclick=ev=>{
        ev.stopPropagation();
        const removed=card.built.pop();
        if(removed)card.activeOrb=removed.o;
        FX.sfx.click();
        paintCard(idx);
      };
      $(`[data-seq-clear="${idx}"]`,box).onclick=ev=>{
        ev.stopPropagation();
        card.built=[];
        card.activeOrb=orbList[0];
        FX.sfx.click();
        paintCard(idx);
      };
      paintCard(idx);
    });
  }

  function check(){
    if(S.checked) return;
    const one=single(S.lv);
    if(one&&!S.cards.some(c=>c.on)){UI.toast('Önce bir kart seç.');return;}
    S.checked=true;
    let right=0;
    S.cards.forEach((c,i)=>{
      const ok=correctCard(c),good=ok===c.on;if(good) right++;
      const b=$(`.sy-card[data-i="${i}"]`);
      const sel=$('.sy-select',b);if(sel){sel.disabled=true;sel.hidden=true;}
      const wr=$('.sy-writing',b);if(wr)wr.hidden=true;
      if(one){b.classList.remove('on');b.classList.add(ok?'sy-answer':'sy-muted');}
      else b.classList.add(good?'right':'wrong');
      $('.cf',b).innerHTML=c.exception?`<sub>24</sub>Cr: [Ar] ${c.cr}<br><sub>29</sub>Cu: [Ar] ${c.cu}`:ChemX.confHTML(c.conf,!one||ok);
      $('.vd',b).innerHTML='';
    });
    const perfect=right===S.cards.length;
    S.score+=one?(perfect?1:0):right;S.res[S.round]=perfect;
    $('#syscore').textContent=S.score;
    const sb=$('.score-box',S.app);sb.classList.remove('bump');void sb.offsetWidth;sb.classList.add('bump');
    if(perfect){
      $('#sygrid').classList.add('sy-solved');
      S.cards.forEach((c,i)=>{$(`.sy-card[data-i="${i}"]`).hidden=!correctCard(c);});
      FX.sfx.correct();FX.celebrate($('#sygrid'));FX.confetti(100);
    }
    else if(!one){FX.sfx.wrong();}
    dots();
    const explanation=S.cards[0].exception?'<p class="sy-explanation"><sub>24</sub>Cr: [Ar] 4s¹ 3d⁵ → d yarı dolu. <sub>29</sub>Cu: [Ar] 4s¹ 3d¹⁰ → d tam dolu. Bu dizilimler atomun toplam enerjisinin daha düşük olduğu temel hâllerdir.</p>':'';
    const last=S.round>=rounds(S.lv)-1;
    $('#symsg').innerHTML=`<div class="orb-msg ${perfect?'good':'warn'}">${one?(perfect?'🎉 Tebrikler! Doğru cevabı buldun.':'Tekrar incele: yeşil kart küresel simetriktir. Orbitalleri yarı ya da tam doludur.'):(perfect?'✅ Hepsi doğru! Tam isabet.':`${right} / ${PER} kart doğru. Kırmızı kartların son orbitaline bak: yarı ya da tam dolu mu?`)}</div>${explanation}
      <div style="text-align:center"><button class="btn btn-big btn-primary" id="synext">${last?'Sonuçlar 🏁':(one?'Sonraki soru ▶':'Sonraki tur ▶')}</button></div>`;
    $('#synext').onclick=()=>{if(!one)FX.sfx.click();if(last) return finish();S.round++;round();};
  }
  function finish(){
    const {score,lv,app}=S,T=maxScore(lv);
    const stars=score>=9?3:score>=7?2:score>=5?1:0;
    const res=Game.finishArcade(scoreKey(lv),{score,xp:score*(single(lv)?8:2)+stars*5,badge:null,silent:true});
    if(!single(lv))stars?FX.sfx.win():FX.sfx.lose();if(stars>=2) FX.confetti(150);
    UI.modal({title:'💎 Av bitti!',dismiss:false,html:`<div style="text-align:center">
      <div class="stars" style="font-size:56px">${[0,1,2].map(i=>`<span class="star ${i<stars?'on':''}">⭐</span>`).join('')}</div>
      <div class="big-score">${score} / ${T}</div><p class="muted">${res.newBest?'🎉 YENİ REKOR!':'En iyi: '+res.best+' / '+T}</p></div>`,
      buttons:[{label:'Seviye seç',cls:'btn-ghost',onClick:()=>lv==='iyon'?mount(app):levelMenu(app)},{label:'🔁 Tekrar',cls:'btn-good',onClick:()=>start(app,lv)}]});
  }
  function unmount(){S=null;}
  return {mount,unmount};
})();

