/* js/periodic-handout.js */
'use strict';
/* 9. sınıf: periyodik tabloyu tanıma ve elektron diziliminden yer bulma. */
const PeriodicHandout=(()=>{
  let root=null;
  const sourceBook='https://tymm.meb.gov.tr/kitap/39/kimya-9.sinif-ders-kitabi';
  const names='Hidrojen Helyum Lityum Berilyum Bor Karbon Azot Oksijen Flor Neon Sodyum Magnezyum Alüminyum Silisyum Fosfor Kükürt Klor Argon Potasyum Kalsiyum Skandiyum Titanyum Vanadyum Krom Mangan Demir Kobalt Nikel Bakır Çinko Galyum Germanyum Arsenik Selenyum Brom Kripton Rubidyum Stronsiyum İtriyum Zirkonyum Niyobyum Molibden Teknesyum Rutenyum Rodyum Paladyum Gümüş Kadmiyum İndiyum Kalay Antimon Tellür İyot Ksenon Sezyum Baryum Lantan Seryum Praseodim Neodim Prometyum Samaryum Evropiyum Gadolinyum Terbiyum Disprozyum Holmiyum Erbiyum Tulyum İterbiyum Lutesyum Hafniyum Tantal Tungsten Renyum Osmiyum İridyum Platin Altın Cıva Talyum Kurşun Bizmut Polonyum Astatin Radon Fransiyum Radyum Aktinyum Toryum Protaktinyum Uranyum Neptünyum Plütonyum Amerikyum Küriyum Berkelyum Kaliforniyum Aynştaynyum Fermiyum Mendelevyum Nobelyum Lavrensiyum Rutherfordiyum Dubniyum Seaborgiyum Bohriyum Hassiyum Meitneriyum Darmstadtiyum Röntgenyum Kopernikyum Nihonyum Flerovyum Moskovyum Livermoryum Tennessin Oganesson'.split(' ');
  const symbols='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
  const rows=[['H','He'],['Li','Be','B','C','N','O','F','Ne'],['Na','Mg','Al','Si','P','S','Cl','Ar'],symbols.slice(18,36),symbols.slice(36,54),['Cs','Ba','57–71',...symbols.slice(71,86)],['Fr','Ra','89–103',...symbols.slice(103,118)]];
  const semi=new Set([5,14,32,33,51,52,84,85,117]);
  const non=new Set([1,6,7,8,9,15,16,17,34,35,53]);
  const nobles=new Set([2,10,18,36,54,86,118]);
  const categories={metal:{name:'Metal',color:'#c7d2fe'},ametal:{name:'Ametal',color:'#bbf7d0'},yarimetal:{name:'Yarı metal',color:'#fde68a'},soygaz:{name:'Soy gaz',color:'#a5f3fc'}};
  const elements=symbols.map((sym,i)=>({sym,z:i+1,name:names[i],cat:nobles.has(i+1)?'soygaz':semi.has(i+1)?'yarimetal':non.has(i+1)?'ametal':'metal'}));
  rows.forEach((row,p)=>row.forEach((sym,i)=>{const e=elements.find(e=>e.sym===sym);if(e){e.period=p+1;e.col=p===0?(i===0?1:18):p<3?(i<2?i+1:i+11):i+1;}}));
  elements.filter(e=>e.z>=57&&e.z<=71).forEach((e,i)=>{e.period=6;e.f=true;e.fcol=i+3;});
  elements.filter(e=>e.z>=89&&e.z<=103).forEach((e,i)=>{e.period=7;e.f=true;e.fcol=i+3;});
  const families={1:'Alkali metaller',2:'Toprak alkali metaller',13:'Toprak metalleri',14:'Karbon grubu',15:'Azot grubu',16:'Oksijen grubu (Kalkojenler)',17:'Halojenler',18:'Soy gazlar'};
  function family(e){if(e.z===1)return '1A / 1. grup; hidrojen alkali metal değildir';if(e.f)return e.z<=71?'Lantanitler':'Aktinitler';return families[e.col]||(e.col>=3&&e.col<=12?'Geçiş metalleri (d bloku)':'');}
  function table(){
    const cell=e=>`<button type="button" class="pf-element" data-element="${e.z}" data-cat="${e.cat}" data-col="${e.col||0}" style="grid-column:${(e.f?e.fcol:e.col)+1};grid-row:${e.f?(e.z<=71?10:11):e.period+2};--el-color:${categories[e.cat].color}" title="${e.z} · ${e.name} · ${categories[e.cat].name}" aria-label="${e.name}, atom numarası ${e.z}"><small>${e.z}</small><b>${e.sym}</b><span>${e.name}</span></button>`;
    return `<div class="pf-table-scroll"><div class="pf-table" aria-label="Grupları ve element sınıfları belirtilmiş periyodik tablo">
      <span class="pf-corner" style="grid-column:1;grid-row:2">Periyot ↓</span>
      ${Array.from({length:18},(_,i)=>`<div class="pf-group" style="grid-column:${i+2};grid-row:2"><b>${i+1}</b><small>${groupLabel(i+1)}</small></div>`).join('')}
      ${[1,2,13,14,15,16,17,18].map(c=>`<div class="pf-family" style="grid-column:${c+1};grid-row:1">${families[c]}</div>`).join('')}
      <div class="pf-family" style="grid-column:4 / 14;grid-row:1">3–12. gruplar · Geçiş metalleri</div>
      ${Array.from({length:7},(_,i)=>`<b class="pf-period" style="grid-column:1;grid-row:${i+3}">${i+1}</b>`).join('')}
      ${elements.filter(e=>!e.f).map(cell).join('')}
      <div class="pf-gap" style="grid-column:4;grid-row:8">57–71 ↓</div><div class="pf-gap" style="grid-column:4;grid-row:9">89–103 ↓</div>
      <b class="pf-series" style="grid-column:1 / 4;grid-row:10">Lantanitler</b><b class="pf-series" style="grid-column:1 / 4;grid-row:11">Aktinitler</b>
      ${elements.filter(e=>e.f).map(cell).join('')}
    </div></div>`;
  }
  const familiesTable=()=>`<table class="pf-data"><thead><tr><th>A grubu</th><th>Grup adı</th><th>Hatırlayalım</th></tr></thead><tbody>${[[1,'1A','Alkali metaller','Li, Na, K…; hidrojen bu metal ailesine dahil değildir.'],[2,'2A','Toprak alkali metaller','Be, Mg, Ca…; tamamı metaldir.'],[13,'3A','Toprak metalleri','B yarı metaldir; Al metaldir.'],[14,'4A','Karbon grubu','C ametal, Si yarı metal örneğidir.'],[15,'5A','Azot grubu','N ve P ametaldir.'],[16,'6A','Oksijen grubu / Kalkojenler','O ve S ametaldir.'],[17,'7A','Halojenler','F, Cl, Br, I…'],[18,'8A','Soy gazlar','He, Ne, Ar…; He’nin son katmanında 2 elektron vardır.']].map(r=>`<tr><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table>`;
  const intro=()=>`<h2>1. Periyodik tabloyu tanıyoruz</h2><h3>Periyodik tablonun kısa gelişimi</h3><p>Johann Döbereiner · John Newlands · Julius Lothar Meyer</p><p><b>Dimitri Mendeleyev (1869):</b> Elementleri atom kütleleri ve benzer kimyasal özelliklerine göre düzenledi. Keşfedilmemiş elementler için boşluk bıraktı ve özelliklerini öngördü.</p><p><b>Henry Moseley (1913):</b> Elementlerin doğru sıralama ölçütünün atom numarası olduğunu gösterdi. Böylece modern periyodik tablonun artan atom numarasına göre düzenlenmesinin temeli oluştu.</p><p>Atom kütlesine göre düzen → atom numarasına göre modern tablo. Yeni keşiflerle tablo 118 elemente ulaştı.</p><div class="pf-notes"><p><b>Modern periyodik tabloda</b> elementler artan atom numarasına göre sıralanır. Yatay sıralara <b>periyot</b>, dikey sütunlara <b>grup</b> denir. Tabloda <b>7 periyot ve 18 grup</b> vardır.</p><p>Aynı gruptaki elementler genellikle benzer kimyasal özellikler gösterir. Grup ailesi ile metal/ametal sınıfı aynı kavram değildir: Örneğin 3A’da bor yarı metal, alüminyum metaldir.</p></div>
    <div class="pf-legend">${Object.entries(categories).map(([key,c])=>`<button type="button" class="btn btn-sm" data-pf-filter="${key}" style="--legend:${c.color}" aria-pressed="false"><i></i>${c.name}</button>`).join('')}<button type="button" class="btn btn-sm btn-ghost" data-pf-filter="all">Tümünü göster</button></div>
    <p class="help pf-no-print">Elemente dokun: adı, periyodu, grubu ve sınıfı aşağıda açılır. Tabloyu küçük ekranda yatay kaydırabilirsin.</p>${table()}<div id="pf-element-info" class="pf-element-info" aria-live="polite">Bir element seç.</div>
    <p class="help">Lantanitler 6., aktinitler 7. periyodun parçasıdır; sayfaya sığması için altta gösterilir. Po, At ve Ts bu tabloda yarı metal olarak gösterilir.</p>
    ${groups()}${observations()}<h2>3. Grupları ve özelliklerini tanıyoruz</h2><h3>Elementleri sınıflandıralım</h3><div class="pf-four"><article><h4>Metaller</h4><p>Çoğu parlaktır, ısı ve elektriği iyi iletir; tel ve levha hâline getirilebilir. Na, Mg, Al, Fe örnektir.</p></article><article><h4>Ametaller</h4><p>Çoğu ısı ve elektriği iyi iletmez; katı olanları genellikle kırılgandır. H, C, N, O, S, Cl örnektir.</p></article><article><h4>Yarı metaller</h4><p>Bazı özellikleri metallere, bazıları ametallere benzer. Yarı iletkenlikleri önemlidir. B, Si, Ge, As örnektir.</p></article><article><h4>Soy gazlar</h4><p>8A grubunda yer alırlar. He’nin değerlik katmanı 2, Ne ve Ar’ınki 8 elektronla doludur; tepkimeye girme eğilimleri düşüktür.</p></article></div>
    <h3>A grupları</h3>${familiesTable()}<h3>B grupları</h3><p><b>3B, 4B, 5B, 6B, 7B, 8B, 1B ve 2B:</b> Geçiş metalleri olarak adlandırılır. Fe, Co ve Ni 8B grubundadır; Cu 1B, Zn 2B grubundadır.</p><p><b>Bloklar:</b> s bloku 1A ve 2A gruplarını ve He’yi; p bloku He dışındaki 3A–8A gruplarını; d bloku B gruplarını; f bloku altta gösterilen iç geçiş elementlerini kapsar.</p>`;
  function worked(z){const e=ELEMENTS[z-1];return `<tr><td>${e.sym} (${e.z})</td><td class="fml">${ChemX.confHTML(ChemX.conf(z))}</td><td><button type="button" class="pf-reveal-answer" data-pf-answer="${e.period}" aria-label="${e.sym} periyot cevabını aç" aria-expanded="false"></button></td><td><button type="button" class="pf-reveal-answer" data-pf-answer="${groupLabel(e.col)} / ${e.col}. grup" aria-label="${e.sym} grup cevabını aç" aria-expanded="false"></button></td></tr>`;}
  const observations=()=>`<h3>Elektron diziliminden periyodik tablodaki yere</h3><p>Elementlerin atom numaralarını, elektron dizilimlerini ve tablodaki yerlerini birlikte inceleyelim.</p><table class="pf-data"><thead><tr><th>Element</th><th>Atom numarası</th><th>Elektron dizilimi</th><th>Periyodik tablodaki yeri</th></tr></thead><tbody>${[3,4,6,34,21,26,27,28,29,30].map(z=>{const e=ELEMENTS[z-1],conf=ChemX.conf(z);return `<tr><td>${e.sym}</td><td>${z}</td><td>${ChemX.confHTML(conf)}</td><td>${e.period}. periyot ${groupLabel(e.col)} grubu</td></tr>`;}).join('')}</tbody></table>`;
  const valenceIntro=()=>`<p><span class="pf-definition-term">Valans elektronları;</span> atomların en dış temel enerji kabuğundaki elektronlardır.</p><p><span class="pf-definition-term">Valans orbitalleri;</span> valans elektronlarının yer aldığı orbitallerdir.</p>
    <h3 class="pf-rule-title">Periyot ve grup nasıl bulunur?</h3><div class="pf-notes"><p>Önce nötr atomun temel hâl elektron dizilimini yaz. Nötr atomda elektron sayısı atom numarasına eşittir.</p><p>Dizilimdeki valans orbitallerini bul. En büyük ana enerji düzeyi (n), periyot numarasıdır. Örneğin 3s² 3p⁵ içeren Cl, 3. periyottadır.</p></div><div class="pf-four"><article><h3 class="pf-rule-title">s ve p blokları: A grupları</h3><p>Son katmandaki s ve p valans elektronlarını topla. Bulduğun değer A grup numarasıdır.</p><p>ns¹ → 1A; ns² → 2A<br>ns² np¹ → 3A … ns² np⁶ → 8A.</p></article><article><h3 class="pf-rule-title">d bloku: B grupları</h3><p>ns + (n−1)d elektronlarını topla. Örneğin Fe: 4s² + 3d⁶ → 2 + 6 = 8.</p><p>Toplam 3–7 ise 3B–7B.<br>Toplam 8, 9 veya 10 ise 8B.<br>Toplam 11 ise 1B.<br>Toplam 12 ise 2B.</p></article></div>
    <div class="pf-four"><article><h4>Mg (Z = 12) · s bloku</h4><p>1s² 2s² 2p⁶ <b>3s²</b><br>Valans orbitali: 3s.<br>Valans elektronu: <b>2</b>.<br>En büyük n = <b>3</b> → 3. periyot.<br>Son katmanda yalnız 3s orbitali doludur → <b>2A / 2. grup</b>.</p></article><article><h4>Cl (Z = 17) · A grubu</h4><p>1s² 2s² 2p⁶ <b>3s² 3p⁵</b><br>Valans orbitalleri: 3s ve 3p.<br>Valans elektronu: 2 + 5 = <b>7</b>.<br>En büyük n = <b>3</b> → 3. periyot.<br>7 valans elektronu → <b>7A / 17. grup</b>.</p></article><article><h4>Fe (Z = 26) · B grubu</h4><p>1s² 2s² 2p⁶ 3s² 3p⁶ <b>4s² 3d⁶</b><br>Hesaba katılan orbitaller: 4s ve 3d.<br>Valans elektronu: 2 + 6 = <b>8</b>.<br>En büyük n = <b>4</b> → 4. periyot.<br>Toplam 8 → <b>8B / 8. grup</b>.</p></article></div>`;
  const groups=()=>`<h2>2. Grup numarası buluyoruz</h2>${valenceIntro()}<h3>Ek bilgiler ve istisnalar</h3><p><b>Orbital ile elektron aynı şey değildir:</b> s türünde 1, p türünde 3 orbital vardır. Her orbital en fazla 2 elektron alır. Grup hesabında orbital sayısını değil, ilgili orbitallerdeki elektronları toplarız.</p><p>1A ve 2A modern 1 ve 2. gruplardır. 3A–8A için A numarasına 10 eklenir: örneğin 7A = 17. grup.</p><p>8B modern 8, 9 ve 10. grupları kapsar. 1B = 11. grup; 2B = 12. grup.</p><p>Helyum: 1s² olmasına rağmen 2A değil, 8A / 18. gruptadır.</p><p>Cr: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵ → 1 + 5 = 6 → 6B.<br>Cu: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰ → 1 + 10 = 11 → 1B. İstisna temel hâl dizilimlerini kullan.</p><h3>Birlikte inceleyelim</h3><table class="pf-data"><thead><tr><th>Element (Z)</th><th>Elektron dizilimi</th><th>Periyot</th><th>Grup</th></tr></thead><tbody>${[2,11,12,13,17,18,24,26,28,29,30].map(worked).join('')}</tbody></table>
    <h3>Örüntüden kurala ulaşalım</h3><p>Li: 1s² 2s¹ → 2. periyot, 1A. Na: 1s² 2s² 2p⁶ 3s¹ → 3. periyot, 1A. K: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ → 4. periyot, 1A. <b>Ortak özellikleri nedir?</b> Son katmanları ns¹’dir; bu yüzden aynı gruptadırlar.</p>
    <h3>Sıra sende</h3><div id="pf-practice"></div>`;
  const practiceQuestions=[7,14,20,27,29,2];
  function startPractice(){
    const box=$('#pf-practice',root);if(!box)return;
    let current=0;
    const normalize=s=>s.normalize('NFKC').toUpperCase().replace(/[^A-Z0-9]/g,'');
    function show(){
      if(current===practiceQuestions.length){box.innerHTML='<p><b>Tebrikler! Soruları tamamladın.</b></p><button type="button" class="btn btn-primary" id="pf-practice-again">Yeniden başla</button>';$('#pf-practice-again',box).onclick=()=>{current=0;show();};return;}
      const z=practiceQuestions[current],e=ELEMENTS[z-1];
      box.innerHTML=`<p>${current+1} / ${practiceQuestions.length}</p><form id="pf-practice-form"><h4>${e.sym} (Z = ${z})</h4><div class="pf-practice-fields"><label>Elektron dizilimi<input name="configuration" required autocomplete="off" aria-label="Elektron dizilimi"></label><label>Periyot<input name="period" type="number" min="1" max="7" required aria-label="Periyot"></label><label>Grup<input name="group" required autocomplete="off" placeholder="Örn. 1A" aria-label="Grup"></label></div><button class="btn btn-primary" type="submit">Cevapla</button><p id="pf-practice-feedback" role="status"></p></form>`;
      $('#pf-practice-form',box).onsubmit=event=>{
        event.preventDefault();const form=event.currentTarget;
        const conf=ChemX.conf(z),strip=html=>html.replace(/<[^>]*>/g,'');
        const configurations=[ChemX.confHTML(conf),ChemX.shortHTML(conf)].map(x=>normalize(strip(x)));
        const group=normalize(form.elements.group.value.replace(/grup|grubu/gi,''));
        const correct=configurations.includes(normalize(form.elements.configuration.value))&&+form.elements.period.value===e.period&&[normalize(groupLabel(e.col)),String(e.col)].includes(group);
        const feedback=$('#pf-practice-feedback',box);
        if(!correct){feedback.textContent='Yanıtını kontrol et ve tekrar dene.';return;}
        feedback.innerHTML='<b>Tebrikler! Doğru cevap.</b>';form.querySelectorAll('input,button').forEach(x=>x.disabled=true);
        const next=document.createElement('button');next.type='button';next.className='btn btn-primary';next.textContent=current+1===practiceQuestions.length?'Tamamla':'Sonraki soru';next.onclick=()=>{current++;show();};box.appendChild(next);
      };
    }
    show();
  }
  const sources=()=>'';
  function mount(app){root=app;menu();}
  function menu(){root.innerHTML=`<section class="screen"><h1 class="screen-title">🧩 Periyodik Tablo</h1><p class="sub">9. Sınıf · Atomdan Periyodik Tabloya</p><div class="mode-pick sy-menu-compact"><button class="mode-card" data-pf-page="intro"><div class="mi">🎨</div><h4>Periyodik tabloyu tanıyoruz</h4><p>Renkli tablo, element sınıfları ve grup aileleri.</p></button><a class="mode-card" href="#/grup"><div class="mi">🎯</div><h4>Yer bulma etkinliği</h4><p>İpucundan yola çık, elementi tablodaki yerine yerleştir.</p></a></div><button class="btn btn-primary" data-pf-page="all" style="margin-top:20px">📄 Konu anlatımının tamamını aç</button>${window.DERSBAZ_PERIODIC_PDF?` <a class="btn btn-ghost" href="${window.DERSBAZ_PERIODIC_PDF}" download="Dersbaz_9_Sinif_Periyodik_Tablo_Foyu.pdf">⬇ PDF konu anlatımını indir</a>`:''}</section>`;bindPages();}
  function bindPages(){$$('[data-pf-page]',root).forEach(b=>b.onclick=()=>render(b.dataset.pfPage));}
  function render(page){root.innerHTML=`<section class="screen periodic-foy lesson-handout" data-handout-key="${page}"><nav class="topic-back pf-no-print"><button class="btn btn-sm btn-ghost" id="pf-back">← Periyodik Tablo menüsüne dön</button><button class="btn btn-sm btn-primary" id="pf-print">🖨 Sayfayı yazdır / PDF kaydet</button></nav><header class="pf-title"><p>9. SINIF KİMYA</p><h1>Periyodik tabloda yer bulma</h1></header>${page==='intro'||page==='all'?intro():''}${page==='groups'?groups():''}${sources()}</section>`;
    const ruleNotes=$('#pf-teacher-rules',root);
    if(ruleNotes){try{ruleNotes.value=localStorage.getItem('dersbaz-periodic-teacher-rules')||'';}catch(_){}ruleNotes.oninput=()=>{try{localStorage.setItem('dersbaz-periodic-teacher-rules',ruleNotes.value);}catch(_){}};}
    $$('[data-pf-answer]',root).forEach(button=>button.onclick=()=>{
      button.textContent=button.dataset.pfAnswer;
      button.setAttribute('aria-expanded','true');
      button.setAttribute('aria-label',button.getAttribute('aria-label').replace(' cevabını aç','')+': '+button.dataset.pfAnswer);
    });
    startPractice();
    $('#pf-back',root).onclick=menu;$('#pf-print',root).onclick=()=>window.print();
    $$('[data-pf-filter]',root).forEach(b=>b.onclick=()=>{const cat=b.dataset.pfFilter;$$('.pf-element',root).forEach(cell=>cell.classList.toggle('pf-dim',cat!=='all'&&cell.dataset.cat!==cat));$$('[data-pf-filter]',root).forEach(x=>x.setAttribute('aria-pressed',String(x===b&&cat!=='all')));});
    $$('[data-element]',root).forEach(b=>b.onclick=()=>{const e=elements[+b.dataset.element-1];$('#pf-element-info',root).innerHTML=`<b>${e.name} (${e.sym}) · Z = ${e.z}</b><br>${e.period}. periyot · ${e.col?groupLabel(e.col)+' / '+e.col+'. grup':'f bloku'} · ${categories[e.cat].name}<br>${family(e)}${e.z<=36?`<br>Elektron dizilimi: ${ChemX.confHTML(ChemX.conf(e.z))}`:''}`;});
  }
  function unmount(){root=null;}
  return {mount,unmount};
})();

