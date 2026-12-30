/* js/app.js */
'use strict';
/* =========================================================
   Dersler, oyun durumu (XP, seviye, rozet), menüler, yönlendirme
   ========================================================= */
const SUBJECTS = {
  kimya:{
    id:'kimya',name:'Kimya',icon:'⚗️',mascot:'Mol',c1:'#7c3aed',c2:'#06b6d4',
    level:'Lise · 9–12. sınıf',desc:'Atomlar, tepkimeler, orbitaller ve laboratuvar simülasyonları.',
    grades:[9,10,11,12],topics:()=>TOPICS,facts:()=>FACTS,greet:'Deneye hazır mısın?',
    titles:['Çaylak Simyacı','Laboratuvar Çırağı','Genç Laborant','Deney Ustası','Kimyager','Baş Kimyager','Molekül Mimarı','Profesör','Nobel Adayı'],
    sections:[
      {title:'9. Sınıf · Maarif Modeli Yıllık Plan Sırası',grade:9,tiles:[
      {href:'#/atom',ico:'⚛️',t:'Atom Kurucu',d:'Proton, nötron, elektron ekle; izotop ve iyon yap.',c1:'#0891b2',c2:'#10b981',tag:'1. TEMA · ATOM'},
      {href:'#/atomnumber',ico:'🔢',t:'Atom Numarası Bulma',d:'Orbital dizilimi ve 2–8 katman dağılımından atom numarasını bul. Anlatım, örnekler ve sorular.',c1:'#002395',c2:'#e02020',tag:'1. TEMA · ATOM NO'},
      {href:'#/orbital',ico:'🌀',t:'Orbital Yerleşimi',d:'Aufbau, Pauli ve Hund: elektronları orbitallere yerleştir!',c1:'#4f46e5',c2:'#db2777',tag:'1. TEMA · ORBİTAL'},
      {href:'#/orbitalenergy',ico:'📊',t:'Atom Orbitallerinin Bağıl Enerjileri',d:'Artan bağıl enerji diyagramı, orbital dolma sırası, ikili kıyaslayıcı ve 12 dört şıklı soru.',c1:'#4f46e5',c2:'#0284c7',tag:'1. TEMA · BAĞIL ENERJİ'},
      {href:'#/simetri',ico:'💎',t:'Küresel Simetri',d:'s¹, s², p³, p⁶, d⁵, d¹⁰: hangi atomlar küre gibi dengeli? Keşfet ve avla!',c1:'#0ea5e9',c2:'#6366f1',tag:'1. TEMA · DİZİLİM'},
      {href:'#/periodic',ico:'🧩',t:'Periyodik Tablo',d:'Periyodik tabloyu tanı, grup numarasını bul; konu anlatımı ve yer bulma etkinliği.',c1:'#16a34a',c2:'#0d9488',tag:'1. TEMA · PERİYODİK'},
      {href:'#/groupfinding',ico:'🧩',t:'Grup Bulma',d:'Elektron dizilimi, proton sayısı ve periyot bilgisinden A ve B gruplarını bulma. Konu anlatımı ve 30 soru.',c1:'#002395',c2:'#e02020',tag:'1. TEMA · GRUP BULMA'},
      {href:'#/groupfamilies',ico:'🗂️',t:'1A, 2A, 3A, 7A ve 8A Grupları',d:'Alkali, toprak alkali, toprak metalleri, halojenler ve soy gazlar: konu bilgisi ve 15 soru kartı.',c1:'#7c3aed',c2:'#002395',tag:'1. TEMA · GRUP ÖZELLİKLERİ'},
      {href:'#/atomtoion',ico:'⚛️',t:'Atomdan İyona',d:'Elektron al-ver; katyon, anyon ve iyon yükünü öğren. Konu anlatımı ve örnekler.',c1:'#002395',c2:'#16a34a',tag:'1. TEMA · İYON'},
      {href:'#/periodicproperties',ico:'🧭',t:'Periyodik Özellikler',d:'Atom yarıçapı, iyonlaşma enerjisi ve elektronegatiflik: konu anlatımı, çözümlü örnekler ve sorular.',c1:'#002395',c2:'#e02020',tag:'1. TEMA · ÖZELLİKLER'},
      {href:'#/metallicbond',ico:'🔩',t:'Metalik Bağ',d:'Tanım, görsel anlatım, örnekler ve dört şıklı soru kartları.',c1:'#002395',c2:'#e02020',tag:'2. TEMA · BAĞLAR'},
      {href:'#/exam9d1y2',ico:'📝',t:'1. Dönem 2. Yazılı Hazırlık',d:'Orbitallerin bağıl enerjisinden metalik bağa kadar (MEB Kontrol Noktası, Tema Sonu ve Örnek Senaryolar): 20 çoktan seçmeli soru.',c1:'#dc2626',c2:'#ea580c',tag:'9. SINIF · 1. DÖNEM 2. YAZILI'},
      {href:'#/ionicbond',ico:'🧂',t:'İyonik Bağ',d:'Tanım, görsel anlatım, örnekler ve dört şıklı soru kartları.',c1:'#002395',c2:'#e02020',tag:'2. TEMA · BAĞLAR'},
      {href:'#/covalentbond',ico:'🔗',t:'Kovalent Bağ',d:'Tanım, görsel anlatım, örnekler ve dört şıklı soru kartları.',c1:'#002395',c2:'#e02020',tag:'2. TEMA · BAĞLAR'},
      {href:'#/bondenergy',ico:'⚡',t:'Atomlarda Bağ Enerjisi',d:'Bağ kırılması–oluşması, bağ sayısı, bağ uzunluğu karşılaştırması ve 10 dört şıklı soru.',c1:'#ea580c',c2:'#dc2626',tag:'2. TEMA · BAĞ ENERJİSİ'},
      {href:'#/lewis',ico:'🔵',t:'Lewis Nokta Gösterimi',d:'Tanım, görsel anlatım, örnekler ve dört şıklı soru kartları.',c1:'#002395',c2:'#e02020',tag:'2. TEMA · LEWİS'},
      {href:'#/polarmolecules',ico:'🧲',t:'Polar Moleküller',d:'Tanım, görsel anlatım, örnekler ve dört şıklı soru kartları.',c1:'#002395',c2:'#e02020',tag:'2. TEMA · POLARLIK'},
      {href:'#/apolarmolecules',ico:'⚪',t:'Apolar Moleküller',d:'Tanım, görsel anlatım, örnekler ve dört şıklı soru kartları.',c1:'#002395',c2:'#e02020',tag:'2. TEMA · POLARLIK'},
      {href:'#/exam9d2y2',ico:'📝',t:'2. Dönem 2. Yazılı Hazırlık',d:'Bağ enerjisinden itibaren 2. Tema (MEB Kontrol Noktası, Tema Sonu ve Örnek Senaryolar): 20 çoktan seçmeli soru.',c1:'#7c3aed',c2:'#dc2626',tag:'9. SINIF · 2. DÖNEM 2. YAZILI'},
      {href:'#/mebkimya9',ico:'📘',t:'MEB Kimya Ders Kitabı',d:'9. sınıf Maarif Modeli · Güncel MEB kitabını PDF olarak aç.',c1:'#002395',c2:'#2563eb',tag:'PDF · 9. SINIF'},
      ]},
      {title:'10. Sınıf',grade:10,tiles:[
      {href:'#/precipitation',ico:'🧪',t:'Çökelme Deneyi',d:'Çözeltileri karıştır, çökeleği gözle, iyonları incele ve süz.',c1:'#0284c7',c2:'#7c3aed',tag:'1. TEMA · TEPKİME TÜRÜ'},
      {href:'#/redox',ico:'⚡',t:'İndirgenme–Yükseltgenme',d:'Elektron aktarımını izle; yükseltgen ve indirgen maddeleri keşfet.',c1:'#ea580c',c2:'#7c3aed',tag:'1. TEMA · TEPKİME TÜRÜ'},
      {href:'#/acidbase',ico:'🧪',t:'Asitler ve Bazlar',d:'Kuvvetli–zayıf asit/baz butonları, şekilli nötralleşme tepkimeleri ve 8 dört şıklı soru.',c1:'#dc2626',c2:'#2563eb',tag:'1. TEMA · ASİT–BAZ'},
      {href:'#/ph',ico:'💧',t:'pH Laboratuvarı',d:'Asit-baz damlat, indikatör renklerini keşfet.',c1:'#db2777',c2:'#9333ea',tag:'1. TEMA · ASİT–BAZ'},
      {href:'#/countingshop',ico:'📦',t:'Say, Grupla, Mole Ulaş',d:'Kutuları tezgâha taşı; düzine, çift ve desteden mol fikrine geç.',c1:'#0d9488',c2:'#f59e0b',tag:'1. TEMA · MOL 1'},
      {href:'#/molpackages',ico:'📦',t:'Büyük Sayılar, Mol Kutuları',d:'Mol kutularını masaya taşı; gizli sayaçla hedefi bul, eşit tanecikleri ve kütleleri karşılaştır.',c1:'#7c3aed',c2:'#0d9488',tag:'1. TEMA · MOL 2'},
      {href:'#/molworkshop',ico:'⚖️',t:'Atomdan Mole, Molden Taneciğe',d:'Teraziyi dengele, molekülü kur, gram–mol–tanecik köprülerini keşfet.',c1:'#0284c7',c2:'#7c3aed',tag:'1. TEMA · MOL 3'},
      {href:'#/molvisual',ico:'🔎',t:'Molü Gör, Soruyu Çöz',d:'Mol, kütle ve tanecik sayısını görselleştir; soruları adım adım anlat.',c1:'#7c3aed',c2:'#ea580c',tag:'1. TEMA · MOL 4'},
      {href:'#/molquiz',ico:'🎯',t:'Mol Soru Kartları',d:'Tanecikten mole, gramdan mole, bileşikte kaç mol atom ve kaç tane atom: 16 dört şıklı soru kartı.',c1:'#0d9488',c2:'#7c3aed',tag:'1. TEMA · MOL SORU'},
      {href:'#/balance',ico:'⚖️',t:'Denkleştirme Lab.',d:'Katsayıları ayarla, kütle terazisini dengele.',c1:'#7c3aed',c2:'#2563eb',tag:'1. TEMA · DENKLEŞTİRME'},
      {href:'#/chemicalcalculations',ico:'🧮',t:'Kimyasal Hesaplamalar',d:'Eşit mol, eşit kütle, artan madde, saflık ve verim: konu anlatımı, çözümlü örnekler ve 8 dört şıklı soru.',c1:'#002395',c2:'#e02020',tag:'1. TEMA · HESAPLAMA'},
      {href:'#/yieldpurity',ico:'🟣',t:'Verim ve Safsızlık',d:'Saf maddeyi ayır, teorik ve gerçek ürünü karşılaştır; soruları adım adım çöz.',c1:'#7c3aed',c2:'#059669',tag:'1. TEMA · VERİM'},
      {href:'#/gaslessons',ico:'🎈',t:'Gazlar',d:'Gazların özellikleri, birimler ve dört gaz yasası: konu anlatımı, hareketli tanecik modelleri ve soru kartları.',c1:'#002395',c2:'#e02020',tag:'1. TEMA · GAZLAR'},
      {href:'#/gaslaws',ico:'🎈',t:'Gaz Yasaları Atölyesi',d:'Boyle, Charles, Gay-Lussac ve Avogadro: deney, grafik ve tanecik modeli.',c1:'#0284c7',c2:'#ea580c',tag:'1. TEMA · GAZ YASALARI'},
      {href:'#/gasquiz',ico:'🎯',t:'Gaz Yasaları Soru Kartları',d:'Gazların özellikleri ve dört gaz yasası (Boyle, Charles, Gay-Lussac, Avogadro): 16 dört şıklı soru kartı.',c1:'#7c3aed',c2:'#0284c7',tag:'1. TEMA · SORU KARTI'},
      {href:'#/idealgas',ico:'📐',t:'İdeal Gaz Denklemi',d:'PV = nRT konu anlatımı, atm–cmHg–mmHg basınç çevirici, 3 çözümlü örnek ve 12 hesaplama sorusu.',c1:'#002395',c2:'#7c3aed',tag:'1. TEMA · PV=nRT'},
      {href:'#/gas',ico:'🎈',t:'Gaz Simülatörü',d:'Sıcaklık, hacim, basınç: tanecikler nasıl davranır?',c1:'#ea580c',c2:'#dc2626',tag:'1. TEMA · SİMÜLASYON'},
      {href:'#/mebkimya10',ico:'📘',t:'MEB Kimya Ders Kitabı',d:'10. sınıf Maarif Modeli · Güncel MEB kitabını PDF olarak aç.',c1:'#002395',c2:'#2563eb',tag:'PDF · 10. SINIF'},
      ]},
      {title:'Ortak Etkinlikler',tiles:[
      {href:'#/quiz',ico:'🎯',t:'Soru Arenası',d:'Görsel şıklı sorular, kombo, can ve jokerlerle yarış!',c1:'#e11d48',c2:'#f59e0b',tag:'OYUN'},
      {href:'#/admin',ico:'🛠️',t:'Öğretmen Paneli',d:'Kendi sorularını, şıklarını ve denklemlerini ekle.',c1:'#334155',c2:'#475569',tag:'ÖĞRETMEN'},
      ]},
    ],
    routes:['groupfinding','groupfamilies','atomnumber','gaslessons','gasquiz','idealgas','metallicbond','ionicbond','covalentbond','bondenergy','lewis','polarmolecules','apolarmolecules','exam9d1y2','exam9d2y2','atomtoion','periodicproperties','chemicalcalculations','mebkimya10','mebkimya9','molworkshop','molpackages','countingshop','yieldpurity','molvisual','molquiz','balance','atom','orbital','orbitalenergy','simetri','periodic','grup','precipitation','redox','acidbase','ph','gaslaws','gas'],
  },
  matematik:{
    id:'matematik',name:'Matematik',icon:'📐',mascot:'Piko',c1:'#f59e0b',c2:'#ef4444',
    level:'İlkokul 1–4 · Lise 9–12',desc:'Balonlar, pizzalar, saatler, grafikler ve denklem terazisi.',
    grades:[1,2,3,4,9,10,11,12],topics:()=>MATH_TOPICS,facts:()=>MATH_FACTS,greet:'Sayılarla oynamaya hazır mısın?',
    titles:['Sayı Çırağı','Hesap Kurdu','Problem Avcısı','Formül Ustası','Matematikçi','Baş Matematikçi','Teorem Mimarı','Profesör','Fields Adayı'],
    sections:[
      {title:'🧒 İlkokul (1–4. sınıf)',tiles:[
        {href:'#/mbalon',ico:'🎈',t:'Balon Patlat',d:'Doğru cevaplı balonu kaçmadan patlat! Toplama, çıkarma, çarpma, bölme.',c1:'#0ea5e9',c2:'#22c55e',tag:'1–4. SINIF'},
        {href:'#/mpizza',ico:'🍕',t:'Kesir Pizzacısı',d:'Müşterilerin istediği kesir kadar pizza hazırla!',c1:'#f97316',c2:'#dc2626',tag:'3–4. SINIF'},
        {href:'#/msaat',ico:'⏰',t:'Saat Ustası',d:'Akrebi ve yelkovanı sürükle, saati oku.',c1:'#8b5cf6',c2:'#ec4899',tag:'1–3. SINIF'},
      ]},
      {title:'🎓 Lise (9–12. sınıf)',tiles:[
        {href:'#/mgrafik',ico:'📈',t:'Grafik Nişancısı',d:'Fonksiyonun katsayılarını ayarla, tüm yıldızları vur!',c1:'#2563eb',c2:'#7c3aed',tag:'9–11. SINIF'},
        {href:'#/mdenklem',ico:'⚖️',t:'Denklem Terazisi',d:'İki tarafa aynı işlemi yap, x\'i yalnız bırak.',c1:'#059669',c2:'#0891b2',tag:'9. SINIF'},
      ]},
      {title:'🌟 Herkes için',tiles:[
        {href:'#/quiz',ico:'🎯',t:'Soru Arenası',d:'Kesir, saat, grafik ve şekilli görsel sorular!',c1:'#e11d48',c2:'#f59e0b',tag:'OYUN'},
        {href:'#/admin',ico:'🛠️',t:'Öğretmen Paneli',d:'Kendi matematik sorularını ekle.',c1:'#334155',c2:'#475569',tag:'ÖĞRETMEN'},
      ]},
    ],
    routes:['mbalon','mpizza','msaat','mgrafik','mdenklem'],
  },
};
const COMING_SOON=[
  {icon:'🧲',name:'Fizik',c1:'#64748b'},
  {icon:'🌿',name:'Biyoloji',c1:'#64748b'},
  {icon:'🌍',name:'Coğrafya',c1:'#64748b'},
];
const THEMES={
  defter:{name:'Okul defteri',desc:'Kareli kâğıt, mürekkep ve kırmızı kalem',bg:'#fbfaf3',ink:'#1f3a93',pen:'#c0392b',bars:['#1f3a93','#c0392b','#2e7d32'],font:"'Caveat',cursive"},
  tahta:{name:'Kara tahta',desc:'Tebeşir yazısı ve renkli tebeşirler',bg:'#2b4a3f',ink:'#f3f1e6',pen:'#f4e285',bars:['#f2a7b8','#9ad0ec','#b5e3a1'],font:"'Patrick Hand',cursive"},
  duz:{name:'Düz ve cesur',desc:'Kalın çizgiler, düz renk blokları',bg:'#fff6e6',ink:'#141414',pen:'#ff6b4a',bars:['#ff6b4a','#4d7cff','#ffc93c'],font:"'Bricolage Grotesque',sans-serif"},
};

const BADGES = [
  {id:'first',sub:'all',icon:'🎯',name:'İlk İsabet',desc:'İlk doğru cevabını ver'},
  {id:'combo5',sub:'all',icon:'🔥',name:'Alev Alev',desc:'5\'li kombo yap'},
  {id:'perfect',sub:'all',icon:'💎',name:'Kusursuz',desc:'En az 5 soruluk bir turu hatasız bitir'},
  {id:'scholar',sub:'all',icon:'📚',name:'Bilgin',desc:'Toplam 50 doğru cevap ver'},
  {id:'balance5',sub:'kimya',icon:'⚖️',name:'Lavoisier\'in Varisi',desc:'5 denklemi denkleştir'},
  {id:'balanceAll',sub:'kimya',icon:'🏆',name:'Denkleştirme Ustası',desc:'Tüm denklemleri denkleştir'},
  {id:'atom5',sub:'kimya',icon:'⚛️',name:'Atom Çırağı',desc:'5 atom görevini tamamla'},
  {id:'atomAll',sub:'kimya',icon:'🧬',name:'Atom Mimarı',desc:'Tüm atom görevlerini tamamla'},
  {id:'orb5',sub:'kimya',icon:'🌀',name:'Orbital Çırağı',desc:'5 orbital seviyesini tamamla'},
  {id:'orbAll',sub:'kimya',icon:'🧲',name:'Hund\'un Varisi',desc:'Tüm orbital seviyelerini tamamla'},
  {id:'sym30',sub:'kimya',icon:'💎',name:'Küre Ustası',desc:'Küresel Simetri avında 30/30 yap'},
  {id:'grup10',sub:'kimya',icon:'🗂️',name:'Periyodik Haritacı',desc:'Grup Bul\'da 10/10 yap'},
  {id:'ph',sub:'kimya',icon:'🧪',name:'pH Dedektifi',desc:'Bir asidi nötralleştir'},
  {id:'phAll',sub:'kimya',icon:'🌈',name:'İndikatör Ustası',desc:'Tüm pH görevlerini tamamla'},
  {id:'gasAll',sub:'kimya',icon:'🎈',name:'Gaz Kaşifi',desc:'Tüm gaz görevlerini tamamla'},
  {id:'balloon20',sub:'matematik',icon:'🎈',name:'Balon Avcısı',desc:'Balon Patlat\'ta tek oyunda 20 doğru'},
  {id:'pizza10',sub:'matematik',icon:'🍕',name:'Usta Pizzacı',desc:'Tek oyunda 10 sipariş teslim et'},
  {id:'clock10',sub:'matematik',icon:'⏰',name:'Zaman Bükücü',desc:'Saat Ustası\'nda 10/10 yap'},
  {id:'graph5',sub:'matematik',icon:'🎯',name:'Keskin Nişancı',desc:'5 grafik seviyesini tamamla'},
  {id:'graphAll',sub:'matematik',icon:'📈',name:'Fonksiyon Ustası',desc:'Tüm grafik seviyelerini tamamla'},
  {id:'eq5',sub:'matematik',icon:'⚖️',name:'Cebir Çırağı',desc:'5 denklem terazisi seviyesini tamamla'},
  {id:'eqAll',sub:'matematik',icon:'🧮',name:'Denklem Ustası',desc:'Tüm denklem seviyelerini tamamla'},
  {id:'streak3',sub:'all',icon:'🔥',name:'3 Günlük Seri',desc:'Üst üste 3 gün etkinlik çöz'},
  {id:'streak7',sub:'all',icon:'⚡',name:'Haftanın Şampiyonu',desc:'Üst üste 7 gün çalışma serisi yap'},
  {id:'groupMaster',sub:'kimya',icon:'🧩',name:'Grup Avcısı',desc:'Grup Bulma testini hatasız tamamla'},
  {id:'familyMaster',sub:'kimya',icon:'🗂️',name:'Grup Aileleri Uzmanı',desc:'1A, 2A, 3A, 7A ve 8A soru kartlarının tamamını çöz'},
  {id:'atomNumMaster',sub:'kimya',icon:'🔢',name:'Atom Kâşifi',desc:'Atom Numarası Bulma testini tamamla'},
  {id:'molMaster',sub:'kimya',icon:'⚗️',name:'Mol Ustası',desc:'Mol etkinliklerinden birini başarıyla tamamla'},
  {id:'bondMaster',sub:'kimya',icon:'🔗',name:'Bağ Mimarı',desc:'Kimyasal Bağlar soru kartlarını tamamla'},
  {id:'gasMaster',sub:'kimya',icon:'🎈',name:'Gaz Bilgini',desc:'Periyodik Özellikler veya Gaz testini tamamla'},
];

/* ---------- Uygulama durumu: seçili ders ---------- */
const App = {
  theme(){const t=Store.settings().theme;return THEMES[t]?t:'defter';},
  setTheme(t){
    if(!THEMES[t]) return;
    document.documentElement.setAttribute('data-theme',t);
    const s=Store.settings();s.theme=t;Store.saveSettings(s);
  },
  pickTheme(){
    const cur=this.theme();
    UI.modal({title:'🎨 Tema seç',html:`<p class="muted" style="margin-top:0">Görünümü istediğin zaman değiştirebilirsin; ilerlemen etkilenmez.</p>
      <div class="theme-pick">${Object.entries(THEMES).map(([k,t])=>`<button class="theme-card ${k===cur?'active':''}" data-t="${k}">
        <div class="tp" style="background:${t.bg};color:${t.ink}"><b style="font-family:${t.font};color:${t.ink}">Aa <span style="color:${t.pen}">3/4</span></b>${t.bars.map((c,i)=>`<i style="background:${c};width:${90-i*20}%"></i>`).join('')}</div>
        <div class="tn"><div>${t.name}<small>${t.desc}</small></div></div></button>`).join('')}</div>`,
      buttons:[{label:'Kapat',cls:'btn-ghost'}],
      onOpen:(el)=>{$$('.theme-card',el).forEach(b=>b.onclick=()=>{this.setTheme(b.dataset.t);$$('.theme-card',el).forEach(x=>x.classList.toggle('active',x===b));FX.sfx.pop();});}});
  },
  /* Elektron dönme animasyonu: varsayılan kapalı, düğmeyle açılır, tercih hatırlanır */
  spinOn(){return !!Store.settings().spin;},
  spinLabel(){return this.spinOn()?'⏸ Elektronları durdur':'▶ Elektronları döndür';},
  spinButton(){return `<button class="btn btn-sm btn-ghost spin-toggle" type="button" aria-pressed="${this.spinOn()}">${this.spinLabel()}</button>`;},
  setSpin(v){
    const s=Store.settings();s.spin=!!v;Store.saveSettings(s);
    document.documentElement.toggleAttribute('data-spin',!!v);
    $$('.spin-toggle').forEach(b=>{b.innerHTML=this.spinLabel();b.setAttribute('aria-pressed',!!v);});
  },
  subjectId(){const s=Store.settings().subject;return SUBJECTS[s]?s:null;},
  subject(){return SUBJECTS[this.subjectId()||'kimya'];},
  setSubject(id){
    if(!SUBJECTS[id]) return;
    const s=Store.settings();s.subject=id;Store.saveSettings(s);
    this.applyBrand();
  },
  applyBrand(){
    const S=this.subject(),chosen=!!this.subjectId();
    $('#brand-icon').textContent=chosen?S.icon:'🎓';
    $('#brand-sub').textContent=chosen?S.name:'';
    document.title=chosen?'Dersbaz — '+S.name:'Dersbaz — Dersi oyuna çevir!';
    Game.refreshHUD();
  },
};

const Game = {
  levelOf(xp){let L=1;while(xp>=50*L*(L+1)) L++;return L;},
  levelInfo(xp){
    const L=this.levelOf(xp);const lo=50*(L-1)*L,hi=50*L*(L+1);
    const T=App.subject().titles;
    return {L,title:T[Math.min(L-1,T.length-1)],pct:(xp-lo)/(hi-lo)*100,toNext:hi-xp};
  },
  addXP(p,n,{silent=false}={}){
    const before=this.levelOf(p.xp);p.xp+=n;const after=this.levelOf(p.xp);
    if(after>before) setTimeout(()=>{if(!silent)FX.sfx.win();FX.confetti(120);UI.toast(`<div class="tb"><span class="bi">🆙</span><div><b>Seviye ${after}!</b><br>${this.levelInfo(p.xp).title}</div></div>`,'gold',4500);},1200);
  },
  award(p,id){
    if(p.badges.includes(id)) return;
    p.badges.push(id);
    const b=BADGES.find(x=>x.id===id);if(!b) return;
    setTimeout(()=>{FX.sfx.badge();UI.toast(`<div class="tb"><span class="bi">${b.icon}</span><div><b>Yeni rozet: ${b.name}</b><br><span class="muted">${b.desc}</span></div></div>`,'gold',4500);},700);
  },
  recordAnswer(ok,streak){
    const p=Store.profile();
    p.stats.answered++;
    if(ok){p.stats.correct++;this.award(p,'first');if(streak>=5) this.award(p,'combo5');if(p.stats.correct>=50) this.award(p,'scholar');}
    p.stats.bestCombo=Math.max(p.stats.bestCombo,streak);
    Store.saveProfile(p);
  },
  finishQuiz({score,perfect,xp,correct=0,total=0}){
    const p=Store.profile();const sub=App.subject().id;
    p.stats.games++;
    const prev=p.bestBy[sub]||0;
    const newBest=score>prev;if(newBest) p.bestBy[sub]=score;
    p.best=Math.max(p.best,score);
    if(perfect) this.award(p,'perfect');
    this.addXP(p,xp);Store.saveProfile(p);this.refreshHUD();
    if(typeof Cloud!=='undefined') Cloud.recordActivity({activityId:'quiz',mode:sub,correct:correct||(perfect?5:3),total:total||5,score,xpEarned:xp});
    return {score,best:p.bestBy[sub]||0,newBest:newBest&&score>0};
  },
  /* Tüm yeni konu ve soru etkinlikleri için ortak kayıt */
  finishActivity({activityId,mode='',correct=0,total=0,xp=30,badge=null,score=0,silent=false}){
    const p=Store.profile();
    p.activities=p.activities||{};
    const key=mode?`${activityId}:${mode}`:activityId;
    const prev=p.activities[key]||{bestCorrect:0,total:0,attempts:0};
    p.activities[key]={bestCorrect:Math.max(prev.bestCorrect||0,correct),total:Math.max(prev.total||0,total),attempts:(prev.attempts||0)+1,lastAt:new Date().toISOString()};
    p.stats.answered+=total;
    p.stats.correct+=correct;
    p.stats.games++;
    if(correct>0) this.award(p,'first');
    if(p.stats.correct>=50) this.award(p,'scholar');
    if(badge) this.award(p,badge);
    const localXp=prev.attempts>=1?Math.max(10,Math.round(xp*0.5)):xp;
    this.addXP(p,localXp,{silent});
    Store.saveProfile(p);
    this.refreshHUD();
    if(!silent) UI.toast(`✨ Etkinlik tamamlandı! +${localXp} XP kazandın.`,'good',3500);
    if(typeof Cloud!=='undefined') Cloud.recordActivity({activityId,mode,correct,total,score:score||correct*10,xpEarned:xp});
    return {xp:localXp};
  },
  /* Seviyeli oyunlar (yıldız) */
  finishLevel(game,lvl,stars,total,badgeSome,badgeAll,someN=5){
    const p=Store.profile();
    p.levels[game]=p.levels[game]||{};
    const prev=p.levels[game][lvl]||0;
    const xp=prev?Math.max(0,(stars-prev)*10)+5:20+stars*10;
    p.levels[game][lvl]=Math.max(prev,stars);
    const n=Object.keys(p.levels[game]).length;
    if(badgeSome&&n>=someN) this.award(p,badgeSome);
    if(badgeAll&&n>=total) this.award(p,badgeAll);
    this.addXP(p,xp);Store.saveProfile(p);this.refreshHUD();
    if(typeof Cloud!=='undefined') Cloud.recordActivity({activityId:game,mode:String(lvl),correct:stars,total:3,score:stars*100,xpEarned:xp});
    return {xp};
  },
  levelStars(game){return Store.profile().levels[game]||{};},
  /* Puanlı oyunlar (rekor) */
  finishArcade(game,{score,xp,badge,silent=false}){
    const p=Store.profile();
    p.games[game]=p.games[game]||{best:0,plays:0};
    const g=p.games[game];g.plays++;
    const newBest=score>g.best;if(newBest) g.best=score;
    if(badge) this.award(p,badge);
    this.addXP(p,xp,{silent});Store.saveProfile(p);this.refreshHUD();
    if(typeof Cloud!=='undefined') Cloud.recordActivity({activityId:game,mode:'arcade',correct:Math.min(50,Math.max(1,Math.round(score/10))),total:Math.min(50,Math.max(1,Math.round(score/10))),score,xpEarned:xp});
    return {best:g.best,newBest:newBest&&score>0};
  },
  finishBalance(id,stars,total){
    const p=Store.profile();
    const prev=p.balance[id]||0;
    const xp=prev?Math.max(0,(stars-prev)*10)+5:20+stars*10;
    p.balance[id]=Math.max(prev,stars);
    const n=Object.keys(p.balance).length;
    if(n>=5) this.award(p,'balance5');
    if(n>=total) this.award(p,'balanceAll');
    this.addXP(p,xp);Store.saveProfile(p);this.refreshHUD();
    if(typeof Cloud!=='undefined') Cloud.recordActivity({activityId:'balance',mode:String(id),correct:stars,total:3,score:stars*100,xpEarned:xp});
    return {xp};
  },
  finishAtom(id,total){
    const p=Store.profile();
    if(!p.atomDone.includes(id)){p.atomDone.push(id);this.addXP(p,15);}
    if(p.atomDone.length>=5) this.award(p,'atom5');
    if(p.atomDone.length>=total) this.award(p,'atomAll');
    Store.saveProfile(p);this.refreshHUD();
    if(typeof Cloud!=='undefined') Cloud.recordActivity({activityId:'atom',mode:String(id),correct:1,total:1,score:100,xpEarned:15});
  },
  finishOrbital(id,stars,total){
    const p=Store.profile();
    const prev=p.orbital[id]||0;
    const xp=prev?Math.max(0,(stars-prev)*10)+5:20+stars*10;
    p.orbital[id]=Math.max(prev,stars);
    const n=Object.keys(p.orbital).length;
    if(n>=5) this.award(p,'orb5');
    if(n>=total) this.award(p,'orbAll');
    this.addXP(p,xp);Store.saveProfile(p);this.refreshHUD();
    if(typeof Cloud!=='undefined') Cloud.recordActivity({activityId:'orbital',mode:String(id),correct:stars,total:3,score:stars*100,xpEarned:xp});
    return {xp};
  },
  finishPH(id,total){
    const p=Store.profile();
    if(!p.phDone.includes(id)){p.phDone.push(id);this.addXP(p,20);}
    if(id==='p1') this.award(p,'ph');
    if(p.phDone.length>=total) this.award(p,'phAll');
    Store.saveProfile(p);this.refreshHUD();
    if(typeof Cloud!=='undefined') Cloud.recordActivity({activityId:'ph',mode:String(id),correct:1,total:1,score:100,xpEarned:20});
  },
  finishGas(id,total){
    const p=Store.profile();
    if(!p.gasDone.includes(id)){p.gasDone.push(id);this.addXP(p,15);}
    if(p.gasDone.length>=total) this.award(p,'gasAll');
    Store.saveProfile(p);this.refreshHUD();
    if(typeof Cloud!=='undefined') Cloud.recordActivity({activityId:'gas',mode:String(id),correct:1,total:1,score:100,xpEarned:15});
  },
  refreshHUD(){
    const p=Store.profile();const li=this.levelInfo(p.xp);
    const label=p.name||p.studentCode||'Oyuncu';
    $('#pname').textContent=label;
    $('#avatar').textContent=p.avatar||'🧑‍🔬';
    $('#plevel').innerHTML=`Seviye ${li.L} · ${li.title} · ${p.xp} XP${p.streakDays>=2?`<span class="cloud-streak-pill">🔥 ${p.streakDays}g</span>`:''}`;
    $('#xpfill').style.width=li.pct+'%';
  },
  editProfile(first=false){
    const p=Store.profile();
    const AV=['🧑‍🔬','👩‍🔬','👨‍🔬','🧑‍🎓','👩‍🎓','🧪','📐','🦊','🐼','🐱','🦉','🤖','🚀','🦄','🏆','🧬'];
    let av=p.avatar||'🧑‍🔬';
    const showGoogle=typeof Cloud!=='undefined'&&Cloud.isAvailable()&&!Cloud.isAuthenticated();
    UI.modal({title:first?'👋 Hoş geldin!':'👤 Profil',dismiss:true,
      html:`${showGoogle?`<div style="margin-bottom:14px;padding:12px;border-radius:12px;background:#eef2ff;border:1px solid #c7d2fe;text-align:center">
          <p style="margin:0 0 10px;font-weight:700;color:#002395">Puanların ve rozetlerin bulutta saklansın, öğretmenin ilerlemeni görsün:</p>
          <button type="button" class="cloud-google-btn" id="modal-google-login" style="width:100%">${Cloud.googleIconSVG()}<span>Google ile Giriş Yap</span></button>
          <p class="muted" style="margin:8px 0 0;font-size:12px">veya aşağıdan misafir / akıllı tahta olarak devam et:</p>
        </div>`:''}
        <p class="muted" style="margin-top:0">${first?'Başlamak için okulunu, sınıfını, şubeni ve öğrenci numaranı yaz.':'Profil bilgilerini ve avatarını düzenleyebilirsin.'}</p>
        <div class="pf-form-grid">
          <label>Ad Soyad<input class="inp" id="pn" maxlength="60" placeholder="Örn: Elif Kaya" value="${esc(p.name)}"></label>
          <label>Okul Adı<input class="inp" id="student-school" maxlength="100" placeholder="Örn: Atatürk Anadolu Lisesi" value="${esc(p.schoolName||'')}"></label>
        </div>
        <div class="student-fields">
          <label>Sınıf<select class="inp" id="student-grade" required><option value="">Seç</option>${['9','10','11','12','5','6','7','8'].map(g=>`<option value="${g}" ${String(p.grade)===g?'selected':''}>${g}. sınıf</option>`).join('')}</select></label>
          <label>Şube<input class="inp" id="student-section" maxlength="6" placeholder="A, B, K..." value="${esc(p.section||'')}"></label>
          <label>Öğrenci numarası<input class="inp" id="student-number" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="20" placeholder="1042" autocomplete="off" value="${esc(p.studentNumber)}"></label>
        </div>
        <p class="student-code-preview">Öğrenci kodun: <strong id="student-code" aria-live="polite">—</strong></p>
        <p id="student-error" class="student-error" role="alert" hidden></p>
        <div class="avatar-pick">${AV.map(a=>`<button type="button" class="${a===av?'active':''}" data-a="${a}">${a}</button>`).join('')}</div>`,
      onOpen:(el)=>{
        const gl=$('#modal-google-login',el);
        if(gl) gl.onclick=()=>Cloud.signInWithGoogle();
        const update=()=>{
          const g=$('#student-grade',el).value, s=$('#student-section',el).value.trim().toLocaleUpperCase('tr-TR'), n=$('#student-number',el).value.trim();
          $('#student-code',el).textContent=g&&s&&n?g+s+n:(n||'—');
          $('#student-error',el).hidden=true;
        };
        ['student-grade','student-section','student-number'].forEach(id=>{const field=$('#'+id,el);field.addEventListener('input',update);if(field.tagName==='SELECT')field.addEventListener('change',update);});
        update();
        $$('.avatar-pick button',el).forEach(b=>b.onclick=()=>{av=b.dataset.a;$$('.avatar-pick button',el).forEach(x=>x.classList.toggle('active',x===b));FX.sfx.pop();});
      },
      buttons:[{label:first?'Misafir Başla 🚀':'Kaydet',cls:'btn-good',onClick:(el)=>{
        const grade=$('#student-grade',el).value,section=$('#student-section',el).value.trim().toLocaleUpperCase('tr-TR'),studentNumber=$('#student-number',el).value.trim(),schoolName=$('#student-school',el).value.trim();
        if(!grade){const error=$('#student-error',el);error.textContent='Sınıfını seç.';error.hidden=false;$('#student-grade',el).focus();return false;}
        if(studentNumber&&!(/^[0-9]{1,20}$/.test(studentNumber))){const error=$('#student-error',el);error.textContent='Öğrenci numaranı yalnızca rakamlarla yaz.';error.hidden=false;$('#student-number',el).focus();return false;}
        const payload={name:$('#pn',el).value.trim()||'Oyuncu',schoolName,grade,section,studentNumber,avatar:av};
        Cloud.saveProfile(payload);
        if(first||['menu','dersler'].includes(Router.current())){if(grade==='9'||grade==='10')Menu.chemGrade=Number(grade);App.setSubject('kimya');Router.nav('menu');}
      }}]});
  }
};

/* ---------- Ders seçimi ---------- */
const SubjectPicker = {
  mount(app){
    const p=Store.profile();
    app.innerHTML=`<section class="screen subjects">
      <div class="subj-hero"><h1>Merhaba ${esc(p.name||'')}! <span>Bugün hangi dersi oynamak istersin?</span></h1>
        <p class="sub">Bir ders seç; o dersin oyunları ve simülasyonlarıyla baş başa kal. Dersi istediğin zaman üstteki 📚 düğmesinden değiştirebilirsin.</p></div>
      <div class="subj-grid">
        ${Object.values(SUBJECTS).map(S=>{
          const games=S.sections.reduce((t,s)=>t+s.tiles.filter(x=>!x.href.includes('admin')).length,0);
          return `<button class="subj-card" data-s="${S.id}" style="--c1:${S.c1};--c2:${S.c2}">
            <span class="subj-ico">${S.icon}</span>
            <span class="subj-name">${S.name}</span>
            <span class="subj-level">${S.level}</span>
            <span class="subj-desc">${S.desc}</span>
            <span class="subj-count">🎮 ${games} oyun · 🦸 Maskot: ${S.mascot}</span>
          </button>`;}).join('')}
        ${COMING_SOON.map(c=>`<div class="subj-card soon" style="--c1:${c.c1}"><span class="subj-ico">${c.icon}</span><span class="subj-name">${c.name}</span><span class="subj-level">Yakında</span></div>`).join('')}
      </div>
    </section>`;
    $$('.subj-card[data-s]',app).forEach(b=>{
      b.addEventListener('mouseenter',()=>FX.sfx.bubble());
      b.onclick=()=>{FX.sfx.pop();FX.celebrate(b);App.setSubject(b.dataset.s);setTimeout(()=>Router.nav('menu'),250);};
    });
  }
};

/* ---------- Ders menüsü ---------- */
const Menu = {
  chemGrade:null,
  mount(app){
    const S=App.subject();
    const p=Store.profile();
    const li=Game.levelInfo(p.xp);
    const facts=S.facts();
    const fact=facts[Math.floor(Math.random()*facts.length)];
    const acc=p.stats.answered?Math.round(p.stats.correct/p.stats.answered*100):0;
    const badges=BADGES.filter(b=>b.sub==='all'||b.sub===S.id);
    const owned=badges.filter(b=>p.badges.includes(b.id)).length;
    const tile=t=>{
      const slug=t.href.replace(/^#\/?/,'');
      const done=Object.keys(p.activities||{}).some(k=>k===slug||k.startsWith(slug+':'));
      return `<a class="mode-tile" href="${t.href}" style="--c1:${t.c1};--c2:${t.c2}">${done?'<span class="tile-done-badge">✓ Tamamlandı</span>':''}<span class="tagline">${t.tag}</span><span class="ico">${t.ico}</span><h3>${t.t}</h3><p>${t.d}</p></a>`;
    };
    let extra;
    if(S.id==='kimya') extra=`<div class="mini-stat"><b>${Object.keys(p.balance).length}</b><span>Denkleşen denklem</span></div>`;
    else{
      const st=['mgrafik','mdenklem'].reduce((t,g)=>t+Object.values(p.levels[g]||{}).reduce((a,b)=>a+b,0),0);
      extra=`<div class="mini-stat"><b>${st} ⭐</b><span>Toplanan yıldız</span></div>`;
    }
    app.innerHTML=`<section class="screen menu">
      ${S.id==='kimya'?'<h1 class="screen-title">⚗️ Kimya</h1>':`<div class="hero">
        ${Mascot.svg('happy')}
        <div><h1>Merhaba ${esc(p.name||'')}! <span>${S.greet}</span></h1>
          <p>${S.icon} <b>${S.name}</b> · Seviye ${li.L} · <b>${li.title}</b> — sonraki seviyeye ${li.toNext} XP kaldı.</p>
          <a class="btn switch-subj" href="#/dersler">📚 Dersi değiştir<span class="switch-to">${Object.values(SUBJECTS).filter(o=>o.id!==S.id).map(o=>o.icon+' '+o.name).join(' · ')}</span></a></div>
        <div class="panel fact"><b>💡 Biliyor muydun?</b>${esc(fact)}</div>
      </div>`}
      ${S.id==='kimya'?`<div id="chem-grade-picker"><div class="chem-grade-buttons" role="group" aria-label="Sınıf seç"><button type="button" class="btn" data-chem-grade="9" aria-pressed="false">9. Sınıf</button><button type="button" class="btn" data-chem-grade="10" aria-pressed="false">10. Sınıf</button></div><p class="muted" id="chem-grade-hint">Etkinlikleri görmek için sınıfını seç.</p></div>`:''}
      <div ${S.id==='kimya'?'id="chem-grade-content" hidden':''}>
      ${S.id==='kimya'?'<button type="button" class="btn btn-sm btn-ghost" id="chem-grade-back">← Sınıf seçimine dön</button>':''}
      ${S.sections.map(sec=>`<div ${S.id==='kimya'&&sec.grade?`data-grade-section="${sec.grade}" hidden`:''}>${sec.title?`<h2 class="sec-title">${sec.title}</h2>`:''}<div class="mode-grid">${sec.tiles.map(tile).join('')}</div></div>`).join('')}
      <div class="menu-lower">
        <div class="panel"><h3>🏅 Rozetler (${owned}/${badges.length})</h3><div class="badges">${badges.map(b=>`<div class="badge ${p.badges.includes(b.id)?'':'locked'}" title="${esc(b.desc)}"><div class="bi">${b.icon}</div>${esc(b.name)}</div>`).join('')}</div></div>
        <div class="panel"><h3>📊 İstatistikler</h3><div class="stats-list">
          <div class="mini-stat"><b>${p.bestBy[S.id]||0}</b><span>Arena rekoru</span></div>
          <div class="mini-stat"><b>%${acc}</b><span>Doğruluk</span></div>
          <div class="mini-stat"><b>${p.stats.correct}</b><span>Doğru cevap</span></div>
          ${extra}
        </div></div>
      </div>
      </div>
    </section>`;
    if(S.id==='kimya'){
      const selectGrade=grade=>{
        this.chemGrade=grade;
        $$('[data-grade-section]',app).forEach(section=>section.hidden=+section.dataset.gradeSection!==grade);
        $$('[data-chem-grade]',app).forEach(button=>{const active=+button.dataset.chemGrade===grade;button.classList.toggle('btn-primary',active);button.setAttribute('aria-pressed',String(active));});
        $('#chem-grade-picker',app).hidden=!!grade;
        $('#chem-grade-content',app).hidden=!grade;
      };
      $$('[data-chem-grade]',app).forEach(button=>button.onclick=()=>selectGrade(+button.dataset.chemGrade));
      $('#chem-grade-back',app).onclick=()=>Game.editProfile(true);
      selectGrade(this.chemGrade);
    }
    $$('.mode-tile',app).forEach(t=>t.addEventListener('mouseenter',()=>FX.sfx.bubble()));
  }
};

/* ---------- Yönlendirici ---------- */
const Router = (()=>{
  const screens={dersler:SubjectPicker,menu:Menu,quiz:Quiz,admin:Admin,profile:ProfilePage,teacher:TeacherDashboard,
    groupfinding:GroupFinding,groupfamilies:GroupFamilies,atomnumber:AtomNumberLesson,gaslessons:GasLessons,gasquiz:GasQuiz,idealgas:IdealGasLesson,metallicbond:BondLessons.screens[0],ionicbond:BondLessons.screens[1],covalentbond:BondLessons.screens[2],bondenergy:BondEnergyLesson,lewis:BondLessons.screens[3],polarmolecules:BondLessons.screens[4],apolarmolecules:BondLessons.screens[5],exam9d1y2:Exam9D1Y2,exam9d2y2:Exam9D2Y2,atomtoion:AtomToIon,periodicproperties:PeriodicProperties,chemicalcalculations:ChemicalCalculations,mebkimya10:MEBChemistryBook10,mebkimya9:MEBChemistryBook,molworkshop:MolWorkshop,molpackages:MolPackages,countingshop:CountingShop,yieldpurity:YieldPurity,molvisual:MolVisual,molquiz:MolQuiz,balance:Balance,atom:AtomBuilder,orbital:Orbital,orbitalenergy:OrbitalEnergyQuiz,simetri:KSimetri,periodic:PeriodicHandout,grup:KGrup,redox:RedoxSim,precipitation:PrecipitationSim,acidbase:AcidBaseLesson,ph:PHLab,gaslaws:GasLaws,gas:GasSim,
    mbalon:MBalloon,mpizza:MPizza,msaat:MClock,mgrafik:MGraph,mdenklem:MEquation};
  let current=null,forced=null;
  const parse=h=>(String(h||'').replace(/^#\/?/,'')).split('?')[0];
  const currentName=()=>{
    const n=forced||parse(location.hash);
    if(n) return n;
    return App.subjectId()?'menu':'dersler';
  };
  // Bazı ortamlarda (dosyadan/önizlemeden açılan sayfa) adres çubuğu değişmez; o zaman doğrudan geçiş yaparız.
  function nav(h){
    const name=parse(h)||'menu', before=location.hash;
    try{location.hash='#/'+name;}catch(e){}
    if(location.hash===before||parse(location.hash)!==name){forced=name;go();}
    else forced=null;
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a[href^="#/"]');
    if(!a||e.ctrlKey||e.metaKey) return;
    e.preventDefault();nav(a.getAttribute('href'));
  });
  function go(){
    let name=currentName();
    if(name==='menu'&&!App.subjectId()) name='dersler';
    const owner=Object.values(SUBJECTS).find(S=>S.routes.includes(name));
    if(owner&&owner.id!==App.subjectId()) App.setSubject(owner.id);
    if(owner&&owner.id==='kimya'){
      const section=owner.sections.find(sec=>sec.grade&&sec.tiles.some(tile=>tile.href==='#/'+name));
      if(section)Menu.chemGrade=section.grade;
    }
    const scr=screens[name]||Menu;
    const menuBack=$('#btn-subject-back');
    menuBack.hidden=scr===Menu||scr===SubjectPicker;
    menuBack.textContent='← '+App.subject().name+' menüsüne dön';
    $('#btn-class-back').hidden=menuBack.hidden||App.subject().id!=='kimya';
    if(current&&current.unmount) current.unmount();
    if(typeof FX!=='undefined'&&FX.stopNarration) FX.stopNarration();
    $$('.feedback,.modal-back,.banner,.speech').forEach(f=>f.remove());
    const app=$('#app');app.innerHTML='';
    window.scrollTo(0,0);
    if(typeof Cloud!=='undefined'){
      if(Cloud.isHttp()&&!Cloud.isLoaded()){
        menuBack.hidden=true;$('#btn-class-back').hidden=true;
        Cloud.showLoadingScreen(app);
        return;
      }
      if(Cloud.mustLogin()){
        menuBack.hidden=true;$('#btn-class-back').hidden=true;
        Cloud.showLoginScreen(app);
        return;
      }
      if(Cloud.needsOnboarding()){
        menuBack.hidden=true;$('#btn-class-back').hidden=true;
        Cloud.showOnboardingForm(app);
        return;
      }
    }
    current=scr;
    try{scr.mount(app);}catch(err){console.error(err);app.innerHTML=`<div class="panel">Bir hata oluştu: ${esc(err.message)}</div>`;}
  }
  addEventListener('hashchange',()=>{forced=null;go();});
  return {go,nav,current:currentName};
})();

/* ---------- Başlat ---------- */
(function init(){
  if(window.DERSBAZ_CHEMISTRY_START)App.setSubject('kimya');
  App.applyBrand();
  const sb=$('#btn-sound');
  const syncSound=()=>{sb.textContent=FX.soundOn?'🔊':'🔇';};
  syncSound();
  sb.onclick=()=>{FX.setSound(!FX.soundOn);syncSound();FX.sfx.click();};
  const ra=$('#btn-read-aloud');
  if(ra){
    const syncRead=()=>{const on=FX.isNarrating('page-read');ra.textContent=on?'⏹ Durdur':'🗣️ Sesli dinle';ra.setAttribute('aria-pressed',String(on));ra.classList.toggle('btn-primary',on);ra.classList.toggle('btn-ghost',!on);};
    ra.onclick=()=>{
      if(FX.isNarrating('page-read')){FX.stopNarration();syncRead();return;}
      const clone=$('#app').cloneNode(true);
      clone.querySelectorAll('nav,button,select,input,textarea,svg,script,style,[hidden],.pf-no-print').forEach(el=>el.remove());
      const txt=(clone.textContent||'').replace(/\s+/g,' ').trim();
      if(!txt){UI.toast('Bu ekranda okunacak konu metni bulunamadı.');return;}
      FX.narrate({text:txt,key:'page-read',onEnd:syncRead});
      syncRead();
    };
  }
  $('#btn-full').onclick=()=>{
    if(document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(()=>UI.toast('Tam ekran desteklenmiyor.','bad'));
  };
  $('#player-chip').onclick=()=>Router.nav('profile');
  $('#btn-class-back').onclick=()=>{Menu.chemGrade=null;Router.nav('menu');};
  $('#btn-theme').onclick=()=>App.pickTheme();
  document.documentElement.setAttribute('data-theme',App.theme());
  document.documentElement.toggleAttribute('data-spin',App.spinOn());
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.spin-toggle')){App.setSpin(!App.spinOn());FX.sfx.click();}});
  Iconify.start();
  Router.go();
  if(!Store.persistent) setTimeout(()=>UI.toast('⚠️ Bu tarayıcı, dosyadan açılan sayfalarda kayıt yapmaya izin vermiyor. Oyun çalışır ama ilerleme ve eklenen sorular sayfa kapanınca silinir.','gold',8000),1200);
  Cloud.init().then(cs=>{
    Router.go();
    if(!cs.available&&!Store.profile().grade&&!Store.profile().studentCode){
      setTimeout(()=>Game.editProfile(true),400);
    }
  });
})();

