/* js/orbital-energy.js */
'use strict';
/* =========================================================
   9. Sınıf Kimya · Atom Orbitallerinin Bağıl Enerjileri
   Türkiye Yüzyılı Maarif Modeli · Etkileşimli Bağıl Enerji
   Diyagramı · İkili Kıyaslayıcı · 12 Dört Şıklı Soru Kartı
   ========================================================= */
const OrbitalEnergyQuiz = (() => {
  const L_BOXES = [1, 3, 5, 7];
  const ORBITALS = [
    { id: '1s', n: 1, type: 's', l: 0, order: 1, cap: 2 },
    { id: '2s', n: 2, type: 's', l: 0, order: 2, cap: 2 },
    { id: '2p', n: 2, type: 'p', l: 1, order: 3, cap: 6 },
    { id: '3s', n: 3, type: 's', l: 0, order: 4, cap: 2 },
    { id: '3p', n: 3, type: 'p', l: 1, order: 5, cap: 6 },
    { id: '4s', n: 4, type: 's', l: 0, order: 6, cap: 2 },
    { id: '3d', n: 3, type: 'd', l: 2, order: 7, cap: 10 },
    { id: '4p', n: 4, type: 'p', l: 1, order: 8, cap: 6 },
    { id: '5s', n: 5, type: 's', l: 0, order: 9, cap: 2 },
    { id: '4d', n: 4, type: 'd', l: 2, order: 10, cap: 10 },
    { id: '5p', n: 5, type: 'p', l: 1, order: 11, cap: 6 },
    { id: '6s', n: 6, type: 's', l: 0, order: 12, cap: 2 },
    { id: '4f', n: 4, type: 'f', l: 3, order: 13, cap: 14 },
    { id: '5d', n: 5, type: 'd', l: 2, order: 14, cap: 10 },
    { id: '6p', n: 6, type: 'p', l: 1, order: 15, cap: 6 }
  ];

  const TYPE_COLORS = {
    s: '#0284c7',
    p: '#16a34a',
    d: '#ea580c',
    f: '#7c3aed'
  };

  const QUESTIONS = [
    {
      topic: '4s ve 3d Kıyaslaması',
      badges: [['4s', '4. enerji düzeyi'], ['3d', '3. enerji düzeyi']],
      q: 'Çok elektronlu bir atomda 4s ve 3d orbitallerinin bağıl enerjileri arasındaki ilişki hangisidir?',
      options: ['4s > 3d', '3d > 4s', '4s = 3d', 'Karşılaştırılamaz'],
      correct: 1,
      hint: 'Bağıl enerji diyagramında 3p’den sonra önce hangi orbital gelir?',
      why: 'Çok elektronlu atomlarda 4s orbitalinin bağıl enerjisi 3d’den daha düşüktür (3d > 4s). Bu yüzden elektronlar önce 4s’ye, sonra 3d’ye yerleşir.'
    },
    {
      topic: '3p ve 4s Kıyaslaması',
      badges: [['3p', '3. enerji düzeyi'], ['4s', '4. enerji düzeyi']],
      q: 'Çok elektronlu bir atomda 3p ve 4s orbitallerinden hangisinin bağıl enerjisi daha büyüktür?',
      options: ['3p > 4s', '4s > 3p', '3p = 4s', '3p orbitali 4s’den sonra dolar'],
      correct: 1,
      hint: 'Elektron diziliminde 3p dolduktan sonra hangi orbitale geçilir?',
      why: 'Enerji artış sırasına göre … 3p < 4s < 3d olduğundan 4s orbitalinin bağıl enerjisi 3p’den daha büyüktür: 4s > 3p.'
    },
    {
      topic: '3d ve 4p Kıyaslaması',
      badges: [['3d', 'd alt kabuğu'], ['4p', 'p alt kabuğu']],
      q: 'Çok elektronlu bir atomda 3d ve 4p orbitallerinin bağıl enerjilerinin karşılaştırılması hangisinde doğru verilmiştir?',
      options: ['3d > 4p', '4p > 3d', '3d = 4p', '3d > 4p > 5s'],
      correct: 1,
      hint: 'Artan enerji sırasını hatırla: … 4s < 3d < 4p < 5s.',
      why: 'Bağıl enerji diyagramında 4p orbitali 3d’nin üzerinde yer alır; yani 4p > 3d olur.'
    },
    {
      topic: '3d, 4p ve 5s Sıralaması',
      badges: [['3d', '4p'], ['5s', 'Artan enerji sırası']],
      q: '3d, 4p ve 5s orbitallerinin bağıl enerjilerinin büyükten küçüğe doğru sıralaması hangisidir?',
      options: ['3d > 4p > 5s', '4p > 5s > 3d', '5s > 4p > 3d', '5s = 4p = 3d'],
      correct: 2,
      hint: 'Elektron dizilimi sırasını düşün: … 4s → 3d → 4p → 5s.',
      why: 'Enerji sırası 3d < 4p < 5s olduğundan büyükten küçüğe doğru sıralama 5s > 4p > 3d’dir.'
    },
    {
      topic: '4f, 5d ve 6p Sıralaması',
      badges: [['4f', '5d'], ['6p', 'Yüksek enerji düzeyleri']],
      q: '4f, 5d ve 6p orbitallerinin bağıl enerjilerinin küçükten büyüğe doğru sıralaması hangisidir?',
      options: ['4f < 5d < 6p', '6p < 5d < 4f', '5d < 4f < 6p', '4f < 6p < 5d'],
      correct: 0,
      hint: '6s orbitalinden sonra sırayla 4f, 5d ve 6p orbitalleri dolar.',
      why: 'Bağıl enerji diyagramına göre 6s’den sonra sırasıyla 4f < 5d < 6p gelir.'
    },
    {
      topic: '2. ve 3. Enerji Düzeyi Kıyaslaması',
      badges: [['2s', '2p'], ['3s', 'Bağıl enerji sırası']],
      q: 'Çok elektronlu bir atomda 2s, 2p ve 3s orbitallerinin bağıl enerjilerinin büyükten küçüğe sıralaması hangisidir?',
      options: ['2p > 3s > 2s', '3s > 2p > 2s', '2s > 2p > 3s', '3s = 2p > 2s'],
      correct: 1,
      hint: 'Önce 2s, sonra 2p, ardından 3. enerji düzeyindeki 3s orbitali dolar.',
      why: 'Aynı katmanda 2s < 2p ve bir üst katmana geçilince 2p < 3s olduğundan büyükten küçüğe: 3s > 2p > 2s.'
    },
    {
      topic: 'En Yüksek Enerjili Orbital',
      badges: [['4s · 3d · 4p · 5s', 'Hangisi en yüksek?']],
      q: '4s, 3d, 4p ve 5s orbitallerinden hangisinin bağıl enerjisi en büyüktür?',
      options: ['4s', '3d', '4p', '5s'],
      correct: 3,
      hint: 'Enerji sırası 4s < 3d < 4p < 5s biçimindedir.',
      why: 'Bu dört orbital arasında en son dolan 5s orbitali en yüksek bağıl enerjiye sahiptir.'
    },
    {
      topic: 'Aufbau Dolma Sırası',
      badges: [['3p', '4s'], ['3d', 'Yerleşme sırası']],
      q: 'Çok elektronlu bir atomda elektronlar 3p, 4s ve 3d orbitallerine hangi sırayla yerleşir?',
      options: ['3p → 3d → 4s', '4s → 3p → 3d', '3p → 4s → 3d', '3d → 4s → 3p'],
      correct: 2,
      hint: 'Aufbau kuralına göre elektronlar bağıl enerjisi en düşük orbitalden başlayarak yerleşir.',
      why: 'Bağıl enerji sırası 3p < 4s < 3d olduğundan elektronların yerleşme sırası 3p → 4s → 3d’dir.'
    },
    {
      topic: 'Eş Enerjili Orbitaller',
      badges: [['2pₓ', '2pᵧ'], ['2p_z', 'Aynı alt kabuk']],
      q: 'Aynı atomdaki 2pₓ, 2pᵧ ve 2p_z orbitallerinin bağıl enerjileri arasındaki ilişki hangisidir?',
      options: ['2pₓ > 2pᵧ > 2p_z', '2p_z > 2pᵧ > 2pₓ', '2pₓ = 2pᵧ = 2p_z', '2pₓ > 2pᵧ = 2p_z'],
      correct: 2,
      hint: 'Üçü de aynı enerji düzeyinde ve aynı 2p alt kabuğunda yer alır.',
      why: 'Aynı alt kabuktaki orbitaller (üç 2p orbitali veya beş 3d orbitali) birbirine eş enerjilidir: 2pₓ = 2pᵧ = 2p_z.'
    },
    {
      topic: '4d, 5p ve 6s Kıyaslaması',
      badges: [['4d', '5p'], ['6s', 'Hangisi en düşük?']],
      q: '4d, 5p ve 6s orbitallerinden hangisinin bağıl enerjisi en düşüktür?',
      options: ['4d', '5p', '6s', 'Üçünün enerjisi eşittir'],
      correct: 0,
      hint: '5s’den sonra hangi sırayla ilerlediğini hatırla: 5s < 4d < 5p < 6s.',
      why: 'Bağıl enerji sırası 4d < 5p < 6s olduğundan en düşük enerjili orbital 4d’dir.'
    },
    {
      topic: 'Tek Elektronlu (₁H) ve Çok Elektronlu Atom',
      badges: [['₁H (tek e⁻)', 'Aynı katman eşit'], ['Z ≥ 2 (çok e⁻)', 's < p < d < f']],
      q: 'Tek elektronlu hidrojen (₁H) atomunda 3s, 3p ve 3d orbitallerinin bağıl enerjileri nasıldır?',
      options: ['3d > 3p > 3s', '3s > 3p > 3d', '3s = 3p = 3d (yalnız ana enerji düzeyine bağlıdır)', '3p > 3s = 3d'],
      correct: 2,
      hint: 'Tek elektronlu atomda elektronlar arası itme yoktur; enerji yalnız ana enerji düzeyine (katmana) bağlıdır.',
      why: 'Hidrojen gibi tek elektronlu atomlarda aynı katmandaki alt kabuklar eş enerjilidir (3s = 3p = 3d). Çok elektronlu atomlarda ise 3s < 3p < 3d olur.'
    },
    {
      topic: 'Orbital Sayısı ve Elektron Kapasitesi',
      badges: [['s: 1 · p: 3', 'd: 5 · f: 7'], ['Her orbital: en fazla 2 e⁻', '']],
      q: '3d alt kabuğunda kaç adet eş enerjili orbital vardır ve bu alt kabuk en fazla kaç elektron alabilir?',
      options: ['3 orbital · en fazla 6 elektron', '5 orbital · en fazla 10 elektron', '7 orbital · en fazla 14 elektron', '1 orbital · en fazla 2 elektron'],
      correct: 1,
      hint: 'd alt kabuğundaki eş enerjili orbital sayısını 2 ile çarp.',
      why: 'd alt kabuğunda 5 adet eş enerjili orbital bulunur; her orbital en fazla 2 elektron alabildiği için 5 × 2 = 10 elektron kapasitesine sahiptir.'
    }
  ];

  let root = null;
  let tab = 'lesson';
  let cmpA = 5; // 4s
  let cmpB = 6; // 3d
  let pickNext = 0;
  let view = 'menu';
  let qIdx = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  let showInfo = false;
  const solved = new Set();

  function diagramSVG() {
    const colX = [130, 260, 420, 595];
    const W = 710, H = 390;
    const minY = 352, maxY = 44;

    const nodes = ORBITALS.map((o, idx) => {
      const y = minY - ((o.order - 1) / (ORBITALS.length - 1)) * (minY - maxY);
      const x = colX[o.l];
      const color = TYPE_COLORS[o.type];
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
        ${(isA || isB) ? `<rect x="${(startX - 36).toFixed(1)}" y="${(y - 13).toFixed(1)}" width="${(totalW + 76).toFixed(1)}" height="26" rx="8" fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="2"/>` : ''}
        <text x="${(startX - 6).toFixed(1)}" y="${(y + 4.5).toFixed(1)}" text-anchor="end" fill="${color}" font-size="13" font-weight="900">${o.id}</text>
        ${boxRects}
        <text x="${(startX + totalW + 5).toFixed(1)}" y="${(y + 4).toFixed(1)}" fill="#475569" font-size="10.5" font-weight="800">${o.order}. sıra${badge ? ' ★' + badge : ''}</text>
      </g>`;
    }).join('');

    return `<svg class="ab-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Çok elektronlu atomlarda orbitallerin artan bağıl enerji diyagramı">
      <defs>
        <marker id="oe-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#dc2626"/></marker>
      </defs>
      <line x1="36" y1="362" x2="36" y2="28" stroke="#dc2626" stroke-width="3" marker-end="url(#oe-up)"/>
      <text x="20" y="198" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="900" transform="rotate(-90 20 198)">ARTAN BAĞIL ENERJİ</text>

      ${['s (1 orbital · 2e⁻)', 'p (3 orbital · 6e⁻)', 'd (5 orbital · 10e⁻)', 'f (7 orbital · 14e⁻)'].map((t, i) =>
        `<text x="${colX[i]}" y="20" text-anchor="middle" fill="${TYPE_COLORS[['s','p','d','f'][i]]}" font-size="12" font-weight="900">${t}</text>`
      ).join('')}
      <line x1="56" y1="27" x2="${W - 14}" y2="27" stroke="#dce7f7" stroke-width="1.5"/>

      ${nodes}
      <text x="${W / 2 + 15}" y="${H - 6}" text-anchor="middle" fill="#64748b" font-size="11.5">Diyagramda herhangi bir orbitale dokunarak kıyaslayıcıya seçebilirsin.</text>
    </svg>`;
  }

  function compareBox() {
    const a = ORBITALS[cmpA];
    const b = ORBITALS[cmpB];
    let rel = '=';
    let reason = '';
    if (a.id === b.id) {
      rel = '=';
      reason = `Aynı ${a.id} orbitalini seçtin; bağıl enerjileri eşittir.`;
    } else {
      rel = a.order > b.order ? '>' : '<';
      const hi = a.order > b.order ? a : b;
      const lo = a.order > b.order ? b : a;
      if (a.n === b.n) {
        reason = `Aynı enerji düzeyinde (${a.n}. katman) alt kabuk enerjisi s < p < d < f şeklinde artar. Bu yüzden ${hi.id} > ${lo.id} (elektronlar önce ${lo.id}’ye yerleşir).`;
      } else if (hi.n < lo.n) {
        reason = `Katmanlar arası enerji yakınlığı nedeniyle ${lo.id} orbitalinin bağıl enerjisi ${hi.id}’den daha düşüktür (${hi.id} > ${lo.id}). Bu yüzden elektronlar önce ${lo.id}’ye, sonra ${hi.id}’ye yerleşir!`;
      } else {
        reason = `Artan bağıl enerji sırasına göre ${lo.id} (${lo.order}. sıra), ${hi.id} (${hi.order}. sıra) orbitalinden önce dolar; dolayısıyla ${hi.id} > ${lo.id}.`;
      }
    }

    return `
      <div class="ies-compare" style="margin-top:12px">
        <div class="ies-cmp-head">
          <h3>⚖️ İki Orbitalin Bağıl Enerjisini Kıyasla</h3>
          <div class="ies-quick-btns">
            <button type="button" class="btn btn-sm ${(cmpA === 5 && cmpB === 6) ? 'btn-primary' : 'btn-ghost'}" data-oe-pre="5,6">4s ↔ 3d</button>
            <button type="button" class="btn btn-sm ${(cmpA === 4 && cmpB === 5) ? 'btn-primary' : 'btn-ghost'}" data-oe-pre="4,5">3p ↔ 4s</button>
            <button type="button" class="btn btn-sm ${(cmpA === 6 && cmpB === 7) ? 'btn-primary' : 'btn-ghost'}" data-oe-pre="6,7">3d ↔ 4p</button>
            <button type="button" class="btn btn-sm ${(cmpA === 11 && cmpB === 12) ? 'btn-primary' : 'btn-ghost'}" data-oe-pre="11,12">6s ↔ 4f</button>
          </div>
        </div>
        <div class="ies-cmp-selects">
          <label>1. Orbital
            <select id="oe-sel-a" class="inp">${ORBITALS.map((o, i) => `<option value="${i}" ${i === cmpA ? 'selected' : ''}>${o.id} · ${o.n}. enerji düzeyi (${o.order}. sıra)</option>`).join('')}</select>
          </label>
          <span class="ies-vs">${rel}</span>
          <label>2. Orbital
            <select id="oe-sel-b" class="inp">${ORBITALS.map((o, i) => `<option value="${i}" ${i === cmpB ? 'selected' : ''}>${o.id} · ${o.n}. enerji düzeyi (${o.order}. sıra)</option>`).join('')}</select>
          </label>
        </div>
        <div class="ies-cmp-result ${(a.n !== b.n && ((a.order > b.order && a.n < b.n) || (b.order > a.order && b.n < a.n))) ? 'ies-cmp-warn' : ''}">
          <div class="ies-cmp-nums">
            <span><b>${a.id}:</b> ${a.order}. dolma sırası</span>
            <span><b>${b.id}:</b> ${b.order}. dolma sırası</span>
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
          <p class="sub" style="margin:2px 0 6px">Artan bağıl enerji diyagramı, orbital dolma sırası, ikili kıyaslayıcı ve 12 dört şıklı soru kartı.</p>
        </div>
        <div class="rx-head-actions">
          <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-gold'}" id="oe-info-btn" aria-expanded="${showInfo}">${showInfo ? '📘 Ön Bilgiyi Gizle' : '📘 Ön Bilgi'}</button>
        </div>
      </div>
      ${showInfo ? `<div class="panel rx-preinfo" style="margin-bottom:10px">
        <h3>📘 Ön Bilgi · Atom Orbitallerinin Bağıl Enerjileri (Maarif Modeli)</h3>
        <ul style="margin:6px 0;padding-left:18px;font-size:13.5px;line-height:1.55">
          <li><b>Orbital türleri ve kapasiteleri:</b> <b>s</b> (1 orbital, en fazla 2 e⁻) · <b>p</b> (3 orbital, 6 e⁻) · <b>d</b> (5 orbital, 10 e⁻) · <b>f</b> (7 orbital, 14 e⁻).</li>
          <li><b>Aynı katmanda bağıl enerji:</b> <b>s &lt; p &lt; d &lt; f</b> şeklinde artar (ör. 3s &lt; 3p &lt; 3d).</li>
          <li><b>Eş enerjili orbitaller:</b> Aynı alt kabuktaki orbitaller (üç 2p orbitali: 2pₓ = 2pᵧ = 2p_z; beş 3d orbitali) eş enerjilidir.</li>
          <li><b>Aufbau kuralı:</b> Elektronlar bağıl enerjisi en düşük orbitalden başlayarak yerleşir (<b>4s &lt; 3d</b> olduğu için önce 4s dolar).</li>
          <li><b>Tek elektronlu (₁H) farkı:</b> Hidrojen atomunda aynı katmandaki orbitaller eş enerjilidir (2s = 2p, 3s = 3p = 3d).</li>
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
          <div><small>Aynı katmanda bağıl enerji</small><b>s &lt; p &lt; d &lt; f (ör. 3s &lt; 3p &lt; 3d)</b></div>
          <div><small>Kritik geçiş (Aufbau)</small><b style="color:#dc2626">4s &lt; 3d (Elektronlar önce 4s’ye yerleşir)</b></div>
          <div><small>Eş enerjili orbitaller</small><b style="color:#15803d">2pₓ = 2pᵧ = 2p_z (Aynı alt kabuk eşit)</b></div>
        </div>

        <article class="panel ab-section">
          <h2>📈 Çok Elektronlu Atomlarda Bağıl Enerji Diyagramı</h2>
          <p class="ab-sub">Artan bağıl enerji sırası: <b>1s &lt; 2s &lt; 2p &lt; 3s &lt; 3p &lt; 4s &lt; 3d &lt; 4p &lt; 5s &lt; 4d &lt; 5p &lt; 6s &lt; 4f &lt; 5d &lt; 6p</b></p>
          <div class="ab-svg-wrap">${diagramSVG()}</div>
          ${compareBox()}
        </article>

        <article class="panel ab-section">
          <h2>⚛️ Tek Elektronlu (₁H) ve Çok Elektronlu Atom Farkı</h2>
          <div class="ab-eq-card" style="margin-top:6px">
            <div><small>Tek elektronlu (₁H)</small><b>Enerji yalnız ana enerji düzeyine bağlıdır: 2s = 2p · 3s = 3p = 3d</b></div>
            <div><small>Çok elektronlu (Z ≥ 2)</small><b>Alt kabukların enerjileri ayrışır: 2s &lt; 2p · 3s &lt; 3p &lt; 4s &lt; 3d</b></div>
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
        <p style="margin:4px 0 8px;font-size:13.5px">Hatırla: <b>1s &lt; 2s &lt; 2p &lt; 3s &lt; 3p &lt; 4s &lt; 3d &lt; 4p &lt; 5s…</b> · Çözülen: <b>${solved.size} / ${QUESTIONS.length}</b></p>
        <div class="pp-atom-labels">${q.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}</div>
        <h2 style="font-size:clamp(15.5px,1.9vw,18.5px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
        <div class="pp-choice-grid">
          ${q.options.map((opt, i) => (ok && i !== q.correct)
            ? ''
            : `<button type="button" class="pp-choice ${ok ? 'pp-correct' : ''}" data-oe-choice="${i}" ${ok ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`
          ).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${ok ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>` : wrong ? '<p class="pp-retry">Yanlış cevap. Bağıl enerji sırasını kontrol edip tekrar dene.</p>' : ''}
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
    pickNext = 0;
    view = 'menu';
    showInfo = false;
    render();
  }

  function unmount() { root = null; }

  return { mount, unmount };
})();
