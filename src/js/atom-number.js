/* js/atom-number.js */
'use strict';
const AtomNumberLesson=(()=>{
 const atoms=[
 {s:'He',name:'Helyum',z:2,shells:[2],orbitals:[['1s',2]]},
 {s:'C',name:'Karbon',z:6,shells:[2,4],orbitals:[['1s',2],['2s',2],['2p',2]]},
 {s:'O',name:'Oksijen',z:8,shells:[2,6],orbitals:[['1s',2],['2s',2],['2p',4]]},
 {s:'Ne',name:'Neon',z:10,shells:[2,8],orbitals:[['1s',2],['2s',2],['2p',6]]},
 {s:'Na',name:'Sodyum',z:11,shells:[2,8,1],orbitals:[['1s',2],['2s',2],['2p',6],['3s',1]]},
 {s:'Mg',name:'Magnezyum',z:12,shells:[2,8,2],orbitals:[['1s',2],['2s',2],['2p',6],['3s',2]]},
 {s:'Al',name:'Alüminyum',z:13,shells:[2,8,3],orbitals:[['1s',2],['2s',2],['2p',6],['3s',2],['3p',1]]},
 {s:'Cl',name:'Klor',z:17,shells:[2,8,7],orbitals:[['1s',2],['2s',2],['2p',6],['3s',2],['3p',5]]},
 {s:'Ar',name:'Argon',z:18,shells:[2,8,8],orbitals:[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6]]},
 {s:'Ca',name:'Kalsiyum',z:20,shells:[2,8,8,2],orbitals:[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2]]}
 ];
 let root=null,kind='orbital',sample=4,reveal=0,mode='lesson',question=0,correct=false,feedback='';
 const layout=a=>kind==='orbital'?a.orbitals.map(([o,e])=>`${o}<sup>${e}</sup>`).join(' '):a.shells.join(' – ');
 const parts=a=>kind==='orbital'?a.orbitals.map(x=>x[1]):a.shells;
 const lessonScript=()=>kind==='orbital'
  ?'Atom numarası nedir? Atom numarası çekirdekteki proton sayısıdır. Nötr atomda proton ve elektron sayıları eşittir. Bu yüzden nötr atomun toplam elektron sayısı bize atom numarasını verir. Elektron diziliminden nasıl buluruz? Bir s, iki s, iki p gibi ifadelerin sağ üstündeki elektron sayılarını topla. Başta yazan bir, iki, üç gibi enerji düzeyi sayılarını toplama.'
  :'Atom numarası nedir? Atom numarası çekirdekteki proton sayısıdır. Nötr atomda proton ve elektron sayıları eşittir. Bu yüzden nötr atomun toplam elektron sayısı bize atom numarasını verir. Katman dağılımından nasıl buluruz? Her katmandaki elektron sayısını topla. Örneğin iki, sekiz, bir gösteriminde birinci katmanda iki, ikinci katmanda sekiz, üçüncü katmanda bir elektron vardır.';
 const exampleScript=a=>{
  const desc=kind==='orbital'?a.orbitals.map(([o,e])=>`${o[0]} ${o[1]} ${e}`).join(', '):a.shells.join(', ');
  return `${a.name} atomunu inceleyelim. ${kind==='orbital'?'Elektron dizilimi':'Katman dağılımı'}: ${desc}. Elektron sayılarını toplayalım: ${parts(a).join(' artı ')} eşittir ${a.z} elektron. Nötr atomda elektron sayısı proton sayısına eşit olduğundan atom numarası ${a.z} olur.`;
 };
 function syncVoiceButtons(){
  if(!root||typeof FX==='undefined'||!FX.isNarrating)return;
  const b1=root.querySelector('#an-listen');
  if(b1){const on=FX.isNarrating('an-lesson-'+kind);b1.textContent=on?'⏹ Sesli anlatımı durdur':'🔊 Sesli anlat';b1.setAttribute('aria-pressed',String(on));b1.classList.toggle('btn-danger',on);b1.classList.toggle('btn-gold',!on);}
  const b2=root.querySelector('#an-listen-ex');
  if(b2){const on=FX.isNarrating('an-example');b2.textContent=on?'⏹ Durdur':'🔊 Örneği sesli anlat';b2.setAttribute('aria-pressed',String(on));}
 }
 function bohr(a,show){return `<svg class="an-bohr" viewBox="0 0 300 300" role="img" aria-label="${a.shells.join(', ')} elektronlu katman modeli"><circle cx="150" cy="150" r="22" fill="#002395"/><text x="150" y="156" text-anchor="middle" fill="white" font-size="17">${show?a.z+'p⁺':'?'}</text>${a.shells.map((count,k)=>{const radius=45+k*27;return `<circle cx="150" cy="150" r="${radius}" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`+Array.from({length:count},(_,i)=>{const theta=i/count*2*Math.PI-Math.PI/2;return `<circle cx="${150+radius*Math.cos(theta)}" cy="${150+radius*Math.sin(theta)}" r="4" fill="#e02020"/>`;}).join('');}).join('')}</svg>`;}
 function representation(a,show){return `<div class="an-representation"><p class="an-config">${layout(a)}</p>${kind==='bohr'?bohr(a,show):'<p>Üstteki sayılar, her alt kabuktaki elektron sayısını gösterir.</p>'}</div>`;}
 function render(){if(!root)return;if(kind==='bohr')mode='lesson';const a=atoms[mode==='quiz'?question:sample];root.innerHTML=`<section class="screen lesson-handout periodic-foy an-lesson"><nav class="topic-back"><a class="btn btn-ghost" href="#/menu">← Kimya menüsüne dön</a></nav><h1 class="screen-title">Atom Numarası Bulma</h1><p>9. sınıf · Nötr atomun elektron düzeninden atom numarasına</p><div class="topic-back" role="group" aria-label="Gösterim seç"><button class="btn ${kind==='orbital'?'btn-primary':'btn-ghost'}" data-an-kind="orbital">Orbital dizilimi</button><button class="btn ${kind==='bohr'?'btn-primary':'btn-ghost'}" data-an-kind="bohr">Bohr · 2–8 katman dağılımı</button></div>${kind==='orbital'?`<div class="topic-back"><button class="btn ${mode==='lesson'?'btn-primary':'btn-ghost'}" id="an-lesson">Konu anlatımı ve örnekler</button><button class="btn ${mode==='quiz'?'btn-primary':'btn-ghost'}" id="an-quiz">Sıra sende · 10 soru</button></div>`:''}${mode==='lesson'?`
 <div class="pf-notes"><h2>Atom numarası nedir?</h2><p><b>Atom numarası (Z), çekirdekteki proton sayısıdır.</b> Nötr atomda proton ve elektron sayıları eşittir. Bu yüzden nötr atomun toplam elektron sayısı bize atom numarasını verir.</p><p><b>Nötr atom için: Z = proton sayısı = toplam elektron sayısı.</b></p></div>
 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:14px 0 4px"><h2 style="margin:0">${kind==='orbital'?'Elektron diziliminden nasıl buluruz?':'Katman dağılımından nasıl buluruz?'}</h2><button type="button" class="btn btn-sm btn-gold" id="an-listen" aria-pressed="false">🔊 Sesli anlat</button></div>
 <p>${kind==='orbital'?'1s, 2s, 2p gibi ifadelerin sağ üstündeki elektron sayılarını topla. Başta yazan 1, 2, 3 gibi enerji düzeyi sayılarını toplama.':'Her katmandaki elektron sayısını topla. Örneğin 2–8–1 gösteriminde birinci katmanda 2, ikinci katmanda 8, üçüncü katmanda 1 elektron vardır.'}</p>
 <label for="an-sample"><b>Birlikte inceleyelim</b></label><select class="inp" id="an-sample">${atoms.map((x,i)=>`<option value="${i}" ${i===sample?'selected':''}>${x.name} (${x.s})</option>`).join('')}</select><article class="panel">${representation(a,reveal>=3)}<div aria-live="polite">${reveal>=1?`<p class="cc-step"><b>1. Elektronları say:</b> ${parts(a).join(' + ')} = ${a.z} elektron.</p>`:''}${reveal>=2?`<p class="cc-step"><b>2. Nötr atomu hatırla:</b> Elektron sayısı = proton sayısı = ${a.z}.</p>`:''}${reveal>=3?`<p class="cc-step"><b>3. Sonuç:</b> Z = ${a.z}. Bu element ${a.name} (${a.s}).</p>`:''}</div><div class="topic-back" style="margin-top:10px"><button class="btn btn-primary" id="an-step" ${reveal>=3?'disabled':''}>${reveal?'Sonraki adımı göster':'Çözümü adım adım aç'}</button><button class="btn btn-ghost" id="an-hide">Çözümü kapat</button><button type="button" class="btn btn-ghost" id="an-listen-ex" aria-pressed="false">🔊 Örneği sesli anlat</button></div></article><p class="help">Bu etkinlikteki bütün tanecikler nötr atomdur. İyonlarda elektron sayısı tek başına atom numarasını vermez. Bohr çizimi, ilk 20 element için basitleştirilmiş katman modelidir.</p>`:`<article class="panel"><h2>Soru ${question+1} / 10</h2><p>Aşağıdaki elektron düzenine sahip <b>nötr atomun atom numarası</b> kaçtır?</p>${representation(a,correct)}${correct?`<div class="pp-celebration" role="status"><h2>🎉 Tebrikler!</h2><p>${parts(a).join(' + ')} = ${a.z} elektron. Nötr atom için <b>Z = ${a.z}</b>.</p></div><button class="btn btn-primary" id="an-next">${question===9?'Tamamla':'Sonraki soru →'}</button>`:`<form id="an-answer-form"><label for="an-answer">Atom numarası (Z)</label><input class="inp" id="an-answer" type="text" inputmode="numeric" autocomplete="off" maxlength="3" required><button class="btn btn-primary" type="submit">Cevabı kontrol et</button></form><p role="status" class="pp-retry">${feedback}</p>`}</article>`}</section>`;
 root.querySelectorAll('[data-an-kind]').forEach(b=>b.onclick=()=>{if(typeof FX!=='undefined'&&FX.stopNarration)FX.stopNarration();kind=b.dataset.anKind;if(kind==='bohr')mode='lesson';reveal=0;correct=false;feedback='';render();});const lBtn=root.querySelector('#an-lesson');if(lBtn)lBtn.onclick=()=>{if(typeof FX!=='undefined'&&FX.stopNarration)FX.stopNarration();mode='lesson';reveal=0;render();};const qBtn=root.querySelector('#an-quiz');if(qBtn)qBtn.onclick=()=>{if(typeof FX!=='undefined'&&FX.stopNarration)FX.stopNarration();mode='quiz';question=0;correct=false;feedback='';render();};
 if(mode==='lesson'){
  const listenBtn=root.querySelector('#an-listen');
  if(listenBtn)listenBtn.onclick=()=>{
   if(typeof FX==='undefined'||!FX.narrate)return;
   const src=(window.DERSBAZ_AN_AUDIO&&window.DERSBAZ_AN_AUDIO[kind])||`assets/an-${kind}.mp3`;
   FX.narrate({src,text:lessonScript(),key:'an-lesson-'+kind,onEnd:syncVoiceButtons});
   syncVoiceButtons();
  };
  const exBtn=root.querySelector('#an-listen-ex');
  if(exBtn)exBtn.onclick=()=>{
   if(typeof FX==='undefined'||!FX.narrate)return;
   FX.narrate({text:exampleScript(a),key:'an-example',onEnd:syncVoiceButtons});
   syncVoiceButtons();
  };
  root.querySelector('#an-sample').onchange=e=>{if(typeof FX!=='undefined'&&FX.stopNarration)FX.stopNarration();sample=Number(e.target.value);reveal=0;render();};
  root.querySelector('#an-step').onclick=()=>{reveal=Math.min(3,reveal+1);render();};
  root.querySelector('#an-hide').onclick=()=>{reveal=0;render();};
  syncVoiceButtons();
 }
 else if(correct)root.querySelector('#an-next').onclick=()=>{if(question===9){if(typeof Game!=='undefined'&&Game.finishActivity)Game.finishActivity({activityId:'atomnumber',mode:kind,correct:10,total:10,xp:60,badge:'atomNumMaster'});mode='lesson';reveal=0;}else question++;correct=false;feedback='';render();};
 else root.querySelector('#an-answer-form').onsubmit=e=>{e.preventDefault();const answer=root.querySelector('#an-answer').value.trim();if(!/^[0-9]+$/.test(answer)){feedback='Atom numarasını rakamlarla yaz.';}else if(Number(answer)===a.z){correct=true;feedback='';if(typeof FX!=='undefined')FX.sfx.correct();}else{feedback='Yanlış cevap. Elektron sayılarını toplayıp tekrar dene.';if(typeof FX!=='undefined')FX.sfx.wrong();}render();if(!correct)root.querySelector('#an-answer').focus();};
 }
 return {mount(app){root=app;kind='orbital';sample=4;reveal=0;mode='lesson';question=0;correct=false;feedback='';render();},unmount(){if(typeof FX!=='undefined'&&FX.stopNarration)FX.stopNarration();root=null;}};
})();
