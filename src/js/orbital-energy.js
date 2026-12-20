/* js/orbital-energy.js */
'use strict';
/* =========================================================
   9. Sınıf Kimya · Atom Orbitallerinin Bağıl Enerjileri
   Madelung–Klechkowski (n + l) Kuralı · Etkileşimli Bağıl
   Enerji Diyagramı · İkili Kıyaslayıcı · 12 Soru Kartı
   ========================================================= */
const OrbitalEnergyQuiz = (() => {
  const L_NAMES = ['s', 'p', 'd', 'f'];
  const L_BOXES = [1, 3, 5, 7];
  const ORBITALS = [
    { id: '1s', n: 1, l: 0, order: 1 },
    { id: '2s', n: 2, l: 0, order: 2 },
    { id: '2p', n: 2, l: 1, order: 3 },
    { id: '3s', n: 3, l: 0, order: 4 },
    { id: '3p', n: 3, l: 1, order: 5 },
    { id: '4s', n: 4, l: 0, order: 6 },
    { id: '3d', n: 3, l: 2, order: 7 },
    { id: '4p', n: 4, l: 1, order: 8 },
    { id: '5s', n: 5, l: 0, order: 9 },
    { id: '4d', n: 4, l: 2, order: 10 },
    { id: '5p', n: 5, l: 1, order: 11 },
    { id: '6s', n: 6, l: 0, order: 12 },
    { id: '4f', n: 4, l: 3, order: 13 },
    { id: '5d', n: 5, l: 2, order: 14 },
    { id: '6p', n: 6, l: 1, order: 15 }
  ];

  const SUM_COLORS = {
    1: '#0284c7',
    2: '#0d9488',
    3: '#16a34a',
    4: '#d97706',
    5: '#ea580c',
    6: '#dc2626',
    7: '#7c3aed'
  };

  const QUESTIONS = [
    {
      topic: '4s ve 3d Kıyaslaması',
      badges: [['4s', 'n=4, l=0'], ['3d', 'n=3, l=2']],
      q: 'Çok elektronlu bir atomda 4s ve 3d orbitallerinin bağıl enerjileri arasındaki ilişki hangisidir?',
      options: ['4s > 3d', '3d > 4s', '4s = 3d', 'Karşılaştırılamaz'],
      correct: 1,
      hint: 'n + l değerlerini hesapla: s için l = 0, d için l = 2.',
      why: '4s için n + l = 4 + 0 = 4; 3d için n + l = 3 + 2 = 5’tir. n + l değeri büyük olduğundan 3d > 4s (bu yüzden elektronlar önce 4s’ye yerleşir).'
    },
    {
      topic: 'Eşit (n + l) Durumu · 3p ve 4s',
      badges: [['3p', 'n+l = 4'], ['4s', 'n+l = 4']],
      q: 'n + l değerleri eşit olan 3p ve 4s orbitallerinden hangisinin bağıl enerjisi daha büyüktür?',
      options: ['3p > 4s', '4s > 3p', '3p = 4s', '4s’nin l değeri büyük olduğu için 4s küçüktür'],
      correct: 1,
      hint: 'n + l değerleri eşitse baş kuantum sayısı (n) büyük olan orbital daha yüksek enerjilidir.',
      why: '3p (3+1=4) ve 4s (4+0=4) için n + l eşittir. Baş kuantum sayısı büyük olan 4s (n=4), 3p’den (n=3) daha yüksek enerjilidir: 4s > 3p.'
    },
    {
      topic: 'Eşit (n + l) Durumu · 3d ve 4p',
      badges: [['3d', '3 + 2 = 5'], ['4p', '4 + 1 = 5']],
      q: '3d ve 4p orbitallerinin bağıl enerjilerinin karşılaştırılması hangisinde doğru verilmiştir?',
      options: ['3d > 4p', '4p > 3d', '3d = 4p', '3d > 4p > 5s'],
      correct: 1,
      hint: 'İkisinin de n + l toplamı 5’tir; n değerlerini karşılaştır.',
      why: '3d (3+2=5) ve 4p (4+1=5) eşit n + l değerine sahiptir. n değeri daha büyük olduğu için 4p > 3d olur.'
    },
    {
      topic: 'Üçlü Sıralama (n + l = 5)',
      badges: [['3d', '4p'], ['5s', 'Hepsinde n+l = 5']],
      q: '3d, 4p ve 5s orbitallerinin bağıl enerjilerinin büyükten küçüğe doğru sıralaması hangisidir?',
      options: ['3d > 4p > 5s', '4p > 5s > 3d', '5s > 4p > 3d', '5s = 4p = 3d'],
      correct: 2,
      hint: 'Üçünün de n + l toplamı 5’tir; baş kuantum sayılarına (n = 3, 4, 5) göre sırala.',
      why: 'n + l = 5 olan orbitallerde n büyüdükçe bağıl enerji artar: 5s > 4p > 3d.'
    },
    {
      topic: 'Üçlü Sıralama (n + l = 7)',
      badges: [['4f (4+3)', '5d (5+2)'], ['6p (6+1)', 'n + l = 7']],
      q: '4f, 5d ve 6p orbitallerinin bağıl enerjilerinin küçükten büyüğe doğru sıralaması hangisidir?',
      options: ['4f < 5d < 6p', '6p < 5d < 4f', '5d < 4f < 6p', '4f < 6p < 5d'],
      correct: 0,
      hint: 'f için l = 3, d için l = 2, p için l = 1. Üçünde de n + l = 7 olduğuna dikkat et.',
      why: 'n + l = 7 olduğundan baş kuantum sayısı küçükten büyüğe sıralanır: 4f < 5d < 6p.'
    },
    {
      topic: '2. ve 3. Katman Kıyaslaması',
      badges: [['2s', '2p'], ['3s', 'Enerji sırası?']],
      q: 'Çok elektronlu bir atomda 2s, 2p ve 3s orbitallerinin bağıl enerjilerinin büyükten küçüğe sıralaması hangisidir?',
      options: ['2p > 3s > 2s', '3s > 2p > 2s', '2s > 2p > 3s', '3s = 2p > 2s'],
      correct: 1,
      hint: '2s: 2+0=2 · 2p: 2+1=3 · 3s: 3+0=3. 2p ile 3s eşit toplamda olduğundan n’ye bak.',
      why: '2s (2) en küçüktür. 2p (3) ve 3s (3) eşit n + l değerindedir; n = 3 > 2 olduğu için 3s > 2p > 2s.'
    },
    {
      topic: 'En Yüksek Enerjili Orbital',
      badges: [['4s · 3d · 4p · 5s', 'Hangisi en büyük?']],
      q: '4s, 3d, 4p ve 5s orbitallerinden hangisinin bağıl enerjisi en büyüktür?',
      options: ['4s', '3d', '4p', '5s'],
      correct: 3,
      hint: '4s → 4; 3d, 4p, 5s → 5. Toplamı 5 olanlar içinde n değeri en büyük olanı seç.',
      why: '4s’nin n+l değeri 4’tür. 3d, 4p ve 5s için n+l = 5 olduğundan en büyük n’ye sahip 5s en yüksek enerjilidir.'
    },
    {
      topic: 'Aufbau Dolma Sırası',
      badges: [['3p', '4s'], ['3d', 'Dolma sırası?']],
      q: 'Çok elektronlu bir atomda elektronlar 3p, 4s ve 3d orbitallerine hangi sırayla yerleşir?',
      options: ['3p → 3d → 4s', '4s → 3p → 3d', '3p → 4s → 3d', '3d → 4s → 3p'],
      correct: 2,
      hint: 'Aufbau kuralına göre elektronlar bağıl enerjisi en düşük orbitalden başlayarak yerleşir.',
      why: 'Bağıl enerji sırası 3p (n+l=4, n=3) < 4s (n+l=4, n=4) < 3d (n+l=5) olduğundan dolma sırası 3p → 4s → 3d’dir.'
    },
    {
      topic: 'Eş Enerjili (Dejenere) Orbitaller',
      badges: [['2pₓ', '2pᵧ'], ['2p_z', 'Aynı alt kabuk']],
      q: 'Aynı atomdaki 2pₓ, 2pᵧ ve 2p_z orbitallerinin bağıl enerjileri arasındaki ilişki hangisidir?',
      options: ['2pₓ > 2pᵧ > 2p_z', '2p_z > 2pᵧ > 2pₓ', '2pₓ = 2pᵧ = 2p_z', '2pₓ > 2pᵧ = 2p_z'],
      correct: 2,
      hint: 'Üçü de aynı ana enerji düzeyinde (n=2) ve aynı p alt kabuğunda (l=1) bulunur.',
      why: 'Aynı alt kabuktaki orbitaller (üç 2p orbitali veya beş 3d orbitali) birbirine eş enerjilidir: 2pₓ = 2pᵧ = 2p_z.'
    },
    {
      topic: 'n + l = 6 Kıyaslaması',
      badges: [['4d', '5p'], ['6s', 'Hangisi en düşük?']],
      q: '4d, 5p ve 6s orbitallerinden hangisinin bağıl enerjisi en düşüktür?',
      options: ['4d', '5p', '6s', 'Üçünün enerjisi eşittir'],
      correct: 0,
      hint: '4d (4+2=6), 5p (5+1=6), 6s (6+0=6). Eşit toplamda n değeri en küçük olanı bul.',
      why: 'Üç orbitalin de n + l değeri 6’dır. Baş kuantum sayısı en küçük olan 4d (n=4) en düşük enerjilidir (4d < 5p < 6s).'
    },
    {
      topic: 'Tek Elektronlu (₁H) ve Çok Elektronlu Atom',
      badges: [['₁H (tek e⁻)', 'n’ye bağlı'], ['Z ≥ 2 (çok e⁻)', 'n + l’ye bağlı']],
      q: 'Tek elektronlu hidrojen (₁H) atomunda 3s, 3p ve 3d orbitallerinin bağıl enerjileri nasıldır?',
      options: ['3d > 3p > 3s', '3s > 3p > 3d', '3s = 3p = 3d (yalnız n’ye bağlıdır)', '3p > 3s = 3d'],
      correct: 2,
      hint: 'Tek elektronlu atomda elektronlar arası itme yoktur; enerji yalnız baş kuantum sayısına (n) bağlıdır.',
      why: 'Hidrojen gibi tek elektronlu atomlarda aynı katmandaki alt kabuklar eş enerjilidir (3s = 3p = 3d). Çok elektronlu atomlarda ise 3s < 3p < 3d olur.'
    },
    {
      topic: 'Kuantum Sayısından Orbital Bulma',
      badges: [['n = 4', 'l = 2'], ['s=0 · p=1 · d=2 · f=3', '']],
      q: 'Baş kuantum sayısı n = 4 ve açısal momentum kuantum sayısı l = 2 olan orbital hangisidir ve n + l değeri kaçtır?',
      options: ['4p · n + l = 5', '4d · n + l = 6', '4f · n + l = 7', '2f · n + l = 6'],
      correct: 1,
      hint: 'l = 2 değeri d orbitaline karşılık gelir.',
      why: 'n = 4 ve l = 2 (d) → 4d orbitalidir; n + l = 4 + 2 = 6 olur.'
    }
  ];

  let root = null;
  let tab = 'lesson'; // 'lesson' | 'quiz'
  let cmpA = 5;       // 4s
  let cmpB = 6;       // 3d
  let pickNext = 0;
  let view = 'menu';
  let qIdx = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  let showInfo = false;
  const solved = new Set();

  function diagramSVG() {
    // 15 orbitals plotted from bottom (1s, lowest energy) to top (6p, highest energy)
    // X columns by l: s (135), p (275), d (440), f (615)
    const colX = [125, 255, 415, 590];
    const W = 710, H = 390;
    const minY = 352, maxY = 44;

    const nodes = ORBITALS.map((o, idx) => {
      const y = minY - ((o.order - 1) / (ORBITALS.length - 1)) * (minY - maxY);
      const x = colX[o.l];
      const sum = o.n + o.l;
      const color = SUM_COLORS[sum] || '#002395';
      const isA = idx === cmpA;
      const isB = idx === cmpB;
      const boxes = L_BOXES[o.l];
      const boxW = 13, gap = 2;
      const totalW = boxes * boxW + (boxes - 1) * gap;
      const startX = x - totalW / 2;
      const boxRects = Array.from({ length: boxes }, (_, k) =>
        `<rect x="${(startX + k * (boxW + gap)).toFixed(1)}" y="${(y - 7).toFixed(1)}" width="${boxW}" height="14" rx="2.5" fill="${isA || isB ? color : '#fff'}" fill-opacity="${isA || isB ? 0.25 : 1}" stroke="${color}" stroke-width="${isA || isB ? 2.2 : 1.4}"/>`
      ).join('');
      const badge = isA ? '1.' : isB ? '2.' : '';
      return `<g data-oe-pick="${idx}" style="cursor:pointer">
        ${(isA || isB) ? `<rect x="${(startX - 38).toFixed(1)}" y="${(y - 13).toFixed(1)}" width="${(totalW + 74).toFixed(1)}" height="26" rx="8" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="2"/>` : ''}
        <text x="${(startX - 6).toFixed(1)}" y="${(y + 4.5).toFixed(1)}" text-anchor="end" fill="${color}" font-size="13" font-weight="900">${o.id}</text>
        ${boxRects}
        <text x="${(startX + totalW + 5).toFixed(1)}" y="${(y + 4).toFixed(1)}" fill="#475569" font-size="10.5" font-weight="800">${o.n}+${o.l}=${sum}${badge ? ' ★' + badge : ''}</text>
      </g>`;
    }).join('');

    return `<svg class="ab-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Çok elektronlu atomlarda orbitallerin artan bağıl enerji diyagramı">
      <defs>
        <marker id="oe-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#dc2626"/></marker>
      </defs>
      <!-- Artan Enerji Ekseni -->
      <line x1="36" y1="362" x2="36" y2="28" stroke="#dc2626" stroke-width="3" marker-end="url(#oe-up)"/>
      <text x="20" y="198" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="900" transform="rotate(-90 20 198)">ARTAN BAĞIL ENERJİ (n + l)</text>

      <!-- Alt kabuk sütun başlıkları -->
      ${['s (l = 0)', 'p (l = 1)', 'd (l = 2)', 'f (l = 3)'].map((t, i) =>
        `<text x="${colX[i]}" y="20" text-anchor="middle" fill="#002395" font-size="13" font-weight="900">${t}</text>`
      ).join('')}
      <line x1="56" y1="27" x2="${W - 14}" y2="27" stroke="#dce7f7" stroke-width="1.5"/>

      ${nodes}
      <text x="${W / 2 + 15}" y="${H - 6}" text-anchor="middle" fill="#64748b" font-size="11.5">Diyagramda herhangi bir orbitale dokunarak kıyaslayıcıya seçebilirsin.</text>
    </svg>`;
  }

  function compareBox() {
    const a = ORBITALS[cmpA];
    const b = ORBITALS[cmpB];
    const sumA = a.n + a.l;
    const sumB = b.n + b.l;
    let rel = '=';
    let reason = '';
    if (a.id === b.id) {
      rel = '=';
      reason = `Aynı ${a.id} orbitalini seçtin; bağıl enerjileri eşittir.`;
    } else if (sumA !== sumB) {
      rel = sumA > sumB ? '>' : '<';
      const hi = sumA > sumB ? a : b;
      const lo = sumA > sumB ? b : a;
      reason = `1. Kural (n + l): ${hi.id} için n + l = ${hi.n + hi.l}, ${lo.id} için n + l = ${lo.n + lo.l}. Toplam daha büyük olduğundan ${hi.id} > ${lo.id} (elektronlar önce ${lo.id}’ye yerleşir).`;
    } else {
      rel = a.n > b.n ? '>' : '<';
      const hi = a.n > b.n ? a : b;
      const lo = a.n > b.n ? b : a;
      reason = `2. Kural (n + l eşit = ${sumA}): İki orbitalin de n + l değeri ${sumA}’tir. Baş kuantum sayısı (n) büyük olanın bağıl enerjisi daha büyüktür: ${hi.id} (n=${hi.n}) > ${lo.id} (n=${lo.n}).`;
    }

    return `
      <div class="ies-compare" style="margin-top:12px">
        <div class="ies-cmp-head">
          <h3>⚖️ İki Orbitalin Bağıl Enerjisini Kıyasla</h3>
          <div class="ies-quick-btns">
            <button type="button" class="btn btn-sm ${(cmpA === 5 && cmpB === 6) ? 'btn-primary' : 'btn-ghost'}" data-oe-pre="5,6">4s ↔ 3d</button>
            <button type="button" class="btn btn-sm ${(cmpA === 4 && cmpB === 5) ? 'btn-primary' : 'btn-ghost'}" data-oe-pre="4,5">3p ↔ 4s (Eşit n+l)</button>
            <button type="button" class="btn btn-sm ${(cmpA === 6 && cmpB === 7) ? 'btn-primary' : 'btn-ghost'}" data-oe-pre="6,7">3d ↔ 4p (Eşit n+l)</button>
            <button type="button" class="btn btn-sm ${(cmpA === 12 && cmpB === 13) ? 'btn-primary' : 'btn-ghost'}" data-oe-pre="12,13">4f ↔ 5d (n+l=7)</button>
          </div>
        </div>
        <div class="ies-cmp-selects">
          <label>1. Orbital
            <select id="oe-sel-a" class="inp">${ORBITALS.map((o, i) => `<option value="${i}" ${i === cmpA ? 'selected' : ''}>${o.id} (n=${o.n}, l=${o.l} → n+l=${o.n + o.l})</option>`).join('')}</select>
          </label>
          <span class="ies-vs">${rel}</span>
          <label>2. Orbital
            <select id="oe-sel-b" class="inp">${ORBITALS.map((o, i) => `<option value="${i}" ${i === cmpB ? 'selected' : ''}>${o.id} (n=${o.n}, l=${o.l} → n+l=${o.n + o.l})</option>`).join('')}</select>
          </label>
        </div>
        <div class="ies-cmp-result ${sumA === sumB && a.id !== b.id ? 'ies-cmp-warn' : ''}">
          <div class="ies-cmp-nums">
            <span><b>${a.id}:</b> ${a.n} + ${a.l} = ${sumA}</span>
            <span><b>${b.id}:</b> ${b.n} + ${b.l} = ${sumB}</span>
            <span class="ies-delta-pill">Bağıl Enerji: <b>${a.id} ${rel} ${b.id}</b></span>
          </div>
          <p>${reason}</p>
        </div>
      </div>`;
  }

  function topBar() {
    return `
      <div class="rx-head-row">
        <div>
          <span class="tag">9. sınıf · 1. Tema · Atom ve Periyodik Sistem</span>
          <h1 class="screen-title" style="font-size:clamp(21px,2.5vw,27px)!important">📊 Atom Orbitallerinin Bağıl Enerjileri</h1>
          <p class="sub" style="margin:2px 0 6px">Madelung–Klechkowski (n + l) kuralı, artan enerji diyagramı, ikili kıyaslayıcı ve 12 soru kartı.</p>
        </div>
        <div class="rx-head-actions">
          <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-gold'}" id="oe-info-btn" aria-expanded="${showInfo}">${showInfo ? '📘 Ön Bilgiyi Gizle' : '📘 Ön Bilgi'}</button>
        </div>
      </div>
      ${showInfo ? `<div class="panel rx-preinfo" style="margin-bottom:10px">
        <h3>📘 Ön Bilgi · Madelung–Klechkowski (n + l) Kuralı</h3>
        <ul style="margin:6px 0;padding-left:18px;font-size:13.5px;line-height:1.55">
          <li><b>l değerleri:</b> <b>s = 0</b> · <b>p = 1</b> · <b>d = 2</b> · <b>f = 3</b></li>
          <li><b>1. Kural:</b> Çok elektronlu atomlarda <b>n + l</b> toplamı büyük olan orbitalin bağıl enerjisi daha büyüktür (<b>3d &gt; 4s</b>).</li>
          <li><b>2. Kural:</b> <b>n + l</b> toplamları <b>eşitse</b> baş kuantum sayısı (<b>n</b>) büyük olanın bağıl enerjisi daha büyüktür (<b>5s &gt; 4p &gt; 3d</b>).</li>
          <li><b>Eş enerjili (dejenere) orbitaller:</b> Aynı alt kabuktaki orbitaller (2pₓ = 2pᵧ = 2p_z) eş enerjilidir.</li>
          <li><b>Tek elektronlu (₁H) farkı:</b> Hidrojen atomunda enerji yalnızca <b>n</b>’ye bağlıdır (3s = 3p = 3d).</li>
        </ul>
      </div>` : ''}
      <nav class="topic-back pf-no-print" style="margin-bottom:10px">
        <button type="button" class="btn btn-sm ${tab === 'lesson' ? 'btn-primary' : 'btn-ghost'}" id="oe-tab-lesson">📖 Konu &amp; Bağıl Enerji Diyagramı</button>
        <button type="button" class="btn btn-sm ${tab === 'quiz' ? 'btn-primary' : 'btn-ghost'}" id="oe-tab-quiz">🎯 Soru Kartları (${solved.size}/${QUESTIONS.length})</button>
      </nav>`;
  }

  function bindTop() {
    root.querySelector('#oe-info-btn').onclick = () => { showInfo = !showInfo; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
    root.querySelector('#oe-tab-lesson').onclick = () => { tab = 'lesson'; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
    root.querySelector('#oe-tab-quiz').onclick = () => { tab = 'quiz'; view = 'menu'; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
  }

  function renderLesson() {
    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen" data-handout-key="orbitalenergy:lesson">
        ${topBar()}

        <div class="ab-eq-card" style="margin:0 0 12px">
          <div><small>Orbital l değerleri</small><b>s = 0 · p = 1 · d = 2 · f = 3</b></div>
          <div><small>1. Kural (n + l farklıysa)</small><b style="color:#dc2626">n + l büyük → Enerji büyük (3d &gt; 4s)</b></div>
          <div><small>2. Kural (n + l eşitse)</small><b style="color:#15803d">n büyük → Enerji büyük (4s &gt; 3p)</b></div>
        </div>

        <article class="panel ab-section">
          <h2>📈 Çok Elektronlu Atomlarda Bağıl Enerji Diyagramı</h2>
          <p class="ab-sub">Enerji sırası: <b>1s &lt; 2s &lt; 2p &lt; 3s &lt; 3p &lt; 4s &lt; 3d &lt; 4p &lt; 5s &lt; 4d &lt; 5p &lt; 6s &lt; 4f &lt; 5d &lt; 6p</b></p>
          <div class="ab-svg-wrap">${diagramSVG()}</div>
          ${compareBox()}
        </article>

        <article class="panel ab-section">
          <h2>⚛️ Tek Elektronlu (₁H) ve Çok Elektronlu Atom Farkı</h2>
          <div class="ab-eq-card" style="margin-top:6px">
            <div><small>Tek elektronlu (₁H)</small><b>Enerji yalnız n’ye bağlıdır: 2s = 2p · 3s = 3p = 3d</b></div>
            <div><small>Çok elektronlu (Z ≥ 2)</small><b>Enerji (n + l)’ye bağlıdır: 2s &lt; 2p · 3s &lt; 3p &lt; 4s &lt; 3d</b></div>
          </div>
          <p class="ab-note" style="margin-top:8px">Çok elektronlu atomlarda elektronlar arası itme ve perdeleme nedeniyle aynı ana katmandaki alt kabukların enerjileri ayrışır (s &lt; p &lt; d &lt; f). Bu yüzden 4s orbitali 3d’den daha düşük enerjilidir ve önce dolar.</p>
        </article>

        <div style="margin-top:12px">
          <button type="button" class="btn btn-primary" id="oe-go-quiz">🎯 Şimdi 12 Soru Kartını Çöz →</button>
        </div>
      </section>`;

    bindTop();
    root.querySelector('#oe-sel-a').onchange = (ev) => { cmpA = +ev.target.value; renderLesson(); };
    root.querySelector('#oe-sel-b').onchange = (ev) => { cmpB = +ev.target.value; renderLesson(); };
    root.querySelectorAll('[data-oe-pre]').forEach((b) => {
      b.onclick = () => {
        const [a, c] = b.dataset.oePre.split(',').map(Number);
        cmpA = a;
        cmpB = c;
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        renderLesson();
      };
    });
    root.querySelectorAll('[data-oe-pick]').forEach((g) => {
      g.onclick = () => {
        const idx = +g.dataset.oePick;
        if (pickNext % 2 === 0) cmpA = idx;
        else cmpB = idx;
        pickNext++;
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        renderLesson();
      };
    });
    root.querySelector('#oe-go-quiz').onclick = () => { tab = 'quiz'; view = 'menu'; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
  }

  function renderQuizMenu() {
    view = 'menu';
    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen">
        ${topBar()}
        <p class="sub" style="margin:4px 0 10px">${QUESTIONS.length} dört şıklı soru · Tamamlanan: <b>${solved.size} / ${QUESTIONS.length}</b></p>
        <div class="pp-question-grid">
          ${QUESTIONS.map((q, i) => {
            const done = solved.has(i);
            return `<button type="button" class="pp-question-tile ${done ? 'pp-solved' : ''}" data-oe-open="${i}">
              <b>${i + 1}</b>
              <span>${q.topic}</span>
              <small>${done ? '✓ Tamamlandı' : '4 şıklı soru'}</small>
            </button>`;
          }).join('')}
        </div>
      </section>`;

    bindTop();
    root.querySelectorAll('[data-oe-open]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        qIdx = +b.dataset.oeOpen;
        choice = -1;
        wrong = false;
        showHint = false;
        view = 'question';
        renderQuestion();
      };
    });
  }

  function renderQuestion() {
    view = 'question';
    const q = QUESTIONS[qIdx];
    const ok = choice === q.correct;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen" data-handout-key="orbitalenergy:q:${qIdx}">
        <nav class="topic-back">
          <button type="button" class="btn btn-sm btn-ghost" id="oe-list">← Soru kartlarına dön</button>
          <button type="button" class="btn btn-sm btn-ghost" id="oe-q-lesson">📖 Bağıl Enerji Diyagramına dön</button>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(20px,2.3vw,24px)!important">${q.topic} · Soru ${qIdx + 1} / ${QUESTIONS.length}</h1>
        <p style="margin:4px 0 8px;font-size:13.5px">Hatırla: <b>s=0 · p=1 · d=2 · f=3</b> · Çözülen: <b>${solved.size} / ${QUESTIONS.length}</b></p>
        <div class="pp-atom-labels">${q.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}</div>
        <h2 style="font-size:clamp(15.5px,1.9vw,18.5px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
        <div class="pp-choice-grid">
          ${q.options.map((opt, i) => (ok && i !== q.correct)
            ? ''
            : `<button type="button" class="pp-choice ${ok ? 'pp-correct' : ''}" data-oe-choice="${i}" ${ok ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`
          ).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${ok ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>` : wrong ? '<p class="pp-retry">Yanlış cevap. n + l değerlerini hesaplayıp tekrar dene.</p>' : ''}
        </div>
        ${!ok ? `<div style="margin:10px 0"><button type="button" class="btn btn-sm btn-ghost" id="oe-hint">💡 İpucu</button>${showHint ? `<p style="margin:8px 0 0;font-size:14px;color:#002395">${q.hint}</p>` : ''}</div>` : ''}
        <nav class="topic-back" style="margin-top:14px">
          <button type="button" class="btn btn-ghost" id="oe-prev" ${qIdx === 0 ? 'disabled' : ''}>← Önceki soru</button>
          <button type="button" class="btn btn-primary" id="oe-next">${qIdx >= QUESTIONS.length - 1 ? 'Soru kartlarına dön' : 'Sonraki soru →'}</button>
        </nav>
      </section>`;

    root.querySelector('#oe-list').onclick = () => { view = 'menu'; renderQuizMenu(); };
    root.querySelector('#oe-q-lesson').onclick = () => { tab = 'lesson'; renderLesson(); };
    root.querySelectorAll('[data-oe-choice]').forEach((b) => {
      b.onclick = () => {
        choice = +b.dataset.oeChoice;
        wrong = choice !== q.correct;
        if (wrong) {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.wrong();
        } else {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.correct();
          if (!solved.has(qIdx)) {
            solved.add(qIdx);
            if (typeof Game !== 'undefined' && Game.finishActivity && (solved.size === QUESTIONS.length || solved.size % 4 === 0)) {
              Game.finishActivity({
                activityId: 'orbitalenergy',
                mode: 'cards',
                correct: solved.size,
                total: QUESTIONS.length,
                xp: solved.size === QUESTIONS.length ? 70 : 25,
                badge: null
              });
            }
          }
        }
        renderQuestion();
      };
    });
    const hb = root.querySelector('#oe-hint');
    if (hb) hb.onclick = () => { showHint = true; renderQuestion(); };
    root.querySelector('#oe-prev').onclick = () => { if (qIdx > 0) { qIdx--; choice = -1; wrong = false; showHint = false; renderQuestion(); } };
    root.querySelector('#oe-next').onclick = () => { if (qIdx >= QUESTIONS.length - 1) { view = 'menu'; renderQuizMenu(); return; } qIdx++; choice = -1; wrong = false; showHint = false; renderQuestion(); };
  }

  function render() {
    if (!root) return;
    if (tab === 'quiz') {
      if (view === 'question') renderQuestion();
      else renderQuizMenu();
      return;
    }
    renderLesson();
  }

  function mount(app) {
    root = app;
    tab = 'lesson';
    cmpA = 5;
    cmpB = 6;
    view = 'menu';
    showInfo = false;
    render();
  }

  function unmount() { root = null; }

  return { mount, unmount };
})();
