/* js/acid-base.js */
'use strict';
/* =========================================================
   Asitler ve Bazlar — 10. Sınıf Kimya (Maarif Modeli)
   Kuvvetli / Zayıf Asit ve Bazlar · Şekilli Nötralleşme
   Tepkimeleri · 8 Dört Şıklı Soru Kartı
   ========================================================= */
const AcidBaseLesson = (() => {
  const STRENGTHS = {
    strongAcid: {
      btn: '🔴 Kuvvetli Asitler',
      title: 'Kuvvetli Asitler (Suda ~%100 İyonlaşır)',
      arrow: 'Tek yönlü ok (→)',
      formula: 'HCl(suda) → H⁺(suda) + Cl⁻(suda)',
      color: '#dc2626',
      bg: '#fee2e2',
      liquid: '#fecaca',
      bulb: 'Parlak yanar (çok iyon → güçlü iletken)',
      list: [
        ['HCl', 'Hidroklorik asit (Tuz ruhu)'],
        ['HBr', 'Hidrobromik asit'],
        ['HI', 'Hidroiyodik asit'],
        ['HNO₃', 'Nitrik asit (Kezzap)'],
        ['H₂SO₄', 'Sülfürik asit (Zaç yağı)'],
        ['HClO₄', 'Perklorik asit']
      ],
      note: 'Kuvvetli asitler suda neredeyse tamamen iyonlarına ayrışır; çözeltide ayrışmamış HCl molekülü kalmaz, bol miktarda H⁺ (H₃O⁺) iyonu bulunur.',
      mode: 'strong_acid'
    },
    weakAcid: {
      btn: '🟡 Zayıf Asitler',
      title: 'Zayıf Asitler (Suda Kısmen İyonlaşır)',
      arrow: 'Çift yönlü denge oku (⇌)',
      formula: 'CH₃COOH(suda) ⇌ H⁺(suda) + CH₃COO⁻(suda)',
      color: '#d97706',
      bg: '#fef3c7',
      liquid: '#fef9c3',
      bulb: 'Sönük yanar (az iyon → zayıf iletken)',
      list: [
        ['CH₃COOH', 'Asetik asit (Sirke asidi)'],
        ['HF', 'Hidroflorik asit (Cam asidi)'],
        ['H₂CO₃', 'Karbonik asit (Gazlı içecek)'],
        ['HCN', 'Hidrojen siyanür'],
        ['HCOOH', 'Formik asit (Karınca asidi)'],
        ['H₃PO₄', 'Fosforik asit']
      ],
      note: 'Zayıf asitlerin büyük çoğunluğu suda molekül hâlinde kalır; yalnızca küçük bir kısmı H⁺ iyonu vererek iyonlaşır. Bu yüzden çift yönlü ok (⇌) ile gösterilir.',
      mode: 'weak_acid'
    },
    strongBase: {
      btn: '🔵 Kuvvetli Bazlar',
      title: 'Kuvvetli Bazlar (Suda ~%100 İyonlaşır)',
      arrow: 'Tek yönlü ok (→)',
      formula: 'NaOH(suda) → Na⁺(suda) + OH⁻(suda)',
      color: '#2563eb',
      bg: '#dbeafe',
      liquid: '#bfdbfe',
      bulb: 'Parlak yanar (çok iyon → güçlü iletken)',
      list: [
        ['NaOH', 'Sodyum hidroksit (Sud kostik)'],
        ['KOH', 'Potasyum hidroksit (Potas kostik)'],
        ['LiOH', 'Lityum hidroksit'],
        ['Ca(OH)₂', 'Kalsiyum hidroksit (Sönmüş kireç)'],
        ['Ba(OH)₂', 'Baryum hidroksit']
      ],
      note: '1A ve ağır 2A grubu metallerinin hidroksitleri kuvvetli bazdır; suda tamamen OH⁻ iyonlarına ayrışırlar.',
      mode: 'strong_base'
    },
    weakBase: {
      btn: '🟢 Zayıf Bazlar',
      title: 'Zayıf Bazlar (Suda Kısmen İyonlaşır)',
      arrow: 'Çift yönlü denge oku (⇌)',
      formula: 'NH₃(suda) + H₂O(s) ⇌ NH₄⁺(suda) + OH⁻(suda)',
      color: '#059669',
      bg: '#d1fae5',
      liquid: '#bbf7d0',
      bulb: 'Sönük yanar (az iyon → zayıf iletken)',
      list: [
        ['NH₃', 'Amonyak (OH⁻ içermez ama suyla tepkimeye girip OH⁻ oluşturur!)'],
        ['Mg(OH)₂', 'Magnezyum hidroksit (Mide şurubu)'],
        ['Fe(OH)₃', 'Demir(III) hidroksit']
      ],
      note: 'Amonyak (NH₃) formülünde OH bulunmamasına rağmen su ile tepkimeye girerek OH⁻ iyonu oluşturduğu için zayıf bir bazdır.',
      mode: 'weak_base'
    }
  };

  const REACTIONS = [
    {
      id: 'hcl_naoh',
      tab: 'HCl + NaOH',
      acidName: 'HCl(suda)',
      baseName: 'NaOH(suda)',
      acidLabel: 'Hidroklorik asit · pH ≈ 1',
      baseLabel: 'Sodyum hidroksit · pH ≈ 13',
      acidIons: [['H⁺', '#f87171'], ['H⁺', '#f87171'], ['Cl⁻', '#a7f3d0'], ['Cl⁻', '#a7f3d0']],
      baseIons: [['OH⁻', '#60a5fa'], ['OH⁻', '#60a5fa'], ['Na⁺', '#fde68a'], ['Na⁺', '#fde68a']],
      spectators: [['Na⁺', '#fde68a'], ['Na⁺', '#fde68a'], ['Cl⁻', '#a7f3d0'], ['Cl⁻', '#a7f3d0']],
      waterCount: 2,
      salt: 'NaCl',
      saltName: 'Sodyum klorür (Yemek tuzu)',
      eq: 'HCl(suda) + NaOH(suda) → NaCl(suda) + H₂O(s)',
      netEq: 'H⁺(suda) + OH⁻(suda) → H₂O(s)',
      specText: 'Na⁺ ve Cl⁻',
      ratioNote: '1 mol HCl (1 mol H⁺) + 1 mol NaOH (1 mol OH⁻) → 1 mol NaCl + 1 mol H₂O.'
    },
    {
      id: 'hno3_koh',
      tab: 'HNO₃ + KOH',
      acidName: 'HNO₃(suda)',
      baseName: 'KOH(suda)',
      acidLabel: 'Nitrik asit · pH ≈ 1',
      baseLabel: 'Potasyum hidroksit · pH ≈ 13',
      acidIons: [['H⁺', '#f87171'], ['H⁺', '#f87171'], ['NO₃⁻', '#bfdbfe'], ['NO₃⁻', '#bfdbfe']],
      baseIons: [['OH⁻', '#60a5fa'], ['OH⁻', '#60a5fa'], ['K⁺', '#fcd34d'], ['K⁺', '#fcd34d']],
      spectators: [['K⁺', '#fcd34d'], ['K⁺', '#fcd34d'], ['NO₃⁻', '#bfdbfe'], ['NO₃⁻', '#bfdbfe']],
      waterCount: 2,
      salt: 'KNO₃',
      saltName: 'Potasyum nitrat',
      eq: 'HNO₃(suda) + KOH(suda) → KNO₃(suda) + H₂O(s)',
      netEq: 'H⁺(suda) + OH⁻(suda) → H₂O(s)',
      specText: 'K⁺ ve NO₃⁻',
      ratioNote: '1 mol HNO₃ (1 mol H⁺) + 1 mol KOH (1 mol OH⁻) → 1 mol KNO₃ + 1 mol H₂O.'
    },
    {
      id: 'h2so4_naoh',
      tab: 'H₂SO₄ + 2NaOH',
      acidName: 'H₂SO₄(suda)',
      baseName: '2NaOH(suda)',
      acidLabel: 'Sülfürik asit (2 H⁺ verir)',
      baseLabel: 'Sodyum hidroksit (2 OH⁻)',
      acidIons: [['H⁺', '#f87171'], ['H⁺', '#f87171'], ['SO₄²⁻', '#fdba74']],
      baseIons: [['OH⁻', '#60a5fa'], ['OH⁻', '#60a5fa'], ['Na⁺', '#fde68a'], ['Na⁺', '#fde68a']],
      spectators: [['Na⁺', '#fde68a'], ['Na⁺', '#fde68a'], ['SO₄²⁻', '#fdba74']],
      waterCount: 2,
      salt: 'Na₂SO₄',
      saltName: 'Sodyum sülfat',
      eq: 'H₂SO₄(suda) + 2NaOH(suda) → Na₂SO₄(suda) + 2H₂O(s)',
      netEq: 'H⁺(suda) + OH⁻(suda) → H₂O(s)',
      specText: 'Na⁺ ve SO₄²⁻',
      ratioNote: '1 mol H₂SO₄ 2 mol H⁺ verdiği için tam nötralleşmede 2 mol NaOH gerekir ve 2 mol H₂O oluşur!'
    }
  ];

  const QUESTIONS = [
    {
      topic: 'Kuvvetli ve Zayıf Asitler',
      badges: [['HCl, HNO₃, H₂SO₄', 'Kuvvetli'], ['CH₃COOH, HF', 'Zayıf']],
      q: 'Aşağıdakilerden hangisi suda kısmen iyonlaşan bir zayıf asittir?',
      options: ['HCl (Hidroklorik asit)', 'HNO₃ (Nitrik asit)', 'CH₃COOH (Asetik asit)', 'H₂SO₄ (Sülfürik asit)'],
      correct: 2,
      hint: 'Sirke asidinin suda çift yönlü ok (⇌) ile kısmen iyonlaştığını hatırla.',
      why: 'CH₃COOH (sirke asidi) zayıf asittir; suda kısmen iyonlaşır. HCl, HNO₃ ve H₂SO₄ kuvvetli asitlerdir.'
    },
    {
      topic: 'Kuvvetli ve Zayıf Asitler',
      badges: [['Kuvvetli asit', '%100 iyonlaşma'], ['Zayıf asit', 'Kısmi iyonlaşma']],
      q: 'Aynı derişimli HCl (kuvvetli asit) ve CH₃COOH (zayıf asit) çözeltileri karşılaştırıldığında hangisi doğrudur?',
      options: [
        'HCl çözeltisinde daha fazla H⁺ iyonu bulunur ve elektriği daha iyi iletir.',
        'CH₃COOH suda %100 iyonlaşır.',
        'İkisinin de iletkenliği her zaman sıfırdır.',
        'HCl molekülleri suda hiç iyonlaşmadan kalır.'
      ],
      correct: 0,
      hint: 'Kuvvetli asit suda tamamen iyonlaştığı için çözeltideki toplam iyon sayısı daha fazladır.',
      why: 'HCl suda ~%100 iyonlaşarak çok sayıda H⁺ ve Cl⁻ oluşturur; bu yüzden aynı derişimde elektriği CH₃COOH’ten çok daha iyi iletir.'
    },
    {
      topic: 'Zayıf Bazlar',
      badges: [['NH₃', 'Amonyak'], ['H₂O ile tepkime', 'OH⁻ oluşumu']],
      q: 'Formülünde OH grubu bulunmamasına rağmen suda OH⁻ iyonu oluşturduğu için zayıf baz özelliği gösteren madde hangisidir?',
      options: ['HCl', 'NH₃ (Amonyak)', 'NaCl', 'CH₄'],
      correct: 1,
      hint: 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ tepkimesini hatırla.',
      why: 'Amonyak (NH₃) su molekülünden H⁺ alarak NH₄⁺ ve OH⁻ iyonlarını oluşturur; susuz baz olarak bilinen zayıf bir bazdır.'
    },
    {
      topic: 'Asit–Baz Tepkimesi (Nötralleşme)',
      badges: [['Asit + Baz', '→ Tuz + Su']],
      q: 'Sulu ortamda bir asit ile bir bazın tepkimeye girerek tuz ve su oluşturmasına ne ad verilir?',
      options: ['Çökelme tepkimesi', 'Nötralleşme tepkimesi', 'Yanma tepkimesi', 'Analiz (ayrışma) tepkimesi'],
      correct: 1,
      hint: 'H⁺ ile OH⁻ iyonları birleşip nötr su (H₂O) molekülünü oluşturur.',
      why: 'Sulu asit ve baz çözeltilerinin tuz ve su oluşturarak gerçekleştirdiği tepkimelere nötralleşme tepkimesi denir.'
    },
    {
      topic: 'Net İyon Denklemi',
      badges: [['HCl + NaOH', '→ NaCl + H₂O']],
      q: 'HCl(suda) + NaOH(suda) → NaCl(suda) + H₂O(s) nötralleşme tepkimesinin net iyon denklemi hangisidir?',
      options: [
        'Na⁺(suda) + Cl⁻(suda) → NaCl(suda)',
        'H⁺(suda) + OH⁻(suda) → H₂O(s)',
        'HCl(suda) → H⁺(suda) + Cl⁻(suda)',
        'NaOH(suda) → Na⁺(suda) + OH⁻(suda)'
      ],
      correct: 1,
      hint: 'Seyirci iyonlar (Na⁺ ve Cl⁻) sadeleştirildiğinde suyu oluşturan iyonlar kalır.',
      why: 'Kuvvetli asit–kuvvetli baz nötralleşme tepkimelerinin ortak net iyon denklemi H⁺(suda) + OH⁻(suda) → H₂O(s)’dir.'
    },
    {
      topic: 'Tepkime Ürünleri',
      badges: [['HNO₃ + KOH', '→ ? + H₂O']],
      q: 'HNO₃(suda) + KOH(suda) tepkimesinden oluşan tuzun formülü hangisidir?',
      options: ['NaCl', 'KNO₃', 'K₂SO₄', 'CaCl₂'],
      correct: 1,
      hint: 'Bazdan gelen katyon (K⁺) ile asitten gelen anyon (NO₃⁻) birleşir.',
      why: 'Bazın katyonu K⁺ ile asidin anyonu NO₃⁻ birleşerek KNO₃ (potasyum nitrat) tuzunu oluşturur; H⁺ ile OH⁻ ise H₂O olur.'
    },
    {
      topic: 'Stokiyometrik Nötralleşme',
      badges: [['H₂SO₄', '2 mol H⁺ verir'], ['NaOH', '1 mol OH⁻ verir']],
      q: '1 mol H₂SO₄ çözeltisini tam olarak nötralleştirmek için kaç mol NaOH gerekir?',
      options: ['0,5 mol', '1 mol', '2 mol', '3 mol'],
      correct: 2,
      hint: 'Tam nötralleşmede n(H⁺) = n(OH⁻) olmalıdır.',
      why: '1 mol H₂SO₄ suya 2 mol H⁺ verir; tam nötralleşme için 2 mol OH⁻, yani 2 mol NaOH gerekir (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O).'
    },
    {
      topic: 'İndikatör ve pH',
      badges: [['pH < 7', 'Asit'], ['pH > 7', 'Baz']],
      q: '25 °C’de pH değeri 2 olan bir sulu çözelti için aşağıdakilerden hangisi doğrudur?',
      options: [
        'Baziktir ve kırmızı turnusolu maviye çevirir.',
        'Nötrdür ve saf sudur.',
        'Asidiktir ve mavi turnusolu kırmızıya çevirir.',
        'Suda yalnızca OH⁻ iyonu içerir.'
      ],
      correct: 2,
      hint: '25 °C’de pH < 7 olan çözeltiler asidiktir.',
      why: 'pH = 2 < 7 olduğu için çözelti asidiktir ve mavi turnusol kâğıdını kırmızıya çevirir.'
    }
  ];

  let root = null;
  let tab = 'lesson';        // 'lesson' | 'quiz'
  let strengthKey = 'strongAcid';
  let rxIdx = 0;
  let rxStage = 0;           // 0: ayrı kaplar, 1: karıştır/birleşme, 2: tuz + su (pH=7)
  let showInfo = false;
  let qView = 'menu';
  let qIdx = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  const solved = new Set();

  function ionCircle(x, y, label, fill) {
    return `<g><circle cx="${x}" cy="${y}" r="20" fill="${fill}" stroke="#334155" stroke-width="1.6"/>`
      + `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="${label.length > 4 ? 9.5 : 12}" font-weight="800" fill="#0f172a">${label}</text></g>`;
  }

  function waterMol(x, y) {
    return `<g transform="translate(${x} ${y})">
      <circle cx="0" cy="0" r="14" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>
      <circle cx="-13" cy="11" r="8.5" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
      <circle cx="13" cy="11" r="8.5" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
      <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">O</text>
      <text x="-13" y="14" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">H</text>
      <text x="13" y="14" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">H</text>
      <text x="0" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#002395">H₂O</text>
    </g>`;
  }

  function strengthSVG(st) {
    const isStrong = st.mode === 'strong_acid' || st.mode === 'strong_base';
    let particles = '';
    if (st.mode === 'strong_acid') {
      const pts = [[110, 115], [190, 145], [275, 118], [135, 190], [240, 195]];
      particles = pts.map(([x, y]) => ionCircle(x - 18, y, 'H⁺', '#f87171') + ionCircle(x + 22, y + 6, 'Cl⁻', '#a7f3d0')).join('');
    } else if (st.mode === 'weak_acid') {
      // 4 intact CH3COOH molecules + only 1 dissociated pair
      const intact = [[115, 118], [215, 122], [125, 185], [225, 190]];
      particles = intact.map(([x, y]) =>
        `<g transform="translate(${x} ${y})"><rect x="-36" y="-15" width="72" height="30" rx="15" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/><text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#78350f">CH₃COOH</text></g>`
      ).join('') + ionCircle(292, 130, 'H⁺', '#f87171') + ionCircle(292, 184, 'Ac⁻', '#fdba74');
    } else if (st.mode === 'strong_base') {
      const pts = [[110, 115], [190, 145], [275, 118], [135, 190], [240, 195]];
      particles = pts.map(([x, y]) => ionCircle(x - 18, y, 'Na⁺', '#fde68a') + ionCircle(x + 22, y + 6, 'OH⁻', '#60a5fa')).join('');
    } else {
      const intact = [[115, 118], [210, 125], [125, 188], [220, 192]];
      particles = intact.map(([x, y]) =>
        `<g transform="translate(${x} ${y})"><rect x="-26" y="-14" width="52" height="28" rx="14" fill="#bbf7d0" stroke="#047857" stroke-width="1.8"/><text y="4" text-anchor="middle" font-size="12" font-weight="800" fill="#064e3b">NH₃</text></g>`
      ).join('') + ionCircle(290, 130, 'NH₄⁺', '#c4b5fd') + ionCircle(290, 184, 'OH⁻', '#60a5fa');
    }

    // Conductivity bulb indicator on the right
    const glow = isStrong ? '#facc15' : '#fef08a';
    const rays = isStrong
      ? '<g stroke="#eab308" stroke-width="3" stroke-linecap="round"><line x1="470" y1="30" x2="470" y2="14"/><line x1="432" y1="45" x2="420" y2="34"/><line x1="508" y1="45" x2="520" y2="34"/><line x1="420" y1="78" x2="405" y2="78"/><line x1="520" y1="78" x2="535" y2="78"/></g>'
      : '';

    return `<svg class="ab-svg" viewBox="0 0 580 245" role="img" aria-label="${st.title} iyonlaşma modeli">
      <!-- Beher -->
      <path d="M55 48 V212 Q55 224 67 224 H333 Q345 224 345 212 V48" fill="none" stroke="#475569" stroke-width="4"/>
      <path d="M59 80 H341 V210 Q341 220 331 220 H69 Q59 220 59 210 Z" fill="${st.liquid}" opacity=".75"/>
      <text x="200" y="34" text-anchor="middle" fill="${st.color}" font-size="15" font-weight="900">${st.formula}</text>
      ${particles}

      <!-- İletkenlik ampulü -->
      ${rays}
      <circle cx="470" cy="78" r="28" fill="${glow}" fill-opacity="${isStrong ? 0.95 : 0.35}" stroke="#a16207" stroke-width="2.5"/>
      <rect x="458" y="106" width="24" height="14" rx="3" fill="#64748b"/>
      <text x="470" y="83" text-anchor="middle" fill="#713f12" font-size="12" font-weight="900">${isStrong ? 'PARLAK' : 'SÖNÜK'}</text>
      <text x="470" y="144" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="800">${isStrong ? '~%100 İyonlaşma' : 'Kısmi İyonlaşma'}</text>
      <text x="470" y="164" text-anchor="middle" fill="#475569" font-size="11.5">${st.arrow}</text>
      <rect x="376" y="178" width="188" height="44" rx="10" fill="${st.bg}" stroke="${st.color}" stroke-width="1.5"/>
      <text x="470" y="197" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="800">${isStrong ? 'Çözeltide çok iyon var' : 'Çoğu molekül hâlinde kalır'}</text>
      <text x="470" y="213" text-anchor="middle" fill="#334155" font-size="11">${isStrong ? 'Elektriği güçlü iletir' : 'Elektriği zayıf iletir'}</text>
    </svg>`;
  }

  function reactionSVG(rx) {
    let body = '';
    if (rxStage === 0) {
      // Two separate beakers: Acid (left, reddish) & Base (right, bluish)
      body += `
        <path d="M50 65 V280 Q50 292 62 292 H308 Q320 292 320 280 V65" fill="none" stroke="#475569" stroke-width="4"/>
        <path d="M54 102 H316 V278 Q316 288 306 288 H64 Q54 288 54 278 Z" fill="#fee2e2" opacity=".9"/>
        <text x="185" y="34" text-anchor="middle" fill="#dc2626" font-size="18" font-weight="900">ASİT · ${rx.acidName}</text>
        <text x="185" y="54" text-anchor="middle" fill="#7f1d1d" font-size="13" font-weight="700">${rx.acidLabel}</text>

        <text x="380" y="190" text-anchor="middle" fill="#002395" font-size="34" font-weight="900">+</text>

        <path d="M440 65 V280 Q440 292 452 292 H698 Q710 292 710 280 V65" fill="none" stroke="#475569" stroke-width="4"/>
        <path d="M444 102 H706 V278 Q706 288 696 288 H454 Q444 288 444 278 Z" fill="#dbeafe" opacity=".9"/>
        <text x="575" y="34" text-anchor="middle" fill="#1d4ed8" font-size="18" font-weight="900">BAZ · ${rx.baseName}</text>
        <text x="575" y="54" text-anchor="middle" fill="#1e3a8a" font-size="13" font-weight="700">${rx.baseLabel}</text>`;

      rx.acidIons.forEach((d, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        body += ionCircle(135 + col * 100, 155 + row * 72, d[0], d[1]);
      });
      rx.baseIons.forEach((d, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        body += ionCircle(525 + col * 100, 155 + row * 72, d[0], d[1]);
      });
    } else if (rxStage === 1) {
      // Mixing: H+ and OH- colliding in the middle to form H2O!
      body += `
        <path d="M110 62 V285 Q110 298 122 298 H638 Q650 298 650 285 V62" fill="none" stroke="#475569" stroke-width="4"/>
        <path d="M114 96 H646 V283 Q646 294 635 294 H125 Q114 294 114 283 Z" fill="#f3e8ff" opacity=".88"/>
        <text x="380" y="34" text-anchor="middle" fill="#6d28d9" font-size="17" font-weight="900">Nötralleşme anı: H⁺ ve OH⁻ birleşerek H₂O oluşturur!</text>
        <text x="380" y="54" text-anchor="middle" fill="#4c1d95" font-size="13" font-weight="700">Isı açığa çıkar (ekzotermik) · Seyirci iyonlar tepkimeye girmez</text>

        <!-- Central pairing box -->
        <rect x="215" y="114" width="330" height="90" rx="14" fill="#fffbeb" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 4"/>
        ${ionCircle(270, 158, 'H⁺', '#f87171')}
        <text x="315" y="165" text-anchor="middle" fill="#b45309" font-size="22" font-weight="900">+</text>
        ${ionCircle(360, 158, 'OH⁻', '#60a5fa')}
        <text x="415" y="165" text-anchor="middle" fill="#15803d" font-size="24" font-weight="900">→</text>
        ${waterMol(480, 152)}

        <!-- Spectator ions below -->
        ${rx.spectators.map((d, i) => ionCircle(210 + i * 110, 252, d[0], d[1])).join('')}
        <text x="380" y="324" text-anchor="middle" fill="#475569" font-size="13" font-weight="800">Seyirci iyonlar (${rx.specText}) çözeltide serbest kalır.</text>`;
    } else {
      // Neutralized: pH = 7 greenish-clear solution with H2O molecules + dissolved salt ions
      body += `
        <path d="M110 62 V285 Q110 298 122 298 H638 Q650 298 650 285 V62" fill="none" stroke="#15803d" stroke-width="4"/>
        <path d="M114 96 H646 V283 Q646 294 635 294 H125 Q114 294 114 283 Z" fill="#dcfce7" opacity=".88"/>
        <text x="380" y="34" text-anchor="middle" fill="#15803d" font-size="18" font-weight="900">Nötr Çözelti (pH ≈ 7) · ${rx.salt}(suda) + ${rx.waterCount === 2 ? '2' : ''}H₂O(s)</text>
        <text x="380" y="54" text-anchor="middle" fill="#166534" font-size="13" font-weight="700">Asit ve baz tükendi → Tuz çözeltisi (${rx.saltName}) ve su oluştu!</text>

        <!-- Water molecules -->
        ${waterMol(275, 148)}
        ${waterMol(485, 148)}

        <!-- Dissolved salt ions -->
        ${rx.spectators.map((d, i) => ionCircle(210 + i * 110, 245, d[0], d[1])).join('')}

        <!-- Result badge -->
        <rect x="200" y="308" width="360" height="30" rx="15" fill="#15803d"/>
        <text x="380" y="328" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">Su buharlaştırılırsa katı ${rx.salt} tuzu elde edilir!</text>`;
    }

    return `<svg class="ab-svg" viewBox="0 0 760 346" role="img" aria-label="${rx.eq} nötralleşme tepkimesi şekilli anlatımı">${body}</svg>`;
  }

  function topBar() {
    return `
      <div class="rx-head-row">
        <div>
          <span class="tag">10. sınıf · Asitler ve Bazlar</span>
          <h1 class="screen-title" style="font-size:clamp(21px,2.5vw,27px)!important">🧪 Asitler, Bazlar ve Nötralleşme</h1>
          <p class="sub" style="margin:2px 0 6px">Kuvvetli–zayıf asit ve bazları karşılaştır, asit–baz tepkimelerini şekilli olarak incele.</p>
        </div>
        <div class="rx-head-actions">
          <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-gold'}" id="ab-info-btn" aria-expanded="${showInfo}">${showInfo ? '📘 Ön Bilgiyi Gizle' : '📘 Ön Bilgi'}</button>
        </div>
      </div>
      ${showInfo ? `<div class="panel rx-preinfo" style="margin-bottom:10px">
        <h3>📘 Ön Bilgi · 10. Sınıf Asit ve Bazlar</h3>
        <ul style="margin:6px 0;padding-left:18px;font-size:13.5px;line-height:1.5">
          <li><b>Asit:</b> Suda çözündüğünde <b>H⁺ (H₃O⁺)</b> iyonu verir; tatları ekşidir, mavi turnusolu kırmızıya çevirir (25 °C’de pH &lt; 7).</li>
          <li><b>Baz:</b> Suda çözündüğünde <b>OH⁻</b> iyonu verir; ele kayganlık hissi verir, kırmızı turnusolu maviye çevirir (25 °C’de pH &gt; 7).</li>
          <li><b>Kuvvetli vs Zayıf:</b> Suda ~%100 iyonlaşanlar <b>kuvvetli (→)</b>, kısmen iyonlaşanlar <b>zayıf (⇌)</b> asit/bazdır.</li>
          <li><b>Nötralleşme:</b> <b>Asit + Baz → Tuz + Su</b>. Ortak net iyon denklemi: <b>H⁺(suda) + OH⁻(suda) → H₂O(s)</b>.</li>
        </ul>
      </div>` : ''}
      <nav class="topic-back pf-no-print" style="margin-bottom:10px">
        <button type="button" class="btn btn-sm ${tab === 'lesson' ? 'btn-primary' : 'btn-ghost'}" id="ab-tab-lesson">📖 Konu &amp; Şekilli Anlatım</button>
        <button type="button" class="btn btn-sm ${tab === 'quiz' ? 'btn-primary' : 'btn-ghost'}" id="ab-tab-quiz">🎯 Soru Kartları (${solved.size}/${QUESTIONS.length})</button>
        <a class="btn btn-sm btn-ghost" href="#/ph">💧 pH Laboratuvarı</a>
      </nav>`;
  }

  function bindTop() {
    root.querySelector('#ab-info-btn').onclick = () => { showInfo = !showInfo; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
    root.querySelector('#ab-tab-lesson').onclick = () => { tab = 'lesson'; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
    root.querySelector('#ab-tab-quiz').onclick = () => { tab = 'quiz'; qView = 'menu'; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
  }

  function renderLesson() {
    const st = STRENGTHS[strengthKey];
    const rx = REACTIONS[rxIdx];

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen" data-handout-key="acidbase:${strengthKey}:${rxIdx}:${rxStage}">
        ${topBar()}

        <!-- BÖLÜM 1: KUVVETLİ VE ZAYIF ASİTLER / BAZLAR (AYRI BUTONLAR) -->
        <article class="panel ab-section">
          <h2>1. Kuvvetli ve Zayıf Asitler · Bazlar</h2>
          <p class="ab-sub">Aşağıdaki butonlardan birini seçerek suda iyonlaşma modelini ve günlük/laboratuvar örneklerini incele:</p>
          <div class="ab-str-btns" role="group" aria-label="Asit ve baz kuvveti seç">
            ${Object.entries(STRENGTHS).map(([k, v]) =>
              `<button type="button" class="btn btn-sm ${strengthKey === k ? 'btn-primary' : 'btn-ghost'} ab-str-btn" data-ab-str="${k}" aria-pressed="${strengthKey === k}">${v.btn}</button>`
            ).join('')}
          </div>

          <div class="ab-str-grid">
            <div class="ab-svg-wrap">${strengthSVG(st)}</div>
            <div class="ab-list-box" style="border-color:${st.color};background:${st.bg}">
              <h3 style="color:${st.color}">${st.title}</h3>
              <ul class="ab-chem-list">
                ${st.list.map(([f, n]) => `<li><b>${f}</b> — ${n}</li>`).join('')}
              </ul>
              <p class="ab-note">${st.note}</p>
            </div>
          </div>
        </article>

        <!-- BÖLÜM 2: ASİT–BAZ TEPKİMELERİ ŞEKİLLİ ANLATIM -->
        <article class="panel ab-section">
          <h2>2. Asit–Baz (Nötralleşme) Tepkimeleri · Şekilli Anlatım</h2>
          <p class="ab-sub">Bir tepkime seç, ardından adım butonlarına basarak <b>H⁺ + OH⁻ → H₂O</b> oluşumunu ve tuz iyonlarını izle:</p>

          <div class="mv-tabs" style="margin:6px 0 8px">
            ${REACTIONS.map((r, i) => `<button type="button" class="btn btn-sm ${i === rxIdx ? 'btn-primary' : 'btn-ghost'}" data-ab-rx="${i}">${r.tab}</button>`).join('')}
          </div>

          <div class="cp-steps" role="group" aria-label="Nötralleşme adımları">
            ${['Asit ve Baz ayrı', 'Karıştır (H⁺ + OH⁻)', 'Tuz + Su (pH = 7)'].map((t, i) =>
              `<button type="button" class="cp-step-btn ${rxStage === i ? 'cp-active' : ''}" data-ab-stage="${i}" aria-pressed="${rxStage === i}">${i + 1}. ${t}</button>`
            ).join('')}
            <button type="button" class="cp-step-btn cp-reset-btn" id="ab-rx-reset">↺ Sıfırla</button>
          </div>

          <div class="ab-svg-wrap">${reactionSVG(rx)}</div>

          <div class="ab-eq-card">
            <div><small>Tepkime denklemi</small><b>${rx.eq}</b></div>
            <div><small>Net iyon denklemi</small><b style="color:#dc2626">${rx.netEq}</b></div>
            <div><small>Seyirci iyonlar</small><b>${rx.specText} (${rx.saltName})</b></div>
          </div>
          <p class="ab-note" style="margin:8px 0 0">${rx.ratioNote}</p>
        </article>

        <div style="margin-top:12px">
          <button type="button" class="btn btn-primary" id="ab-go-quiz">🎯 Şimdi 8 Soru Kartını Çöz →</button>
        </div>
      </section>`;

    bindTop();
    root.querySelectorAll('[data-ab-str]').forEach((b) => {
      b.onclick = () => {
        strengthKey = b.dataset.abStr;
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        renderLesson();
      };
    });
    root.querySelectorAll('[data-ab-rx]').forEach((b) => {
      b.onclick = () => {
        rxIdx = +b.dataset.abRx;
        rxStage = 0;
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        renderLesson();
      };
    });
    root.querySelectorAll('[data-ab-stage]').forEach((b) => {
      b.onclick = () => {
        rxStage = +b.dataset.abStage;
        if (typeof FX !== 'undefined' && FX.sfx) (rxStage ? FX.sfx.pop : FX.sfx.click)();
        renderLesson();
      };
    });
    root.querySelector('#ab-rx-reset').onclick = () => {
      rxStage = 0;
      if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
      renderLesson();
    };
    root.querySelector('#ab-go-quiz').onclick = () => {
      tab = 'quiz';
      qView = 'menu';
      if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
      render();
    };
  }

  function renderQuizMenu() {
    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen">
        ${topBar()}
        <p class="sub" style="margin:4px 0 10px">${QUESTIONS.length} dört şıklı soru · Tamamlanan: <b>${solved.size} / ${QUESTIONS.length}</b></p>
        <div class="pp-question-grid">
          ${QUESTIONS.map((q, i) => {
            const done = solved.has(i);
            return `<button type="button" class="pp-question-tile ${done ? 'pp-solved' : ''}" data-ab-open="${i}">
              <b>${i + 1}</b>
              <span>${q.topic}</span>
              <small>${done ? '✓ Tamamlandı' : '4 şıklı soru'}</small>
            </button>`;
          }).join('')}
        </div>
      </section>`;

    bindTop();
    root.querySelectorAll('[data-ab-open]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        qIdx = +b.dataset.abOpen;
        choice = -1;
        wrong = false;
        showHint = false;
        qView = 'question';
        renderQuizQuestion();
      };
    });
  }

  function renderQuizQuestion() {
    const q = QUESTIONS[qIdx];
    const ok = choice === q.correct;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen" data-handout-key="acidbase:q:${qIdx}">
        <nav class="topic-back">
          <button type="button" class="btn btn-sm btn-ghost" id="ab-q-list">← Soru kartlarına dön</button>
          <button type="button" class="btn btn-sm btn-ghost" id="ab-q-lesson">📖 Konuya dön</button>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(20px,2.3vw,24px)!important">${q.topic} · Soru ${qIdx + 1} / ${QUESTIONS.length}</h1>
        <div class="pp-atom-labels">${q.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}</div>
        <h2 style="font-size:clamp(15.5px,1.9vw,18.5px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
        <div class="pp-choice-grid">
          ${q.options.map((opt, i) => (ok && i !== q.correct)
            ? ''
            : `<button type="button" class="pp-choice ${ok ? 'pp-correct' : ''}" data-ab-choice="${i}" ${ok ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`
          ).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${ok ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>` : wrong ? '<p class="pp-retry">Yanlış cevap. İpucuna bakıp tekrar deneyebilirsin.</p>' : ''}
        </div>
        ${!ok ? `<div style="margin:10px 0"><button type="button" class="btn btn-sm btn-ghost" id="ab-hint">💡 İpucu</button>${showHint ? `<p style="margin:8px 0 0;font-size:14px;color:#002395">${q.hint}</p>` : ''}</div>` : ''}
        <nav class="topic-back" style="margin-top:14px">
          <button type="button" class="btn btn-ghost" id="ab-prev" ${qIdx === 0 ? 'disabled' : ''}>← Önceki soru</button>
          <button type="button" class="btn btn-primary" id="ab-next">${qIdx >= QUESTIONS.length - 1 ? 'Soru kartlarına dön' : 'Sonraki soru →'}</button>
        </nav>
      </section>`;

    root.querySelector('#ab-q-list').onclick = () => { qView = 'menu'; renderQuizMenu(); };
    root.querySelector('#ab-q-lesson').onclick = () => { tab = 'lesson'; renderLesson(); };
    root.querySelectorAll('[data-ab-choice]').forEach((b) => {
      b.onclick = () => {
        choice = +b.dataset.abChoice;
        wrong = choice !== q.correct;
        if (wrong) {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.wrong();
        } else {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.correct();
          if (!solved.has(qIdx)) {
            solved.add(qIdx);
            if (typeof Game !== 'undefined' && Game.finishActivity && (solved.size === QUESTIONS.length || solved.size % 4 === 0)) {
              Game.finishActivity({
                activityId: 'acidbase',
                mode: 'cards',
                correct: solved.size,
                total: QUESTIONS.length,
                xp: solved.size === QUESTIONS.length ? 70 : 25,
                badge: null
              });
            }
          }
        }
        renderQuizQuestion();
      };
    });
    const hb = root.querySelector('#ab-hint');
    if (hb) hb.onclick = () => { showHint = true; renderQuizQuestion(); };
    root.querySelector('#ab-prev').onclick = () => { if (qIdx > 0) { qIdx--; choice = -1; wrong = false; showHint = false; renderQuizQuestion(); } };
    root.querySelector('#ab-next').onclick = () => { if (qIdx >= QUESTIONS.length - 1) { qView = 'menu'; renderQuizMenu(); return; } qIdx++; choice = -1; wrong = false; showHint = false; renderQuizQuestion(); };
  }

  function render() {
    if (!root) return;
    if (tab === 'quiz') {
      if (qView === 'question') renderQuizQuestion();
      else renderQuizMenu();
      return;
    }
    renderLesson();
  }

  function mount(app) {
    root = app;
    tab = 'lesson';
    strengthKey = 'strongAcid';
    rxIdx = 0;
    rxStage = 0;
    showInfo = false;
    qView = 'menu';
    render();
  }

  function unmount() {
    root = null;
  }

  return { mount, unmount };
})();
