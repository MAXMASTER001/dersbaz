/* js/gas-laws.js */
const GasHeat={
 stops:[[150,[255,241,242]],[300,[255,190,190]],[400,[255,116,116]],[500,[230,45,45]],[600,[160,0,0]]],
 color(temperature){const t=Math.max(150,Math.min(600,Number(temperature)||150));for(let i=1;i<this.stops.length;i++){const [hi,b]=this.stops[i],[lo,a]=this.stops[i-1];if(t<=hi){const ratio=(t-lo)/(hi-lo);return 'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*ratio)).join(',')+')';}}return 'rgb(160,0,0)';},
 ink(t){return t>=450?'#ffffff':'#002395';},
 legend(){return `<div class="gas-heat-legend" aria-label="Sıcaklık renk ölçeği">${this.stops.map(([t])=>`<span style="background:${this.color(t)};color:${this.ink(t)}">${t} K</span>`).join('')}</div><p class="help">Açık renk → düşük sıcaklık; koyu kırmızı → yüksek sıcaklık. Renk, sıcaklığı temsil eder; gazın gerçek rengi değildir.</p>`;}
};

'use strict';

/* Sayılı gaz değişkeni cetvelleri: etiketler kaydırıcıyla aynı ölçektedir. */
const GasScale={
 attach(root,id,values,label){
  const input=root.querySelector('#'+id);if(!input)return;
  const scale=document.createElement('div');scale.className='gas-number-scale';scale.setAttribute('role','group');scale.setAttribute('aria-label','Hazır değerler');
  const min=Number(input.min),max=Number(input.max);
  for(const value of values){const button=document.createElement('button');button.type='button';button.className='gas-number-tick';button.style.left=((value-min)/(max-min)*100)+'%';button.textContent=label(value);button.setAttribute('aria-label',label(value)+' seç');button.onclick=()=>{input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));};scale.appendChild(button);}
  input.insertAdjacentElement('afterend',scale);
 }
};

const GasLaws=(()=>{
  const R=.082;
  const boyleVolumes=[2,3,4,6,8,12];
  const sliderValue=()=>law===0?boyleVolumes.indexOf(Number((6*ratio).toFixed(6))):law===1||law===2?Math.round(ratio*300):Math.round(ratio*100);
  const laws=[
    {name:'Boyle',pair:'Basınç–Hacim',fixed:'Sıcaklık ve mol sayısı sabit',x:'V (L)',y:'P (atm)',formula:'P₁V₁ = P₂V₂',summary:'Hacim azalınca basınç artar. P × V sabittir.',change:'Hacim',explain:'Aynı sıcaklıkta ortalama tanecik sürati değişmez. Tanecikler daha dar bir hacimde duvarlara daha sık çarpar; basınç artar.',demo:'İğnesiz plastik şırıngaya bir miktar hava alın. Ucunu kapatıp pistonu yavaşça ve hafifçe itin; hacim azalırken direncin arttığını gözleyin. Bırakınca pistonun geri dönme eğilimini inceleyin. Hızlı sıkıştırma gazı ısıtabileceği için hareketi yavaş yapın ve dengeyi bekleyin. Bu nitel gösteri, basıncın sayısal ölçümü yerine geçmez.',question:'Hacim yarıya inerse basınç ne olur?',answer:'2 katına çıkar.',values:['2 katına çıkar.','Yarıya iner.','Değişmez.'],correct:0},
    {name:'Charles',pair:'Hacim–Sıcaklık',fixed:'Basınç ve mol sayısı sabit',x:'T (K)',y:'V (L)',formula:'V₁ / T₁ = V₂ / T₂',summary:'Kelvin sıcaklığı arttıkça hacim artar. V / T sabittir.',change:'Sıcaklık',explain:'Sıcaklık arttıkça ortalama tanecik sürati artar. Serbest piston dış basınca karşı hareket eder; yeni dengede gazın hacmi artar, basıncı aynı kalır.',demo:'Boş plastik şişenin ağzına balon takın; şişeyi önce ılık, sonra serin su banyosuna yerleştirip balondaki değişimi gözleyin. Kaynar su kullanmayın. Balonun esnekliği nedeniyle basınç tam sabit değildir; gösteri nitel bir yaklaşımdır. Nicel doğrulama için düşük sürtünmeli serbest piston ve sıcaklık ölçümü gerekir.',question:'Sıcaklık 300 K’den 600 K’ye çıkarsa hacim ne olur?',answer:'2 katına çıkar.',values:['Değişmez.','2 katına çıkar.','Yarıya iner.'],correct:1},
    {name:'Gay-Lussac',pair:'Basınç–Sıcaklık',fixed:'Hacim ve mol sayısı sabit',x:'T (K)',y:'P (atm)',formula:'P₁ / T₁ = P₂ / T₂',summary:'Kelvin sıcaklığı arttıkça basınç artar. P / T sabittir.',change:'Sıcaklık',explain:'Hacim değişmediği için piston kilitlidir. Sıcaklık arttığında tanecikler daha hızlı hareket eder; duvarlara momentum aktarımı artar, basınç yükselir.',demo:'Bu ilişkiyi öncelikle sanal kilitli kapta gösterin. Fiziksel ölçüm için yalnızca öğretmen gözetiminde, üreticinin sıcaklık/basınç sınırları içinde kullanılan basınç sensörlü uygun deney kabı ve kontrollü su banyosu kullanılır. Ev tipi kapalı kapları ısıtmayın; alev, kaynar su, cam şişe veya aerosol kutusu kullanmayın.',question:'Sıcaklık 300 K’den 600 K’ye çıkarsa basınç ne olur?',answer:'2 katına çıkar.',values:['Yarıya iner.','Değişmez.','2 katına çıkar.'],correct:2},
    {name:'Avogadro',pair:'Hacim–Mol',fixed:'Basınç ve sıcaklık sabit',x:'n (mol)',y:'V (L)',formula:'V₁ / n₁ = V₂ / n₂',summary:'Mol sayısı arttıkça hacim artar. V / n sabittir.',change:'Mol sayısı',explain:'Aynı sıcaklık ve basınçta daha fazla gaz taneciği daha büyük hacim kaplar. Piston hareket ederek basıncı dış basınçla yeniden dengeler.',demo:'Düşük sürtünmeli serbest pistonlu bir gaz şırıngasına, aynı sıcaklıktaki havayı ikinci bir ölçülü şırıngayla küçük ve ölçülü miktarlarda ekleyin. Her eklemeden sonra dengeyi bekleyip hacmi karşılaştırın. Bağlantılar sızdırmaz, piston serbest olmalıdır. Balon şişirmek yalnızca nitel benzetmedir; balon esnekliği basıncı değiştirir.',question:'Mol sayısı 2 katına çıkarsa hacim ne olur?',answer:'2 katına çıkar.',values:['2 katına çıkar.','Değişmez.','Yarıya iner.'],correct:0}
  ];
  let root=null,law=0,ratio=1,motion=true,raf=null,auto=null,last=0,particles=[],records=[],choice=null,prediction='',backToLaws=null;
  const fmt=(v,d=2)=>Number(v.toFixed(d)).toLocaleString('tr-TR');
  function state(r=ratio){let n=.1,T=300,V=2.46;
    if(law===0){V=6*r;n=24/(R*300);}if(law===1){T*=r;V*=r;}if(law===2)T*=r;if(law===3){n*=r;V*=r;}
    return {n,T,V,P:n*R*T/V};
  }
  function xy(s){return law===0?[s.V,s.P]:law===1?[s.T,s.V]:law===2?[s.T,s.P]:[s.n,s.V];}
  function stopAuto(){if(auto!==null){clearInterval(auto);auto=null;}}
  function unmount(){stopAuto();if(raf!==null)cancelAnimationFrame(raf);raf=null;root=null;particles=[];}
  function mount(app,initialLaw=0,onBack=null){unmount();backToLaws=onBack;root=app;law=Number.isInteger(initialLaw)&&initialLaw>=0&&initialLaw<4?initialLaw:0;ratio=1;motion=true;records=[];choice=null;prediction='';render();}
  function graph(){const l=laws[law];const domain=law===0?[0,12]:law===3?[0,.22]:[0,660], ymax=law===0?12:law===2?2.2:5.4;
    const X=v=>65+v/domain[1]*395,Y=v=>240-v/ymax*200;
    const curve=Array.from({length:101},(_,i)=>{const [x,y]=xy(state(law===0?1/3+i*(2-1/3)/100:.5+i*.015));return `${i?'L':'M'}${X(x)} ${Y(y)}`;}).join(' ');
    const [cx,cy]=xy(state());
    return `<svg class="gl-graph" viewBox="0 0 520 310" role="img" aria-label="${l.pair} grafiği. ${l.summary}"><rect width="520" height="310" rx="16" fill="#f8fafc"/><g font-family="system-ui,sans-serif" fill="#172554"><path d="M65 30V240H480" fill="none" stroke="#475569" stroke-width="2"/>${Array.from({length:law===0?7:5},(_,i)=>{const divisions=law===0?6:4;return `<path d="M65 ${Y(i*ymax/divisions)}H470" stroke="#dbe3ed"/><text x="55" y="${Y(i*ymax/divisions)+4}" text-anchor="end" font-size="${law===0?14:11.5}" font-weight="bold">${fmt(i*ymax/divisions)}</text><text x="${65+i*395/divisions}" y="259" text-anchor="middle" font-size="${law===0?14:11.5}" font-weight="bold">${fmt(i*domain[1]/divisions)}</text>`;}).join('')}<text x="70" y="20" font-size="13">${l.y}</text><text x="420" y="292" font-size="13">${l.x}</text><path d="${curve}" fill="none" stroke="#7c3aed" stroke-width="4"/>${records.map(s=>{const [x,y]=xy(s);return `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="#059669"/>`;}).join('')}<circle cx="${X(cx)}" cy="${Y(cy)}" r="8" fill="#ea580c" stroke="white" stroke-width="2"/></g></svg>`;
  }
  function update(){if(!root)return;const s=state(),l=laws[law];
    $('#gl-P',root).textContent=fmt(s.P)+' atm';$('#gl-V',root).textContent=fmt(s.V)+' L';$('#gl-T',root).textContent=fmt(s.T,0)+' K';$('#gl-n',root).textContent=fmt(s.n,3)+' mol';
    $('#gl-slider-label',root).textContent=l.change+': '+(law===0?fmt(s.V)+' L':law===3?fmt(s.n,3)+' mol':fmt(s.T,0)+' K');
    $('#gl-celsius',root).textContent='T = '+fmt(s.T,0)+' K = '+fmt(s.T-273.15)+' °C';$('#gl-graph',root).innerHTML=graph();
    const invariant=law===0?s.P*s.V:law===1?s.V/s.T:law===2?s.P/s.T:s.V/s.n;
    $('#gl-invariant',root).textContent=['P × V','V / T','P / T','V / n'][law]+' = '+fmt(invariant,5)+' '+['atm·L','L/K','atm/K','L/mol'][law]+' (sabit)';
    $('#gl-auto',root).textContent=auto!==null?'⏸ Otomatik gösteriyi duraklat':'▶ Otomatik değiştir';$('#gl-motion',root).textContent=motion?'⏸ Tanecikleri durdur':'▶ Tanecikleri hareket ettir';
    const size=law===0?36:Math.round(36*s.n/.1);while(particles.length<size){const i=particles.length;particles.push({x:(i*.618)%1,y:(i*.381+.13)%1,vx:Math.cos(i*2.4),vy:Math.sin(i*2.4)});}particles.length=size;
    $('#gl-records',root).innerHTML=records.length?`<table class="gl-table"><caption>Modelden kaydedilen veriler</caption><thead><tr><th>P (atm)</th><th>V (L)</th><th>T (K)</th><th>n (mol)</th></tr></thead><tbody>${records.map(s=>`<tr><td>${fmt(s.P)}</td><td>${fmt(s.V)}</td><td>${fmt(s.T,0)}</td><td>${fmt(s.n,3)}</td></tr>`).join('')}</tbody></table>`:'<p class="help">Farklı ayarlarda “Veriyi kaydet” düğmesine bas; tabloyu ve grafikteki yeşil noktaları karşılaştır.</p>';
  }
  function frame(t){if(!root)return;const dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;const s=state(),canvas=$('#gl-canvas',root),c=canvas.getContext('2d'),left=60,top=65,h=190,w=240*s.V/(law===0?6:2.46);
    c.clearRect(0,0,640,330);c.fillStyle='#f1f7ff';c.fillRect(0,0,640,330);c.fillStyle=GasHeat.color(s.T);c.fillRect(left,top,w,h);c.strokeStyle='#334155';c.lineWidth=5;c.strokeRect(left,top,w,h);c.fillStyle=law===2?'#a855f7':'#64748b';c.fillRect(left+w-5,top-10,14,h+20);c.fillRect(left+w+9,top+h/2-5,45,10);
    c.font='bold 14px system-ui';c.fillStyle='#172554';c.fillText(law===2?'Piston kilitli · hacim sabit':'Serbest piston / ayarlanabilir hacim',60,32);c.fillText('Şematik gaz tanecikleri',60,295);
    const speed=70*Math.sqrt(s.T/300);
    for(const p of particles){if(motion){p.x+=p.vx*speed*dt/w;p.y+=p.vy*speed*dt/h;for(const k of ['x','y']){if(p[k]<.035){p[k]=.035;p['v'+k]=Math.abs(p['v'+k]);}if(p[k]>.965){p[k]=.965;p['v'+k]=-Math.abs(p['v'+k]);}}}c.beginPath();c.arc(left+p.x*w,top+p.y*h,4,0,Math.PI*2);c.fillStyle=GasHeat.ink(s.T);c.fill();}
    raf=requestAnimationFrame(frame);
  }
  function render(){if(!root)return;if(raf!==null)cancelAnimationFrame(raf);raf=null;const l=laws[law];
    root.innerHTML=`${backToLaws?'<nav class="btn-row"><button class="btn btn-sm btn-ghost" id="gl-back-laws">← Gaz yasaları menüsüne dön</button></nav>':''}<section class="screen gas-laws lesson-handout ${law===0?'gl-boyles':''}" data-handout-key="${law}"><span class="tag">10. sınıf · Gaz yasaları</span><h1 class="screen-title">🎈 Gaz Yasaları Deney Atölyesi</h1><p class="sub">Bir değişkeni değiştir, sabitleri koru, tahminini modelle sınayıp grafiği yorumla.</p><nav class="mv-tabs" aria-label="Gaz yasası seç">${laws.map((l,i)=>`<button class="btn ${i===law?'btn-primary':'btn-ghost'}" data-gl-law="${i}" aria-pressed="${i===law}">${l.name} · ${l.pair}</button>`).join('')}</nav><div class="panel gl-fixed"><b>🔒 ${l.fixed}</b><span>${l.formula}</span></div>
      <div class="panel gl-control"><div class="gl-control-top"><label for="gl-slider"><b id="gl-slider-label"></b></label><span id="gl-celsius" class="gl-celsius"></span></div><input class="gl-range" type="range" id="gl-slider" min="${law===0?0:law===3?50:150}" max="${law===0?5:law===3?200:600}" step="${law===0?1:law===3?5:10}" value="${sliderValue()}"><div class="btn-row gl-control-btns"><button class="btn btn-sm btn-good" id="gl-auto"></button><button class="btn btn-sm btn-ghost" id="gl-motion"></button><button class="btn btn-sm btn-ghost" id="gl-reset">↺ Başlangıca dön</button></div></div>
      <div class="gl-layout"><div><div class="gl-lab"><canvas id="gl-canvas" width="640" height="330" aria-label="Pistonlu kapta hareketli gaz taneciklerinin şematik modeli"></canvas></div>${GasHeat.legend()}<div class="gl-readouts">${[['P','Basınç'],['V','Hacim'],['T','Sıcaklık'],['n','Madde miktarı']].map(([id,title])=>`<div class="panel"><small>${title}</small><b id="gl-${id}"></b></div>`).join('')}</div><p class="help gl-model-note">Hacim ve basınç, değişim sonrası denge değerleridir. İdeal gaz modeli: PV = nRT; R ≈ 0,082 L·atm/(mol·K). Grafik sayısal modelden hesaplanır; tanecik animasyonu ölçüm üretmez. Tanecik sayısı ve hızlar şematiktir.</p></div>
      <div><div class="panel"><h3>${l.name}: ${l.summary}</h3><div id="gl-graph"></div><p id="gl-invariant" class="gl-formula"></p><p>Turuncu nokta mevcut ayarı, yeşil noktalar kaydettiğin denge durumlarını gösterir. Çizgi yalnızca seçilen sıcaklık/hacim aralığını gösterir.</p></div>${law===0?'<div class="panel gl-boyles-examples"><h3>Kolay okunur değerler</h3><p>2 L → 12 atm · 3 L → 8 atm · 4 L → 6 atm<br>6 L → 4 atm · 8 L → 3 atm · 12 L → 2 atm</p><p>Her durumda <b>basınç × hacim = 24 atm·L</b>.</p></div>':''}<div class="panel"><h3>Taneciklerle açıkla</h3><p>${l.explain}</p><p><b>Sıcaklık oranlarında Kelvin kullan.</b> 300 K → 600 K iki kat artıştır; 20 °C → 40 °C değildir. T(K) = t(°C) + 273,15.</p></div></div></div>
      <div class="panel"><label for="gl-prediction"><b>Deney öncesi tahminin</b></label><textarea class="inp" id="gl-prediction" rows="2" placeholder="Değişkeni artırınca ne olacak? Neden?">${esc(prediction)}</textarea><div class="btn-row"><button class="btn btn-primary" id="gl-save">＋ Veriyi kaydet</button><button class="btn btn-ghost" id="gl-clear">Tabloyu temizle</button></div><div id="gl-records"></div></div>
      <div class="panel"><h3>🎯 Tahminini kontrol et</h3><p>${l.question}</p><div class="btn-row">${l.values.map((v,i)=>`<button class="btn ${choice===i?(i===l.correct?'btn-good':'btn-danger'):'btn-ghost'}" data-gl-answer="${i}" ${choice!==null?'disabled':''}>${v}</button>`).join('')}</div>${choice!==null?`<p role="status">${choice===l.correct?'✓ Doğru.':'Tekrar düşün.'} ${l.answer} ${l.fixed} tutulduğunda ${l.formula} kullanılır.</p>`:''}</div>
      <details class="panel"><summary><b>🧪 Sınıfta deneysel gösteri: ${l.name}</b></summary><p>${l.demo}</p><p>Uygulama sırası: sabitleri belirle → tahmin al → tek değişkeni değiştir → dengeyi bekle → gözlemi kaydet → grafikle karşılaştır. Ekipman sınırlarını aşmayın; şırınga pistonunu zorlamayın.</p></details><details class="panel"><summary><b>İdeal gaz denklemine bağla</b></summary><p>Boyle: V ∝ 1/P; Charles: V ∝ T; Avogadro: V ∝ n. Birleştirince V ∝ nT/P, dolayısıyla <b>PV = nRT</b>. Gay-Lussac aynı denklemde V ve n sabitken elde edilir.</p><p>${law===0?'Boyle başlangıcı: P = 4 atm, V = 6 L, T = 300 K. P × V = 24 atm·L; gaz miktarı sabittir (yaklaşık 0,976 mol).':'Başlangıç: P = 1 atm, V = 2,46 L, T = 300 K, n = 0,100 mol (R ≈ 0,082 ile).'} Mutlak sıfırda modelin matematiksel uzantısı gerçek gaz davranışını temsil etmez; yoğuşma ve ideal gazdan sapmalar bu simülasyona dahil değildir.</p><p>Kapsam: KİM.10.1.9–10.1.10. <a href="https://tymm.meb.gov.tr/kimya-dersi/unite/138" target="_blank" rel="noopener">MEB öğretim programı</a></p></details></section>`;
    if(backToLaws)$('#gl-back-laws',root).onclick=backToLaws;
    $$('[data-gl-law]',root).forEach(b=>b.onclick=()=>{stopAuto();law=+b.dataset.glLaw;ratio=1;records=[];choice=null;prediction='';particles=[];render();});
    $('#gl-slider',root).oninput=e=>{stopAuto();ratio=law===0?boyleVolumes[Number(e.target.value)]/6:(law===1||law===2)?Number(e.target.value)/300:Number(e.target.value)/100;update();};
    $('#gl-auto',root).onclick=()=>{if(auto!==null)stopAuto();else{motion=true;auto=setInterval(()=>{if(law===0){ratio=boyleVolumes[(sliderValue()+1)%boyleVolumes.length]/6;}else if(law===1||law===2){ratio=ratio>=2?.5:(Math.round(ratio*300)+10)/300;}else ratio=ratio>=2?.5:Number((ratio+.05).toFixed(2));$('#gl-slider',root).value=sliderValue();update();},law===0?1200:350);}update();};
    $('#gl-motion',root).onclick=()=>{motion=!motion;if(!motion)stopAuto();update();};
    $('#gl-reset',root).onclick=()=>{stopAuto();ratio=1;$('#gl-slider',root).value=sliderValue();update();};
    $('#gl-prediction',root).oninput=e=>prediction=e.target.value;
    $('#gl-save',root).onclick=()=>{const s=state();if(!records.some(r=>Math.abs(xy(r)[0]-xy(s)[0])<1e-8)){if(records.length>=10)records.shift();records.push(s);}update();};
    $('#gl-clear',root).onclick=()=>{records=[];update();};
    $$('[data-gl-answer]',root).forEach(b=>b.onclick=()=>{if(choice!==null)return;choice=+b.dataset.glAnswer;render();});
    GasScale.attach(root,'gl-slider',law===0?[0,1,2,3,4,5]:law===3?[50,100,150,200]:[150,300,400,500,600],v=>law===0?boyleVolumes[v]+' L':law===3?fmt(.1*v/100,3)+' mol':v+' K');
    update();last=performance.now();raf=requestAnimationFrame(frame);
  }
  return {mount,unmount};
})();

