/* js/exam-9-d1y2.js */
'use strict';
/* =========================================================
   9. Sınıf Kimya · 1. Dönem 2. Yazılı Hazırlık (20 Soru)
   Kapsam: Orbitallerin Bağıl Enerjisi (dahil) → Metalik Bağ (dahil)
   MEB Kontrol Noktası · Tema Sonu · MEB Örnek Senaryoları
   ========================================================= */
const Exam9D1Y2 = (() => {
  const CATS = [
    ['all', 'Tümü (20)'],
    ['bagil_enerji', '📊 Bağıl Enerji (3)'],
    ['dizilim', '💎 Dizilim & Simetri (3)'],
    ['yer_bulma', '🧩 Yer Bulma (3)'],
    ['gruplar', '🗂️ Gruplar (3)'],
    ['iyon', '⚛️ İyonlar (2)'],
    ['periyodik', '🧭 Periyodik Özellik (3)'],
    ['metalik', '🔩 Metalik Bağ (3)']
  ];

  const QUESTIONS = [
    // --- 1. ORBİTALLERİN BAĞIL ENERJİSİ (1–3) ---
    {
      cat: 'bagil_enerji',
      topic: 'Orbitallerin Bağıl Enerjisi · Eşit (n + l)',
      source: 'MEB 1. Dönem 2. Yazılı Senaryo',
      badges: [['3d (3+2=5)', '4p (4+1=5)'], ['5s (5+0=5)', 's=0 · p=1 · d=2']],
      q: 'Çok elektronlu bir atomda 3d, 4p ve 5s orbitallerinin bağıl enerjilerinin büyükten küçüğe sıralaması hangisidir?',
      options: ['3d > 4p > 5s', '4p > 5s > 3d', '5s > 4p > 3d', '5s = 4p = 3d'],
      correct: 2,
      hint: 'Üç orbitalin de n + l toplamı 5’tir; baş kuantum sayısı (n) büyük olanın enerjisi büyüktür.',
      why: 'n + l değerleri eşit (= 5) olduğunda baş kuantum sayısı (n) büyüdükçe bağıl enerji artar: 5s > 4p > 3d.'
    },
    {
      cat: 'bagil_enerji',
      topic: 'Orbitallerin Bağıl Enerjisi · 4s ve 3d',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['4s', 'n=4, l=0'], ['3d', 'n=3, l=2']],
      q: 'Çok elektronlu bir atomda elektronların 3d yerine önce 4s orbitaline yerleşmesinin temel nedeni nedir?',
      options: [
        '4s’nin n + l değeri (4) 3d’nin n + l değerinden (5) küçük olduğundan bağıl enerjisi daha düşüktür.',
        '4s orbitali daha fazla elektron alabildiği için önce dolar.',
        '3d orbitali çekirdeğe 4s’den daha uzaktır.',
        'Hund kuralına göre s orbitalleri her zaman en son dolar.'
      ],
      correct: 0,
      hint: 'Aufbau kuralına göre elektronlar bağıl enerjisi en düşük orbitalden başlayarak yerleşir.',
      why: '4s için n + l = 4, 3d için n + l = 5’tir. 4s’nin bağıl enerjisi daha düşük olduğu için elektronlar önce 4s orbitaline yerleşir.'
    },
    {
      cat: 'bagil_enerji',
      topic: 'Aufbau, Pauli ve Hund Kuralları',
      source: 'MEB Tema Sonu Tarzı',
      badges: [['₇N', '1s² 2s² 2p³'], ['2p: ↑  ↑  ↑', 'Eş enerjili']],
      q: 'Azot (₇N) atomunun 2p alt kabuğundaki 3 elektronun, eş enerjili üç 2p orbitaline birer birer ve paralel spinli (↑ ↑ ↑) yerleşmesi hangi kuralın sonucudur?',
      options: ['Pauli dışlama ilkesi', 'Hund kuralı', 'Kütle korunumu yasası', 'Avogadro yasası'],
      correct: 1,
      hint: 'Eş enerjili orbitallere elektronların önce teker teker ve aynı spinli yerleşmesini açıklayan kuralı hatırla.',
      why: 'Hund kuralına göre eş enerjili orbitallere elektronlar önce aynı spinli olacak şekilde teker teker yerleşir, ardından eşleşir.'
    },

    // --- 2. ELEKTRON DİZİLİMİ VE KÜRESEL SİMETRİ (4–6) ---
    {
      cat: 'dizilim',
      topic: 'Elektron Dizilimi ve Değerlik Elektronları',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['X: 1s² 2s² 2p⁶ 3s² 3p⁵', 'Nötr atom']],
      q: 'Temel hâl elektron dizilimi 1s² 2s² 2p⁶ 3s² 3p⁵ olan nötr X atomunun atom numarası ve değerlik elektron sayısı sırasıyla kaçtır?',
      options: ['15 ve 5', '17 ve 5', '17 ve 7', '18 ve 8'],
      correct: 2,
      hint: 'Toplam elektron sayısı atom numarasına eşittir; en dış katmandaki (3s ve 3p) elektronları topla.',
      why: 'Toplam elektron = 2+2+6+2+5 = 17 (Z = 17, Cl). En dış katman n = 3’te 3s² 3p⁵ → 2 + 5 = 7 değerlik elektronu vardır.'
    },
    {
      cat: 'dizilim',
      topic: 'Küresel Simetri Özelliği',
      source: 'MEB 1. Dönem 2. Yazılı Senaryo',
      badges: [['₄Be · ₇N · ₈O · ₁₀Ne', 's¹, s², p³, p⁶, d⁵, d¹⁰']],
      q: 'Aşağıdaki nötr atomlardan hangisi temel hâlde küresel simetri özelliği göstermez?',
      options: ['₄Be', '₇N', '₈O', '₁₀Ne'],
      correct: 2,
      hint: 'Son orbitalin yarı dolu veya tam dolu olup olmadığını kontrol et.',
      why: '₄Be (2s² tam), ₇N (2p³ yarı) ve ₁₀Ne (2p⁶ tam) küresel simetriktir. ₈O (2p⁴) ne yarı dolu ne tam dolu olduğu için küresel simetri göstermez.'
    },
    {
      cat: 'dizilim',
      topic: 'Krom ve Bakır İstisnaları',
      source: 'MEB Tema Sonu Tarzı',
      badges: [['₂₄Cr', 'Krom'], ['₂₉Cu', 'Bakır']],
      q: 'Krom (₂₄Cr) ve bakır (₂₉Cu) atomlarının doğru temel hâl elektron dizilimleri hangisinde birlikte verilmiştir?',
      options: [
        '₂₄Cr: [Ar] 4s² 3d⁴ · ₂₉Cu: [Ar] 4s² 3d⁹',
        '₂₄Cr: [Ar] 4s¹ 3d⁵ · ₂₉Cu: [Ar] 4s¹ 3d¹⁰',
        '₂₄Cr: [Ar] 4s¹ 3d⁵ · ₂₉Cu: [Ar] 4s² 3d⁹',
        '₂₄Cr: [Ar] 4s² 3d⁴ · ₂₉Cu: [Ar] 4s¹ 3d¹⁰'
      ],
      correct: 1,
      hint: 'Yarı dolu d⁵ ve tam dolu d¹⁰ düzenlerinin sağladığı kararlılığı hatırla.',
      why: '₂₄Cr için [Ar] 4s¹ 3d⁵ (yarı dolu d⁵), ₂₉Cu için [Ar] 4s¹ 3d¹⁰ (tam dolu d¹⁰) daha düşük enerjili temel hâl dizilimleridir.'
    },

    // --- 3. PERİYODİK SİSTEMDE YER BULMA (7–9) ---
    {
      cat: 'yer_bulma',
      topic: 'Periyodik Sistemde Yer Bulma · A Grubu',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['₁₅P', 'Fosfor'], ['Periyot ve Grup?', '']],
      q: 'Atom numarası 15 olan fosfor (₁₅P) elementinin periyodik sistemdeki yeri hangisidir?',
      options: [
        '3. periyot, 3A grubu',
        '3. periyot, 5A grubu',
        '5. periyot, 3A grubu',
        '3. periyot, 5B grubu'
      ],
      correct: 1,
      hint: '₁₅P: 1s² 2s² 2p⁶ 3s² 3p³ — en büyük n periyodu, son katmandaki s + p elektronları A grubunu verir.',
      why: 'En büyük baş kuantum sayısı n = 3 (3. periyot); p ile bittiği için A grubu ve 3s² 3p³ → 2 + 3 = 5A grubudur.'
    },
    {
      cat: 'yer_bulma',
      topic: 'Periyodik Sistemde Yer Bulma · B Grubu',
      source: 'MEB 1. Dönem 2. Yazılı Senaryo',
      badges: [['₂₆Fe', '[Ar] 4s² 3d⁶'], ['Geçiş metali', 'd bloğu']],
      q: 'Temel hâl elektron dizilimi [Ar] 4s² 3d⁶ olan demir (₂₆Fe) elementinin periyodik sistemdeki yeri hangisidir?',
      options: [
        '3. periyot, 6B grubu',
        '4. periyot, 6B grubu',
        '4. periyot, 8A grubu',
        '4. periyot, 8B grubu'
      ],
      correct: 3,
      hint: 'En büyük n = 4 (4. periyot). d ile bittiği için B grubudur; 4s + 3d elektronlarını topla (2 + 6 = 8).',
      why: 'En büyük n = 4 (4. periyot), d ile bittiği için B grubu ve 4s² 3d⁶ → 2 + 6 = 8 olduğundan 8B grubudur.'
    },
    {
      cat: 'yer_bulma',
      topic: 'Helyum İstisnası ve Bloklar',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['₂He', '1s²'], ['İstisna', '']],
      q: 'Temel hâl elektron dizilimi 1s² olan helyum (₂He) elementi için aşağıdakilerden hangisi doğrudur?',
      options: [
        '1. periyot, 2A grubunda yer alan toprak alkali metaldir.',
        '1. periyot, 8A grubunda yer alan s-bloğu soy gazıdır.',
        '2. periyot, 8A grubunda yer alan p-bloğu elementidir.',
        '1. periyot, 2B grubunda yer alan geçiş metalidir.'
      ],
      correct: 1,
      hint: 'Helyum 1s² ile bittiği hâlde son katmanı tam dolu (dublet) olduğu için soy gazlar grubundadır.',
      why: '₂He, s orbitali ile bitmesine (s-bloğu) rağmen kimyasal kararlılığı nedeniyle 1. periyot 8A grubunda yer alan soy gazdır.'
    },

    // --- 4. ELEMENT GRUPLARI VE ÖZELLİKLERİ (10–12) ---
    {
      cat: 'gruplar',
      topic: '1A ve 2A Grubu Metalleri',
      source: 'MEB Tema Sonu Tarzı',
      badges: [['₁₁Na (1A)', 'Alkali metal'], ['₁₂Mg (2A)', 'Toprak alkali']],
      q: '₁₁Na (1A) ve ₁₂Mg (2A) elementleri hakkında aşağıdakilerden hangisi doğrudur?',
      options: [
        'İkisi de ametaldir ve elektron alma eğilimindedir.',
        'Na bileşiklerinde +1, Mg bileşiklerinde +2 yük alır; ikisi de aktif metaldir.',
        'Na’nın değerlik elektron sayısı 2, Mg’nin 1’dir.',
        'İkisi de oda koşullarında gaz hâlindedir.'
      ],
      correct: 1,
      hint: '1A grubu metalleri +1, 2A grubu metalleri +2 iyon yükü alır.',
      why: '₁₁Na (1A) 1 değerlik elektronu vererek Na⁺, ₁₂Mg (2A) 2 değerlik elektronu vererek Mg²⁺ oluşturur; her ikisi de aktif metaldir.'
    },
    {
      cat: 'gruplar',
      topic: '7A Grubu · Halojenler',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['₉F · ₁₇Cl · ₃₅Br · ₅₃I', '7A Halojenler']],
      q: '7A grubunda yer alan halojenler (₉F, ₁₇Cl, ₃₅Br, ₅₃I) için aşağıdakilerden hangisi doğrudur?',
      options: [
        'Değerlik elektron sayıları 7’dir; metallerle tuz oluştururlar ve F bileşiklerinde yalnız −1 değerlik alır.',
        'Tamamı oda koşullarında tek atomlu soy gazdır.',
        'Elektriği çok iyi ileten aktif metallerdir.',
        'Bileşiklerinde daima +7 yük alırlar.'
      ],
      correct: 0,
      hint: 'Halojenlerin “tuz yapıcı” anlamına geldiğini ve florun en elektronegatif element olduğunu hatırla.',
      why: 'Halojenler 7 değerlik elektronlu (ns² np⁵) en aktif ametallerdir; metallerle tuz oluştururlar ve ₉F bileşiklerinde yalnız −1 değerlik alır.'
    },
    {
      cat: 'gruplar',
      topic: '8A Grubu · Soy Gazlar',
      source: 'MEB Tema Sonu Tarzı',
      badges: [['₂He · ₁₀Ne · ₁₈Ar', '8A Soy gazlar']],
      q: '8A grubundaki soy gazlar (₂He, ₁₀Ne, ₁₈Ar) için aşağıdakilerden hangisi doğrudur?',
      options: [
        'Doğada iki atomlu moleküller (He₂, Ne₂) hâlinde bulunurlar.',
        'Oda koşullarında tek atomlu gaz hâlindedirler ve kimyasal tepkimeye girme eğilimleri çok düşüktür.',
        'Su ile şiddetli tepkime vererek baz oluştururlar.',
        'Hepsinin değerlik elektron sayısı 8’dir.'
      ],
      correct: 1,
      hint: 'He’nin değerlik elektron sayısının 2 olduğunu ve soy gazların kararlı yapısını hatırla.',
      why: 'Soy gazların en dış katmanları tam doludur (He: 2, diğerleri: 8); oda koşullarında tek atomlu gaz hâlinde bulunurlar ve çok kararlıdırlar.'
    },

    // --- 5. ATOMDAN İYONA (13–14) ---
    {
      cat: 'iyon',
      topic: 'Katyon, Anyon ve İzoelektronik Tanecikler',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['₁₃Al³⁺', 'Katyon'], ['₈O²⁻', 'Anyon']],
      q: '₁₃Al³⁺ ve ₈O²⁻ iyonlarının elektron sayıları sırasıyla kaçtır?',
      options: ['16 ve 6', '13 ve 8', '10 ve 10', '10 ve 6'],
      correct: 2,
      hint: 'Pozitif yük elektron verildiğini (−), negatif yük elektron alındığını (+) gösterir.',
      why: '₁₃Al³⁺: 13 − 3 = 10 elektron; ₈O²⁻: 8 + 2 = 10 elektron. İki iyonun elektron sayısı eşittir (10).'
    },
    {
      cat: 'iyon',
      topic: 'Geçiş Metalinde İyon Elektron Dizilimi',
      source: 'MEB 1. Dönem 2. Yazılı Örnek Senaryo',
      badges: [['₂₆Fe', '[Ar] 4s² 3d⁶'], ['₂₆Fe²⁺', '2 e⁻ kopar']],
      q: '₂₆Fe atomundan 2 elektron koparılarak Fe²⁺ iyonu oluştuğunda elektronlar hangi orbitalden kopar ve dizilim nasıl olur?',
      options: [
        'En dış katman olan 4s²’den kopar → [Ar] 3d⁶',
        '3d⁶’dan 2 elektron kopar → [Ar] 4s² 3d⁴',
        '3p⁶’dan 2 elektron kopar → [Ar] 4s² 3d⁶',
        '1s²’den 2 elektron kopar → 2s² 2p⁶...'
      ],
      correct: 0,
      hint: 'İyon oluşurken elektronlar her zaman baş kuantum sayısı (n) en büyük olan en dış katmandan kopar.',
      why: '₂₆Fe ([Ar] 4s² 3d⁶) atomunda en dış katman n = 4 (4s²) olduğundan ilk 2 elektron 4s²’den kopar ve Fe²⁺: [Ar] 3d⁶ olur.'
    },

    // --- 6. PERİYODİK ÖZELLİKLER (15–17) ---
    {
      cat: 'periyodik',
      topic: 'Periyodik Özellikler · Atom Yarıçapı',
      source: 'MEB 1. Dönem 2. Yazılı Senaryo',
      badges: [['₁₁Na (3. periyot)', '₁₂Mg (3. periyot)'], ['₁₉K (4. periyot)', 'Atom yarıçapı']],
      q: '₁₁Na, ₁₂Mg ve ₁₉K atomlarının atom yarıçaplarının büyükten küçüğe doğru sıralaması hangisidir?',
      options: ['Mg > Na > K', 'Na > Mg > K', 'K > Mg > Na', 'K > Na > Mg'],
      correct: 3,
      hint: 'Önce katman sayısına (periyot), aynı periyotta ise soldan sağa değişime bak.',
      why: '₁₉K 4. periyotta (4 katman) olduğu için en büyüktür. Aynı 3. periyottaki Na ve Mg’de soldan sağa çap küçüldüğünden Na > Mg → K > Na > Mg.'
    },
    {
      cat: 'periyodik',
      topic: 'Periyodik Özellikler · İyonlaşma Enerjisi İstisnaları',
      source: 'MEB Kontrol Noktası & Tema Sonu',
      badges: [['₄Be (2A) · ₅B (3A)', '2. Periyot'], ['₇N (5A) · ₈O (6A)', 'İstisna']],
      q: '2. periyottaki ₄Be, ₅B, ₇N ve ₈O elementlerinin 1. iyonlaşma enerjileri için hangi karşılaştırma doğrudur?',
      options: [
        'B > Be ve O > N',
        'Be > B ve N > O (küresel simetri istisnaları)',
        'Be = B ve N = O',
        'Be > B fakat O > N'
      ],
      correct: 1,
      hint: '2A > 3A (2s² tam dolu) ve 5A > 6A (2p³ yarı dolu) kuralını (“3 aşağı 5 yukarı”) hatırla.',
      why: '₄Be (2s²) ve ₇N (2p³) küresel simetri kararlılığına sahip olduğundan 1. iyonlaşma enerjileri Be > B ve N > O şeklindedir.'
    },
    {
      cat: 'periyodik',
      topic: 'Periyodik Özellikler · Elektronegatiflik',
      source: 'MEB 1. Dönem 2. Yazılı Senaryo',
      badges: [['₆C · ₇N · ₈O · ₉F', '2. Periyot']],
      q: 'Kimyasal bağdaki ortak elektronları kendine çekme eğilimi (elektronegatifliği) en büyük olan element hangisidir?',
      options: ['₆C', '₇N', '₈O', '₉F'],
      correct: 3,
      hint: 'Aynı periyotta soldan sağa elektronegatiflik artar; periyodik tablonun en elektronegatif elementini seç.',
      why: 'Aynı periyotta sağa doğru yarıçap küçülür ve bağ elektronlarını çekme eğilimi artar. Flor (₉F) periyodik sistemin en elektronegatif elementidir.'
    },

    // --- 7. METALİK BAĞ (18–20) ---
    {
      cat: 'metalik',
      topic: 'Metalik Bağ · Elektron Denizi Modeli',
      source: 'MEB 1. Dönem 2. Yazılı (KİM.9.2.1)',
      badges: [['₂₉Cu · ₁₃Al', 'Metaller'], ['Elektron denizi', '']],
      q: 'Metallerin ısı ve elektriği iyi iletmesi, parlak yüzeyli olması ve tel–levha hâline getirilebilmesi aşağıdakilerden hangisiyle açıklanır?',
      options: [
        'Pozitif metal iyonları ile serbest hareketli değerlik elektronları (elektron denizi) arasındaki metalik bağla',
        'Metal atomları arasında elektron alışverişiyle oluşan iyonik bağla',
        'Metal atomlarının kovalent moleküller oluşturmasıyla',
        'Metallerin nötron sayısının proton sayısından büyük olmasıyla'
      ],
      correct: 0,
      hint: 'Metalik bağın “elektron denizi modeli”ni ve yönsüz çekim özelliğini düşün.',
      why: 'Elektron denizindeki hareketli değerlik elektronları elektrik ve ısı iletkenliğini sağlarken, yönsüz metalik çekim katmanlar kaydığında kırılmayı önler.'
    },
    {
      cat: 'metalik',
      topic: 'Metalik Bağ · Aynı Periyotta Kuvvet Kıyaslaması',
      source: 'MEB Kontrol Noktası (KİM.9.2.1)',
      badges: [['₁₁Na (1A)', '₁₂Mg (2A)'], ['₁₃Al (3A)', '3. Periyot']],
      q: '3. periyottaki ₁₁Na, ₁₂Mg ve ₁₃Al metallerinin metalik bağ kuvveti ve erime noktalarının büyükten küçüğe sıralaması hangisidir?',
      options: ['Na > Mg > Al', 'Mg > Al > Na', 'Al > Mg > Na', 'Na = Mg = Al'],
      correct: 2,
      hint: 'Aynı periyotta soldan sağa çap küçülür, elektron denizine verilen değerlik elektron sayısı (1 → 2 → 3) artar.',
      why: 'Değerlik elektron sayısı ve katyon yükü arttıkça, atom yarıçapı küçüldükçe metalik bağ güçlenir: Al > Mg > Na.'
    },
    {
      cat: 'metalik',
      topic: 'Metalik Bağ · Aynı Grupta Değişim',
      source: 'MEB Tema Sonu (KİM.9.2.1)',
      badges: [['₃Li · ₁₁Na · ₁₉K', '1A Grubu']],
      q: '1A grubundaki ₃Li, ₁₁Na ve ₁₉K metallerinde yukarıdan aşağıya doğru atom yarıçapı arttıkça metalik bağ kuvveti ve erime noktası nasıl değişir?',
      options: [
        'Artar (K > Na > Li).',
        'Azalır (Li > Na > K).',
        'Değişmez; hepsinin erime noktası aynıdır.',
        'Önce azalır, sonra artar.'
      ],
      correct: 1,
      hint: 'Katman sayısı arttıkça çekirdek ile elektron denizi arasındaki elektrostatik çekim zayıflar.',
      why: 'Aynı grupta aşağı indikçe atom yarıçapı büyüdüğü için metalik bağ zayıflar ve erime noktası düşer: Li > Na > K.'
    }
  ];

  let root = null;
  let filter = 'all';
  let view = 'menu';
  let qIdx = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  const solved = new Set();

  const filtered = () => QUESTIONS
    .map((q, i) => ({ q, i }))
    .filter((x) => filter === 'all' || x.q.cat === filter)
    .map((x) => x.i);

  function renderMenu() {
    view = 'menu';
    const list = filtered();
    const pct = Math.round((solved.size / QUESTIONS.length) * 100);

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen">
        <nav class="topic-back">
          <a class="btn btn-sm btn-ghost" href="#/menu">← 9. Sınıf menüsüne dön</a>
          <a class="btn btn-sm btn-ghost" href="#/mebkimya9">📘 9. Sınıf MEB Kitabı</a>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(21px,2.5vw,27px)!important">📝 9. Sınıf · 1. Dönem 2. Yazılı Hazırlık (20 Soru)</h1>
        <p class="sub" style="margin:4px 0 8px"><b>Orbitallerin Bağıl Enerjisi (dahil) → Metalik Bağ (dahil)</b> · MEB Kontrol Noktası, Tema Sonu ve Örnek Senaryo tarzı 20 çoktan seçmeli soru.</p>
        <div class="panel" style="padding:10px 14px;margin:0 0 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;background:#edf4fb;border-left:5px solid #002395">
          <span style="font-size:14px;color:#002395"><b>İlerleme:</b> ${solved.size} / ${QUESTIONS.length} soru tamamlandı · <b>Hazırlık Puanı: ${pct} / 100</b></span>
          <button type="button" class="btn btn-sm btn-primary" id="ex9-start">▶ ${solved.size ? 'Kaldığın yerden devam et' : '1. Sorudan Başla'}</button>
        </div>

        <nav class="topic-back" aria-label="Konu filtresi">
          ${CATS.map(([k, lbl]) => `<button type="button" class="btn btn-sm ${filter === k ? 'btn-primary' : 'btn-ghost'}" data-ex9-filter="${k}">${lbl}</button>`).join('')}
        </nav>

        <div class="pp-question-grid">
          ${list.map((idx) => {
            const q = QUESTIONS[idx];
            const done = solved.has(idx);
            return `<button type="button" class="pp-question-tile ${done ? 'pp-solved' : ''}" data-ex9-open="${idx}">
              <b>${idx + 1}</b>
              <span>${q.topic.split(' · ')[0]}</span>
              <small>${done ? '✓ Tamamlandı' : '4 şıklı soru'}</small>
            </button>`;
          }).join('')}
        </div>
      </section>`;

    root.querySelector('#ex9-start').onclick = () => {
      if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
      const firstUnsolved = list.find((i) => !solved.has(i));
      qIdx = firstUnsolved !== undefined ? firstUnsolved : (list[0] || 0);
      choice = -1;
      wrong = false;
      showHint = false;
      renderQuestion();
    };
    root.querySelectorAll('[data-ex9-filter]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        filter = b.dataset.ex9Filter;
        renderMenu();
      };
    });
    root.querySelectorAll('[data-ex9-open]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        qIdx = +b.dataset.ex9Open;
        choice = -1;
        wrong = false;
        showHint = false;
        renderQuestion();
      };
    });
  }

  function renderQuestion() {
    view = 'question';
    const list = filtered();
    const pos = Math.max(0, list.indexOf(qIdx));
    const q = QUESTIONS[qIdx];
    const ok = choice === q.correct;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen" data-handout-key="exam9d1y2:${qIdx}">
        <nav class="topic-back">
          <button type="button" class="btn btn-sm btn-ghost" id="ex9-list">← 20 soruluk listeye dön</button>
          <span class="tag">${q.source}</span>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(19px,2.2vw,23px)!important">Soru ${qIdx + 1} / ${QUESTIONS.length} · ${q.topic}</h1>
        <p style="margin:2px 0 8px;font-size:13px">Tamamlanan: <b>${solved.size} / ${QUESTIONS.length}</b> (${Math.round((solved.size / QUESTIONS.length) * 100)} / 100 puan)</p>
        <div class="pp-atom-labels">${q.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}</div>
        <h2 style="font-size:clamp(15px,1.85vw,18px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
        <div class="pp-choice-grid">
          ${q.options.map((opt, i) => (ok && i !== q.correct)
            ? ''
            : `<button type="button" class="pp-choice ${ok ? 'pp-correct' : ''}" data-ex9-choice="${i}" ${ok ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`
          ).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${ok ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>` : wrong ? '<p class="pp-retry">Yanlış cevap. İpucuna bakıp tekrar deneyebilirsin.</p>' : ''}
        </div>
        ${!ok ? `<div style="margin:10px 0"><button type="button" class="btn btn-sm btn-ghost" id="ex9-hint">💡 İpucu</button>${showHint ? `<p style="margin:8px 0 0;font-size:14px;color:#002395">${q.hint}</p>` : ''}</div>` : ''}
        <nav class="topic-back" style="margin-top:14px">
          <button type="button" class="btn btn-ghost" id="ex9-prev" ${pos === 0 ? 'disabled' : ''}>← Önceki soru</button>
          <button type="button" class="btn btn-primary" id="ex9-next">${pos >= list.length - 1 ? 'Listeye dön' : 'Sonraki soru →'}</button>
        </nav>
      </section>`;

    root.querySelector('#ex9-list').onclick = renderMenu;
    root.querySelectorAll('[data-ex9-choice]').forEach((b) => {
      b.onclick = () => {
        choice = +b.dataset.ex9Choice;
        wrong = choice !== q.correct;
        if (wrong) {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.wrong();
        } else {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.correct();
          if (!solved.has(qIdx)) {
            solved.add(qIdx);
            if (typeof Game !== 'undefined' && Game.finishActivity) {
              const allDone = solved.size === QUESTIONS.length;
              if (allDone || solved.size % 5 === 0) {
                Game.finishActivity({
                  activityId: 'exam9d1y2',
                  mode: 'exam',
                  correct: solved.size,
                  total: QUESTIONS.length,
                  xp: allDone ? 100 : 30,
                  badge: allDone ? 'groupMaster' : null
                });
              }
            }
          }
        }
        renderQuestion();
      };
    });

    const hb = root.querySelector('#ex9-hint');
    if (hb) hb.onclick = () => { showHint = true; renderQuestion(); };
    root.querySelector('#ex9-prev').onclick = () => { if (pos > 0) { qIdx = list[pos - 1]; choice = -1; wrong = false; showHint = false; renderQuestion(); } };
    root.querySelector('#ex9-next').onclick = () => { if (pos >= list.length - 1) { renderMenu(); return; } qIdx = list[pos + 1]; choice = -1; wrong = false; showHint = false; renderQuestion(); };
  }

  function mount(app) {
    root = app;
    filter = 'all';
    view = 'menu';
    renderMenu();
  }

  function unmount() { root = null; }

  return { mount, unmount };
})();
