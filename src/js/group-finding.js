/* js/group-finding.js */
'use strict';
const GroupFinding=(()=>{
 const orbitalQuestions=[
 {s:'Na',z:11,p:3,g:'1A',c:'1s² 2s² 2p⁶ 3s¹',why:'En büyük n = 3 → 3. periyot. Son katman 3s¹ → 1A.'},
 {s:'Mg',z:12,p:3,g:'2A',c:'1s² 2s² 2p⁶ 3s²',why:'En büyük n = 3 → 3. periyot. 3s²’de 2 değerlik elektronu → 2A.'},
 {s:'Al',z:13,p:3,g:'3A',c:'1s² 2s² 2p⁶ 3s² 3p¹',why:'En büyük n = 3 → 3. periyot. 3s² + 3p¹: 2 + 1 = 3 → 3A.'},
 {s:'Cl',z:17,p:3,g:'7A',c:'1s² 2s² 2p⁶ 3s² 3p⁵',why:'En büyük n = 3 → 3. periyot. 3s² + 3p⁵: 2 + 5 = 7 → 7A.'},
 {s:'Ar',z:18,p:3,g:'8A',c:'1s² 2s² 2p⁶ 3s² 3p⁶',why:'En büyük n = 3 → 3. periyot. 3s² + 3p⁶: 2 + 6 = 8 → 8A.'},
 {s:'K',z:19,p:4,g:'1A',c:'1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹',why:'En büyük n = 4 → 4. periyot. Son katman 4s¹ → 1A.'},
 {s:'Ca',z:20,p:4,g:'2A',c:'1s² 2s² 2p⁶ 3s² 3p⁶ 4s²',why:'En büyük n = 4 → 4. periyot. Son katman 4s² → 2A.'},
 {s:'Sc',z:21,p:4,g:'3B',c:'1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹',why:'En büyük n = 4 → 4. periyot. d bloku: 4s² + 3d¹ → 2 + 1 = 3 → 3B.'},
 {s:'Fe',z:26,p:4,g:'8B',c:'1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶',why:'En büyük n = 4 → 4. periyot. 4s² + 3d⁶ → 2 + 6 = 8 → 8B.'},
 {s:'Cu',z:29,p:4,g:'1B',c:'1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰',why:'Cu’nun doğru temel hâl dizilimi 4s¹ 3d¹⁰ ile sonlanır. En büyük n = 4. 1 + 10 = 11 → 1B; 4. periyot.'}
 ];
 const periodQuestions=[
 {p:2,g:'1A',s:'Li',z:3,clue:'2. periyotta bulunan bir A grubu elementinin son katmanında 1 elektron vardır.',why:'A gruplarında son katmandaki s ve p elektronları toplanır. 1 değerlik elektronu → 1A. Bu element Li (Z = 3).'},
 {p:2,g:'2A',s:'Be',z:4,clue:'2. periyottaki bir A grubu elementinin valans orbital dizilimi 2s²’dir.',why:'2s², 2 değerlik elektronu içerir → 2A. Bu element Be (Z = 4).'},
 {p:2,g:'3A',s:'B',z:5,clue:'2. periyotta bulunan bir A grubu elementinin son katmanında 3 elektron vardır.',why:'3 değerlik elektronu → 3A. Bu element B (Z = 5).'},
 {p:2,g:'6A',s:'O',z:8,clue:'2. periyottaki bir A grubu elementinin valans orbital dizilimi 2s² 2p⁴’tür.',why:'2 + 4 = 6 değerlik elektronu → 6A. Bu element O (Z = 8).'},
 {p:2,g:'7A',s:'F',z:9,clue:'2. periyotta bulunan bir A grubu elementinin son katmanında 7 elektron vardır.',why:'7 değerlik elektronu → 7A. Bu element F (Z = 9).'},
 {p:3,g:'1A',s:'Na',z:11,clue:'3. periyottaki bir A grubu elementinin valans orbital dizilimi 3s¹’dir.',why:'Son katmanda 1 elektron → 1A. Bu element Na (Z = 11).'},
 {p:3,g:'4A',s:'Si',z:14,clue:'3. periyotta bulunan bir A grubu elementinin son katmanında 4 elektron vardır.',why:'4 değerlik elektronu → 4A. Bu element Si (Z = 14).'},
 {p:3,g:'5A',s:'P',z:15,clue:'3. periyottaki bir A grubu elementinin valans orbital dizilimi 3s² 3p³’tür.',why:'2 + 3 = 5 değerlik elektronu → 5A. Bu element P (Z = 15).'},
 {p:3,g:'8A',s:'Ar',z:18,clue:'3. periyottaki bir A grubu elementinin valans orbital dizilimi 3s² 3p⁶’dır.',why:'2 + 6 = 8 değerlik elektronu → 8A. Bu element Ar (Z = 18).'},
 {p:4,g:'2A',s:'Ca',z:20,clue:'4. periyotta bulunan bir A grubu elementinin son katmanında 2 elektron vardır.',why:'4. periyottaki bu A grubu elementi için 2 değerlik elektronu → 2A. Bu element Ca (Z = 20).'}
 ];
 const abQuestions=[
 {s:'N',z:7,p:2,g:'5A',given:'config',c:'1s² 2s² 2p³',opts:['3A','5B','7A'],pos:1,why:'Son katman 2. enerji düzeyidir. 2s² ve 2p³ orbitallerindeki valans elektronları toplamı 2 + 3 = 5 olduğundan grup 5A’dır (N, Z = 7).'},
 {s:'S',z:16,p:3,g:'6A',given:'proton',opts:['4A','6B','8A'],pos:3,why:'Nötr atomda 16 elektron vardır: 1s² 2s² 2p⁶ 3s² 3p⁴. Son katmanda 3s² + 3p⁴ → 2 + 4 = 6 değerlik elektronu bulunur → 6A (S).'},
 {s:'Ti',z:22,p:4,g:'4B',given:'config',c:'1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d²',opts:['2B','4A','2A'],pos:0,why:'Dizilim d orbitali ile bittiği için B grubundadır. 4s² + 3d² → 2 + 2 = 4 olduğundan grup 4B’dir (Ti, Z = 22).'},
 {s:'Mn',z:25,p:4,g:'7B',given:'proton',opts:['5B','7A','2B'],pos:2,why:'25 protonlu nötr atomun dizilimi 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁵ şeklindedir. 4s² + 3d⁵ → 2 + 5 = 7 → 7B (Mn).'},
 {s:'He',z:2,p:1,g:'8A',given:'config',c:'1s²',opts:['2A','2B','1A'],pos:1,why:'Helyum (Z = 2), 1s² dizilimine sahip olmasına rağmen 1. katmanı tam dolu bir soy gazdır; bu nedenle 2A değil 8A grubundadır.'},
 {s:'Cr',z:24,p:4,g:'6B',given:'proton',opts:['5B','6A','4B'],pos:3,why:'24 protonlu Cr atomunun temel hâl dizilimi istisna olarak 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵ şeklindedir. 4s¹ + 3d⁵ → 1 + 5 = 6 → 6B.'},
 {s:'Ni',z:28,p:4,g:'8B',given:'config',c:'1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁸',opts:['2B','8A','1B'],pos:2,why:'d blokunda ns + (n−1)d toplamı 8, 9 veya 10 ise element 8B grubundadır. 4s² + 3d⁸ → 2 + 8 = 10 → 8B (Ni, Z = 28).'},
 {s:'Br',z:35,p:4,g:'7A',given:'proton',opts:['5A','7B','1A'],pos:0,why:'35 protonlu nötr atomun dizilimi 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁵ şeklindedir. p blokunda son katman 4s² + 4p⁵ → 2 + 5 = 7 → 7A (Br).'},
 {s:'Si',z:14,p:3,g:'4A',given:'config',c:'1s² 2s² 2p⁶ 3s² 3p²',opts:['2A','4B','6A'],pos:3,why:'Son katman 3. enerji düzeyidir. 3s² + 3p² → 2 + 2 = 4 değerlik elektronu bulunduğundan grup 4A’dır (Si, Z = 14).'},
 {s:'Zn',z:30,p:4,g:'2B',given:'proton',opts:['2A','1B','8B'],pos:1,why:'30 protonlu nötr atomun dizilimi 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ şeklindedir. d blokunda 4s² + 3d¹⁰ → 2 + 10 = 12 olduğundan grup 2B’dir (Zn).'}
 ];

 let root=null,mode='lesson',kind='orbital',q=0,choice=-1,firstTryCorrect=0,missedThis=false,showInfo=false;
 const value=(a,k)=>k==='orbital'?`${a.p}. periyot · ${a.g}`:a.g;

 function options(a){
  if(kind==='ab'){const result=a.opts.slice();result.splice(a.pos,0,a.g);return result;}
  const good=value(a,kind);
  const groups=['1A','2A','3A','4A','5A','6A','7A','8A','1B','2B','3B','8B'];
  const alternatives=groups.filter(g=>g!==a.g).map(g=>kind==='orbital'?`${a.p}. periyot · ${g}`:g);
  if(kind==='orbital')alternatives.unshift(`${a.p===3?4:3}. periyot · ${a.g}`);
  const result=alternatives.slice(0,3);
  result.splice(q%4,0,good);
  return result;
 }

 function infoMarkup(){
  if(!showInfo) return '';
  return `<div class="gf-info-drawer" id="gf-info-panel">
   <div class="gf-info-grid">
    <div class="gf-info-card">
     <h3>📌 Temel Kural & Periyot</h3>
     <p>Önce nötr atomun temel hâl elektron dizilimini yaz (proton sayısı = elektron sayısı).</p>
     <p><b>Periyot:</b> Dizilimdeki en büyük ana enerji düzeyi (<b>n</b>) periyot numarasıdır. En son yazılan orbitaldeki sayı her zaman en büyük n değildir (örn. 4s² 3d⁶ → 4. periyot).</p>
     <p><b>Not:</b> Yalnız periyot verilirse grup bulunamaz; valans elektronu veya orbital bilgisi gerekir.</p>
    </div>
    <div class="gf-info-card">
     <h3>🔵 A Grupları (s ve p blokları)</h3>
     <p>Dizilim <b>s</b> veya <b>p</b> orbitali ile bitiyorsa <b>A grubundadır</b>. Son katmandaki s + p elektronlarını topla:</p>
     <div class="gf-rule-code">ns¹ → 1A · ns² → 2A · ns² np¹–⁶ → 3A–8A</div>
     <ul>
      <li><b>He istisnası (Z = 2):</b> 1s² → 1. periyot, <b>8A</b> grubu.</li>
      <li><b>Cl (Z = 17):</b> ... 3s² 3p⁵ → 2 + 5 = <b>7A</b> (3. periyot).</li>
      <li><b>Br (Z = 35):</b> ... 4s² 3d¹⁰ 4p⁵ → 4s² + 4p⁵ = <b>7A</b> (3d¹⁰ sayılmaz).</li>
     </ul>
    </div>
    <div class="gf-info-card gf-b-card">
     <h3>🟣 B Grupları (d bloku · Geçiş metalleri)</h3>
     <p>Dizilim <b>d</b> orbitali ile bitiyorsa <b>B grubundadır</b>. <b>ns + (n−1)d</b> elektronlarını topla:</p>
     <div class="gf-rule-code">3–7 → 3B–7B · 8, 9, 10 → 8B · 11 → 1B · 12 → 2B</div>
     <ul>
      <li><b>Sc (Z = 21):</b> ... 4s² 3d¹ → 2 + 1 = 3 → <b>3B</b></li>
      <li><b>Fe (Z = 26):</b> ... 4s² 3d⁶ → 2 + 6 = 8 → <b>8B</b> (Ni: 2 + 8 = 10 → <b>8B</b>)</li>
      <li><b>Zn (Z = 30):</b> ... 4s² 3d¹⁰ → 2 + 10 = 12 → <b>2B</b></li>
      <li><b>İstisnalar:</b> Cr (Z = 24): ... 4s¹ 3d⁵ → <b>6B</b> · Cu (Z = 29): ... 4s¹ 3d¹⁰ → <b>1B</b>.</li>
     </ul>
    </div>
   </div>
  </div>`;
 }

 function infoBtn(){
  return `<button type="button" class="btn btn-sm ${showInfo?'btn-primary':'btn-ghost'}" id="gf-info-toggle" aria-expanded="${showInfo}">${showInfo?'📘 Bilgiyi gizle':'📘 Konu Bilgisi (A & B Grupları)'}</button>`;
 }

 function nav(){
  return `<nav class="topic-back"><a class="btn btn-sm btn-ghost" href="#/menu">← Kimya menüsü</a><button type="button" class="btn btn-sm btn-ghost" id="gf-menu">← Grup Bulma</button>${infoBtn()}</nav>`;
 }

 function stemMarkup(a){
  if(kind==='orbital'){
   return `<div class="gf-stem-box">
    <span class="gf-stem-tag">Elektron Dizilimi</span>
    <p class="gf-config">${a.c}</p>
   </div>`;
  }
  if(kind==='ab'){
   if(a.given==='config'){
    return `<div class="gf-stem-box">
     <span class="gf-stem-tag">Elektron Dizilimi Verildi</span>
     <p class="gf-config">${a.c}</p>
    </div>`;
   }
   return `<div class="gf-stem-box">
    <span class="gf-stem-tag">Proton Sayısı Verildi</span>
    <div class="gf-proton-visual">
     <div class="gf-proton-badge" aria-hidden="true"><b>${a.z}</b><small>p⁺</small></div>
     <div class="gf-config">Proton sayısı (Z) = ${a.z}</div>
    </div>
   </div>`;
  }
  return `<div class="gf-stem-box">
   <span class="gf-stem-tag">Periyot ve Valans Bilgisi</span>
   <p class="gf-clue-text">${a.clue}</p>
  </div>`;
 }

 function home(){
  mode='lesson';q=0;choice=-1;
  root.innerHTML=`<section class="screen lesson-handout periodic-foy gf-lesson">
   <div class="gf-toolbar">
    <a class="btn btn-sm btn-ghost" href="#/menu">← Kimya menüsüne dön</a>
    ${infoBtn()}
   </div>
   <h1 class="screen-title">🧩 Grup Bulma</h1>
   <p class="sub">9. sınıf · A ve B grupları · Elektron dizilimi, proton sayısı ve periyot ilişkisi</p>
   ${infoMarkup()}
   <h2 style="margin-top:8px">Sıra sende · Test seç</h2>
   <div class="mode-pick sy-menu-compact">
    <button class="mode-card" data-gf-kind="ab"><h3>A ve B grupları (karma)</h3><p>10 soru · Elektron dizilimi ve proton sayısından grubu bul.</p></button>
    <button class="mode-card" data-gf-kind="orbital"><h3>Elektron dizilimine göre</h3><p>10 soru · Grup ve periyodu birlikte bul.</p></button>
    <button class="mode-card" data-gf-kind="period"><h3>Periyot ve ek bilgiye göre</h3><p>10 soru · Verilen valans bilgisinden grubu bul.</p></button>
   </div>
  </section>`;
  root.querySelector('#gf-info-toggle').onclick=()=>{showInfo=!showInfo;home();};
  root.querySelectorAll('[data-gf-kind]').forEach(b=>b.onclick=()=>{
   kind=b.dataset.gfKind;mode='quiz';q=0;choice=-1;firstTryCorrect=0;missedThis=false;showInfo=false;window.scrollTo(0,0);render();
  });
 }

 function render(){
  const list=kind==='orbital'?orbitalQuestions:kind==='ab'?abQuestions:periodQuestions;
  const a=list[q],answers=options(a),right=answers.indexOf(value(a,kind)),correct=choice===right;
  const title=kind==='orbital'?'Elektron dizilimi':kind==='ab'?'A ve B grupları':'Periyot ve ek bilgi';
  const sub=kind==='ab'?`Soru ${q+1} / ${list.length} · Nötr, temel hâl atomu · ${a.given==='config'?'Elektron dizilimi':'Proton sayısı'}`:`Soru ${q+1} / ${list.length} · Nötr, temel hâl atomu`;
  const prompt=kind==='orbital'?'Bu atomun grubu ve periyodu nedir?':kind==='ab'?(a.given==='config'?'Verilen elektron dizilimine göre bu atomun grubu nedir?':'Verilen proton sayısına göre bu nötr atomun grubu nedir?'):'Bu elementin grubu nedir?';
  const retry=kind==='ab'&&a.given==='proton'?'Yanlış cevap. Önce elektron dizilimini yazıp valans elektronlarını kontrol ederek tekrar dene.':'Yanlış cevap. Periyot ve valans elektronlarını kontrol ederek tekrar dene.';

  root.innerHTML=`<section class="screen lesson-handout periodic-foy gf-lesson">
   ${nav()}
   <h1 class="screen-title">Grup Bulma · ${title}</h1>
   <p class="muted" style="margin-top:0">${sub}</p>
   ${infoMarkup()}
   <article class="panel gf-quiz-panel">
    <h2 class="gf-quiz-prompt">${prompt}</h2>
    ${stemMarkup(a)}
    <div class="pp-choice-grid">${answers.map((answer,i)=>correct&&i!==right?'':`<button class="pp-choice ${correct?'pp-correct':''}" data-gf-choice="${i}" ${correct?'disabled':''}><b>${'ABCD'[i]}</b><span>${answer}</span></button>`).join('')}</div>
    <div aria-live="polite">${correct?`<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${a.why}</p></div><button class="btn btn-primary" id="gf-next">${q===list.length-1?'Tamamla':'Sonraki soru →'}</button>`:choice>=0?`<p class="pp-retry">${retry}</p>`:''}</div>
   </article>
  </section>`;

  root.querySelector('#gf-menu').onclick=()=>{showInfo=false;home();};
  root.querySelector('#gf-info-toggle').onclick=()=>{showInfo=!showInfo;render();};
  root.querySelectorAll('[data-gf-choice]').forEach(b=>b.onclick=()=>{
   const picked=Number(b.dataset.gfChoice);
   if(picked!==right){missedThis=true;if(typeof FX!=='undefined')FX.sfx.wrong();}
   else{if(!missedThis)firstTryCorrect++;if(typeof FX!=='undefined')FX.sfx.correct();}
   choice=picked;
   render();
  });
  if(correct)root.querySelector('#gf-next').onclick=()=>{
   if(q===list.length-1){
    if(typeof Game!=='undefined'&&Game.finishActivity){
     Game.finishActivity({activityId:'groupfinding',mode:kind,correct:firstTryCorrect,total:list.length,xp:40+firstTryCorrect*4,badge:firstTryCorrect===list.length?'groupMaster':null});
    }
    showInfo=false;
    home();
   }else{
    q++;choice=-1;missedThis=false;render();
   }
  };
 }

 return {mount(app){root=app;showInfo=false;home();},unmount(){root=null;}};
})();
