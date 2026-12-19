/* js/ionization-energy-sim.js */
'use strict';
const IonizationEnergySim = (() => {
  const PERIOD2 = [
    {
      z: 3, sym: 'Li', name: 'Lityum', group: '1A', shells: [2, 1],
      conf: '1s² 2s¹', lastOrb: '2s¹', ie: 520, radius: 98,
      anomaly: null,
      note: '2. periyodun en düşük birinci iyonlaşma enerjisine sahiptir. 2. katmandaki tek 2s¹ elektronu çekirdekten uzaktır ve iç katman (1s²) tarafından perdelenir; bu yüzden kolay kopar.'
    },
    {
      z: 4, sym: 'Be', name: 'Berilyum', group: '2A', shells: [2, 2],
      conf: '1s² 2s²', lastOrb: '2s²', ie: 900, radius: 91,
      anomaly: 'high',
      note: '2A > 3A istisnası! Be atomunda 2s² alt kabuğu tam doludur (küresel simetri). Bu kararlı düzen nedeniyle Be’den elektron koparmak, kendisinden sonra gelen Bor’dan (B) bile zordur.'
    },
    {
      z: 5, sym: 'B', name: 'Bor', group: '3A', shells: [2, 3],
      conf: '1s² 2s² 2p¹', lastOrb: '2p¹', ie: 801, radius: 85,
      anomaly: 'drop',
      note: 'Be → B düşüşü (−99 kJ/mol): Bor’un son elektronu daha yüksek enerjili ve çekirdekten daha az çekilen 2p¹ orbitalindedir. Bu yüzden Be’nin tam dolu 2s² elektronuna göre daha kolay kopar.'
    },
    {
      z: 6, sym: 'C', name: 'Karbon', group: '4A', shells: [2, 4],
      conf: '1s² 2s² 2p²', lastOrb: '2p²', ie: 1086, radius: 79,
      anomaly: null,
      note: 'Proton sayısı 6’ya çıkar, katman sayısı sabit (2) kalırken atom çapı küçülür. Etkin çekirdek çekimi arttığı için son elektronu koparmak belirgin biçimde zorlaşır.'
    },
    {
      z: 7, sym: 'N', name: 'Azot', group: '5A', shells: [2, 5],
      conf: '1s² 2s² 2p³', lastOrb: '2p³', ie: 1402, radius: 74,
      anomaly: 'high',
      note: '5A > 6A istisnası! Azot’ta üç 2p orbitalinin her birinde birer elektron bulunur (yarı dolu 2p³, küresel simetri). Bu simetrik kararlılık nedeniyle Azot’un İE₁ değeri Oksijen’den büyüktür.'
    },
    {
      z: 8, sym: 'O', name: 'Oksijen', group: '6A', shells: [2, 6],
      conf: '1s² 2s² 2p⁴', lastOrb: '2p⁴', ie: 1314, radius: 70,
      anomaly: 'drop',
      note: 'N → O düşüşü (−88 kJ/mol): 2p⁴ diziliminde bir p orbitalinde iki elektron eşleşir. Eşleşen elektronlar arasındaki itme kuvveti, bu elektrondan birini koparmayı Azot’a göre kolaylaştırır.'
    },
    {
      z: 9, sym: 'F', name: 'Flor', group: '7A', shells: [2, 7],
      conf: '1s² 2s² 2p⁵', lastOrb: '2p⁵', ie: 1681, radius: 66,
      anomaly: null,
      note: 'Çap çok küçülmüş, çekirdekteki 9 protonun dış katmana uyguladığı etkin çekim çok güçlenmiştir. Halojen olan Flor elektron vermeye çok dirençlidir.'
    },
    {
      z: 10, sym: 'Ne', name: 'Neon', group: '8A', shells: [2, 8],
      conf: '1s² 2s² 2p⁶', lastOrb: '2p⁶', ie: 2081, radius: 62,
      anomaly: 'peak',
      note: '2. periyodun en yüksek birinci iyonlaşma enerjisi! Tam dolu 2p⁶ oktet (soy gaz kararlılığı) ve yüksek çekirdek çekimi nedeniyle son elektronu koparmak 2081 kJ/mol enerji ister.'
    }
  ];

  const MAX_ENERGY = 2200;
  let host = null;
  let selected = 0;
  let energy = 0;
  let ionized = false;
  let justIonized = false;
  let cmpA = 1; // Be
  let cmpB = 2; // B
  let tourTimer = null;
  let pulseTimer = null;

  function stopTimers() {
    if (tourTimer !== null) { clearInterval(tourTimer); tourTimer = null; }
    if (pulseTimer !== null) { clearTimeout(pulseTimer); pulseTimer = null; }
  }

  function unmount() {
    stopTimers();
    host = null;
  }

  function markup() {
    return '<div id="ionization-energy-sim"></div>';
  }

  function selectElement(idx, keepTour) {
    if (!keepTour) stopTimers();
    selected = Math.max(0, Math.min(PERIOD2.length - 1, idx));
    energy = 0;
    ionized = false;
    justIonized = false;
    draw();
  }

  function triggerIonize() {
    stopTimers();
    const el = PERIOD2[selected];
    energy = el.ie;
    ionized = true;
    justIonized = true;
    if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.pop();
    draw();
  }

  function atomSimSVG() {
    const el = PERIOD2[selected];
    const cx = 240, cy = 168;
    const r1 = 36;
    const r2Base = el.radius;
    const r2 = ionized ? Math.max(54, r2Base - 7) : r2Base;
    const outerCount = el.shells[1];
    const remainingOuter = ionized ? outerCount - 1 : outerCount;
    const ratio = Math.min(1, energy / el.ie);

    // Inner shell electrons (always 2 on n=1)
    const innerElectrons = [Math.PI * 0.25, Math.PI * 1.25].map((a) => {
      const x = cx + Math.cos(a) * r1;
      const y = cy + Math.sin(a) * r1;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.5"/>`
        + `<text x="${x.toFixed(1)}" y="${(y + 3.2).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="bold">−</text>`;
    }).join('');

    // Remaining outer electrons (exclude index 0 which is at angle 0, the rightmost electron to be removed)
    const otherOuter = [];
    for (let k = 1; k < outerCount; k++) {
      const angle = (k / outerCount) * Math.PI * 2;
      const x = cx + Math.cos(angle) * r2;
      const y = cy + Math.sin(angle) * r2;
      otherOuter.push(
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="#0ea5e9" stroke="#002395" stroke-width="1.5"/>`
        + `<text x="${x.toFixed(1)}" y="${(y + 3.3).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">−</text>`
      );
    }

    // Target (last) valence electron at angle 0 (right side)
    const startX = cx + r2Base;
    const startY = cy;
    const stretch = ionized ? 0 : ratio * 26;
    const currentX = ionized ? 615 : startX + stretch;
    const currentY = ionized ? 116 : startY;

    // Pull line thickness scales with IE1
    const pullStroke = (1.6 + (el.ie / 2081) * 4.4).toFixed(1);
    const pullColor = el.anomaly === 'high' || el.anomaly === 'peak' ? '#dc2626' : '#002395';

    const pullBond = ionized
      ? `<path d="M${cx + 22} ${cy} L${cx + r2Base + 18} ${cy}" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>`
        + `<text x="${cx + r2Base + 66}" y="${cy + 5}" fill="#15803d" font-size="13" font-weight="bold">Bağ koptu!</text>`
      : `<line x1="${cx + 22}" y1="${cy}" x2="${(currentX - 11).toFixed(1)}" y2="${cy}" stroke="${pullColor}" stroke-width="${pullStroke}" stroke-dasharray="6 4"/>`
        + `<text x="${((cx + 22 + currentX - 11) / 2).toFixed(1)}" y="${cy - 10}" text-anchor="middle" fill="${pullColor}" font-size="11.5" font-weight="bold">Çekim: ${el.ie} kJ/mol</text>`;

    // Photon / energy beam hitting the valence electron when energy > 0
    let energyBeam = '';
    if (ionized && justIonized) {
      energyBeam = `
        <g>
          <path d="M${startX - 55} 48 L${startX - 28} 76 L${startX - 42} 76 L${startX - 10} 112 L${startX - 24} 112 L${startX - 2} 152"
                fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.55;1" dur="1.1s" fill="freeze"/>
          </path>
          <circle cx="${startX}" cy="${startY}" r="10" fill="none" stroke="#f59e0b" stroke-width="4" opacity="0">
            <animate attributeName="r" from="8" to="42" begin="0.25s" dur="0.55s" fill="freeze"/>
            <animate attributeName="opacity" values="0;0.95;0" keyTimes="0;0.2;1" begin="0.25s" dur="0.55s" fill="freeze"/>
          </circle>
        </g>`;
    } else if (!ionized && energy > 0) {
      energyBeam = `
        <g opacity="${(0.35 + ratio * 0.65).toFixed(2)}">
          <path d="M${startX - 40} 56 L${startX - 20} 82 L${startX - 30} 82 L${startX - 6} 116 L${startX - 16} 116 L${startX - 2} 148"
                fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="${startX - 52}" y="46" fill="#b45309" font-size="12.5" font-weight="bold">+${energy} kJ/mol</text>
        </g>`;
    }

    // Ejected electron animation
    const ejectAnim = (ionized && justIonized)
      ? `<animateTransform attributeName="transform" type="translate" from="${startX} ${startY}" to="${currentX} ${currentY}" begin="0.22s" dur="0.85s" calcMode="spline" keySplines="0.22 0.8 0.28 1" fill="freeze"/>`
      : '';

    const flightTrail = ionized
      ? `<path d="M${startX} ${startY} Q${startX + 120} ${startY - 56} ${currentX - 18} ${currentY}" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#ies-arrow)"/>`
      : '';

    const shellShrinkAnim = (ionized && justIonized)
      ? `<animate attributeName="r" from="${r2Base}" to="${r2}" begin="0.3s" dur="0.6s" fill="freeze"/>`
      : '';

    const statusBadge = ionized
      ? `<g transform="translate(505, 198)">
           <rect x="0" y="0" width="212" height="94" rx="12" fill="#e6f7eb" stroke="#15803d" stroke-width="2"/>
           <text x="106" y="27" text-anchor="middle" fill="#14532d" font-size="14" font-weight="bold">İyonlaşma gerçekleşti!</text>
           <text x="106" y="53" text-anchor="middle" fill="#002395" font-size="15.5" font-weight="bold">${el.sym}(g) + ${el.ie} kJ/mol</text>
           <text x="106" y="77" text-anchor="middle" fill="#14532d" font-size="16" font-weight="bold">→ ${el.sym}⁺(g) + e⁻</text>
         </g>`
      : `<g transform="translate(505, 198)">
           <rect x="0" y="0" width="212" height="94" rx="12" fill="#edf4fb" stroke="#9eb6dc" stroke-width="2"/>
           <text x="106" y="27" text-anchor="middle" fill="#002395" font-size="13.5" font-weight="bold">${energy > 0 ? 'Enerji yetersiz!' : 'Koparılmaya hazır'}</text>
           <text x="106" y="52" text-anchor="middle" fill="#1e293b" font-size="13.5">Gerekli İE₁: <tspan font-weight="bold" fill="#e02020">${el.ie} kJ/mol</tspan></text>
           <text x="106" y="75" text-anchor="middle" fill="#475569" font-size="12.5">${energy > 0 ? `Eksik: ${el.ie - energy} kJ/mol` : `Son orbital: ${el.lastOrb}`}</text>
         </g>`;

    return `
      <svg viewBox="0 0 740 326" role="img" aria-label="${el.name} (${el.sym}, Z=${el.z}) atomundan son elektronun koparılması simülasyonu. Gerekli enerji ${el.ie} kJ/mol.">
        <defs>
          <marker id="ies-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 Z" fill="#f59e0b"/>
          </marker>
          <radialGradient id="ies-nuc" cx="38%" cy="34%" r="68%">
            <stop offset="0%" stop-color="#ff6b6b"/>
            <stop offset="100%" stop-color="#b91c1c"/>
          </radialGradient>
          <radialGradient id="ies-shell" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#dbeafe" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#93c5fd" stop-opacity="0.28"/>
          </radialGradient>
        </defs>

        <!-- Title bar inside SVG -->
        <text x="24" y="28" fill="#002395" font-size="17" font-weight="bold"><tspan dy="4" font-size="12">${el.z}</tspan><tspan dy="-4">${el.sym} · ${el.name} (${el.group})</tspan></text>
        <text x="24" y="48" fill="#475569" font-size="13" font-weight="bold">Dizilim: ${el.conf} · Katman: ${ionized ? `2–${remainingOuter} (${el.sym}⁺)` : `${el.shells[0]}–${el.shells[1]} (nötr)`}</text>

        <!-- Atom outer cloud -->
        <circle cx="${cx}" cy="${cy}" r="${r2}" fill="url(#ies-shell)" stroke="#002395" stroke-width="2.5" stroke-dasharray="6 5">
          ${shellShrinkAnim}
        </circle>
        <!-- Inner shell n=1 -->
        <circle cx="${cx}" cy="${cy}" r="${r1}" fill="none" stroke="#93c5fd" stroke-width="1.8"/>

        <!-- Shell labels -->
        <text x="${cx}" y="${cy - r1 - 5}" text-anchor="middle" fill="#64748b" font-size="10.5" font-weight="bold">n=1 (2e⁻)</text>
        <text x="${cx}" y="${cy + r2 + 18}" text-anchor="middle" fill="#002395" font-size="12" font-weight="bold">n=2 · Son katman (${remainingOuter}e⁻)</text>

        <!-- Attraction bond line -->
        ${pullBond}

        <!-- Nucleus -->
        <circle cx="${cx}" cy="${cy}" r="22" fill="url(#ies-nuc)" stroke="#7f1d1d" stroke-width="2"/>
        <text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold">+${el.z}</text>
        ${ionized ? `<text x="${cx + 28}" y="${cy - 18}" fill="#15803d" font-size="18" font-weight="bold">${el.sym}⁺</text>` : ''}

        <!-- Electrons -->
        ${innerElectrons}
        ${otherOuter.join('')}

        <!-- Flight trail & energy beam -->
        ${flightTrail}
        ${energyBeam}

        <!-- Target outermost electron -->
        <g transform="translate(${currentX.toFixed(1)} ${currentY.toFixed(1)})">
          ${ejectAnim}
          <circle r="13" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>
          <circle r="8.5" fill="#e02020"/>
          <text y="3.5" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="bold">e⁻</text>
          <text y="-19" text-anchor="middle" fill="${ionized ? '#15803d' : '#b45309'}" font-size="11.5" font-weight="bold">${ionized ? 'Koparılan e⁻' : `Son e⁻ (${el.lastOrb})`}</text>
        </g>

        <!-- Energy gauge on far right top -->
        <g transform="translate(505, 22)">
          <text x="0" y="14" fill="#002395" font-size="12.5" font-weight="bold">Verilen enerji: ${energy} / ${el.ie} kJ/mol</text>
          <rect x="0" y="22" width="212" height="16" rx="8" fill="#e2e8f0" stroke="#cbd5e1"/>
          <rect x="0" y="22" width="${Math.min(212, Math.round((energy / MAX_ENERGY) * 212))}" height="16" rx="8" fill="${ionized ? '#15803d' : '#f59e0b'}"/>
          <!-- Threshold marker -->
          <line x1="${Math.round((el.ie / MAX_ENERGY) * 212)}" y1="18" x2="${Math.round((el.ie / MAX_ENERGY) * 212)}" y2="42" stroke="#dc2626" stroke-width="2.5"/>
          <text x="${Math.min(182, Math.max(24, Math.round((el.ie / MAX_ENERGY) * 212)))}" y="54" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="bold">Eşik: ${el.ie}</text>
        </g>

        <!-- Status equation box -->
        ${statusBadge}
      </svg>`;
  }

  function chartSVG() {
    const W = 740, H = 310;
    const padL = 56, padR = 26, padT = 36, padB = 58;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxY = 2200;

    const pts = PERIOD2.map((el, i) => {
      const x = padL + (i + 0.5) * (plotW / PERIOD2.length);
      const y = padT + plotH - (el.ie / maxY) * plotH;
      return { el, i, x, y };
    });

    // Horizontal grid lines
    const grid = [0, 500, 1000, 1500, 2000].map((v) => {
      const y = padT + plotH - (v / maxY) * plotH;
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#dce7f7" stroke-width="1.2"/>`
        + `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="11.5" font-weight="bold">${v}</text>`;
    }).join('');

    // Bars behind line
    const bars = pts.map(({ el, i, x, y }) => {
      const barW = 36;
      const barH = padT + plotH - y;
      const active = i === selected;
      const isCmp = i === cmpA || i === cmpB;
      const fill = el.anomaly === 'drop'
        ? (active ? '#fca5a5' : '#fee2e2')
        : el.anomaly === 'high'
          ? (active ? '#fcd34d' : '#fef3c7')
          : (active ? '#93c5fd' : '#dbeafe');
      const stroke = active ? '#002395' : isCmp ? '#e02020' : '#94a3b8';
      return `<g class="ies-bar-col" data-ies-pick="${i}" style="cursor:pointer">
        <rect x="${(x - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${barH.toFixed(1)}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${active || isCmp ? 2.6 : 1.2}"/>
        <text x="${x.toFixed(1)}" y="${(y - 10).toFixed(1)}" text-anchor="middle" fill="${el.anomaly === 'drop' ? '#b91c1c' : '#002395'}" font-size="12.5" font-weight="bold">${el.ie}</text>
        <text x="${x.toFixed(1)}" y="${(padT + plotH + 20).toFixed(1)}" text-anchor="middle" fill="#002395" font-size="14" font-weight="bold">${el.sym}</text>
        <text x="${x.toFixed(1)}" y="${(padT + plotH + 36).toFixed(1)}" text-anchor="middle" fill="#475569" font-size="11">Z=${el.z} · ${el.group}</text>
      </g>`;
    }).join('');

    // Segments with delta labels (energy differences between adjacent Period 2 elements)
    const segments = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i], p2 = pts[i + 1];
      const diff = p2.el.ie - p1.el.ie;
      const drop = diff < 0;
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      const labelY = drop ? Math.max(p1.y, p2.y) + 18 : my - 12;
      segments.push(
        `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${drop ? '#dc2626' : '#002395'}" stroke-width="${drop ? 3.5 : 2.8}"/>`
        + `<g transform="translate(${mx.toFixed(1)} ${labelY.toFixed(1)})">`
        + `<rect x="-23" y="-10" width="46" height="18" rx="9" fill="${drop ? '#dc2626' : '#edf4fb'}" stroke="${drop ? '#991b1b' : '#9eb6dc'}" stroke-width="1"/>`
        + `<text y="3" text-anchor="middle" fill="${drop ? '#fff' : '#002395'}" font-size="10.5" font-weight="bold">${diff > 0 ? '+' + diff : diff}</text>`
        + `</g>`
      );
    }

    // Nodes
    const nodes = pts.map(({ el, i, x, y }) => {
      const active = i === selected;
      const color = el.anomaly === 'drop' ? '#dc2626' : el.anomaly === 'high' ? '#d97706' : '#002395';
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${active ? 7.5 : 5.5}" fill="${active ? '#fff' : color}" stroke="${color}" stroke-width="3" data-ies-pick="${i}" style="cursor:pointer"/>`;
    }).join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="2. periyot elementlerinin birinci iyonlaşma enerjisi ve komşu elementler arası enerji farkları grafiği">
        <text x="${padL}" y="20" fill="#002395" font-size="13.5" font-weight="bold">İE₁ (kJ/mol) — 2. Periyot Enerji Farkları (ΔİE₁)</text>
        <text x="${W - padR}" y="20" text-anchor="end" fill="#dc2626" font-size="12" font-weight="bold">Kırmızı: İstisna düşüşü (Be &gt; B ve N &gt; O)</text>
        ${grid}
        ${bars}
        ${segments.join('')}
        ${nodes}
        <text x="${W / 2}" y="${H - 6}" text-anchor="middle" fill="#64748b" font-size="11.5">Bir sütuna veya noktaya dokunarak yukarıdaki simülasyonda o atomu inceleyebilirsin.</text>
      </svg>`;
  }

  function compareHTML() {
    const a = PERIOD2[cmpA], b = PERIOD2[cmpB];
    const diff = b.ie - a.ie;
    const absDiff = Math.abs(diff);
    const higher = a.ie >= b.ie ? a : b;
    const lower = a.ie >= b.ie ? b : a;
    const ratio = (higher.ie / lower.ie).toFixed(2).replace('.', ',');
    const isException = (a.sym === 'Be' && b.sym === 'B') || (a.sym === 'B' && b.sym === 'Be')
      || (a.sym === 'N' && b.sym === 'O') || (a.sym === 'O' && b.sym === 'N');

    let reason = '';
    if (a.z === b.z) {
      reason = 'Aynı elementi seçtin; aralarındaki iyonlaşma enerjisi farkı 0 kJ/mol’dür.';
    } else if ((a.sym === 'Be' && b.sym === 'B') || (a.sym === 'B' && b.sym === 'Be')) {
      reason = 'İstisna (2A > 3A): Be’nin 2s² tam dolu (küresel simetrik) alt kabuğundan elektron koparmak, B’nin daha yüksek enerjili 2p¹ elektronunu koparmaktan 99 kJ/mol daha fazla enerji gerektirir.';
    } else if ((a.sym === 'N' && b.sym === 'O') || (a.sym === 'O' && b.sym === 'N')) {
      reason = 'İstisna (5A > 6A): N’nin 2p³ yarı dolu (küresel simetrik) düzeni kararlıdır. O’nun 2p⁴ dizilimindeki eşleşmiş elektronların birbirini itmesi, elektron koparmayı 88 kJ/mol kolaylaştırır.';
    } else {
      reason = `${higher.sym} (Z=${higher.z}, ${higher.group}) atomundan son elektronu koparmak, ${lower.sym} (Z=${lower.z}, ${lower.group}) atomuna göre ${absDiff} kJ/mol daha fazla enerji (yaklaşık ${ratio} katı) gerektirir.`;
    }

    return `
      <div class="ies-compare">
        <div class="ies-cmp-head">
          <h3>⚖️ İki Elementin Enerji Farkını Karşılaştır</h3>
          <div class="ies-quick-btns">
            <button type="button" class="btn btn-sm ${isException && (a.sym === 'Be' || b.sym === 'Be') ? 'btn-primary' : 'btn-ghost'}" data-ies-preset="1,2">Be ↔ B (İstisna)</button>
            <button type="button" class="btn btn-sm ${isException && (a.sym === 'N' || b.sym === 'N') ? 'btn-primary' : 'btn-ghost'}" data-ies-preset="4,5">N ↔ O (İstisna)</button>
            <button type="button" class="btn btn-sm ${((cmpA === 0 && cmpB === 7) || (cmpA === 7 && cmpB === 0)) ? 'btn-primary' : 'btn-ghost'}" data-ies-preset="0,7">Li ↔ Ne (Uçlar)</button>
          </div>
        </div>
        <div class="ies-cmp-selects">
          <label>1. Element
            <select id="ies-cmp-a" class="inp">${PERIOD2.map((e, i) => `<option value="${i}" ${i === cmpA ? 'selected' : ''}>${e.sym} (Z=${e.z}) · ${e.name} — ${e.ie} kJ/mol</option>`).join('')}</select>
          </label>
          <span class="ies-vs">↔</span>
          <label>2. Element
            <select id="ies-cmp-b" class="inp">${PERIOD2.map((e, i) => `<option value="${i}" ${i === cmpB ? 'selected' : ''}>${e.sym} (Z=${e.z}) · ${e.name} — ${e.ie} kJ/mol</option>`).join('')}</select>
          </label>
        </div>
        <div class="ies-cmp-result ${isException ? 'ies-cmp-warn' : ''}">
          <div class="ies-cmp-nums">
            <span><b>${a.sym}</b>: ${a.ie} kJ/mol</span>
            <span><b>${b.sym}</b>: ${b.ie} kJ/mol</span>
            <span class="ies-delta-pill">Fark: <b>${absDiff} kJ/mol</b> ${a.z !== b.z ? `(${higher.sym} > ${lower.sym})` : ''}</span>
          </div>
          <p>${reason}</p>
        </div>
      </div>`;
  }

  function draw() {
    if (!host) return;
    const el = PERIOD2[selected];
    const animNow = justIonized;
    justIonized = false;

    host.innerHTML = `
      <article class="ara-panel ies-panel">
        <h2>⚡ 2. Periyot: Son Elektronun Koparılması Simülasyonu</h2>
        <p class="ies-sub">Bir 2. periyot elementi seç, enerjiyi artır veya <b>Son elektronu kopar</b> düğmesine basarak dış elektronun koparılmasını izle.</p>

        <div class="ies-el-strip" role="group" aria-label="2. periyot elementleri">
          ${PERIOD2.map((e, i) => `
            <button type="button" class="ies-el-btn ${i === selected ? 'active' : ''} ${e.anomaly === 'drop' ? 'is-drop' : e.anomaly === 'high' ? 'is-high' : ''}" data-ies-el="${i}">
              <small>${e.z} · ${e.group}</small>
              <b>${e.sym}</b>
              <span>${e.ie}</span>
            </button>`).join('')}
        </div>

        <div class="ara-summary" aria-live="polite">
          <span><b><sub>${el.z}</sub>${el.sym} · ${el.name}</b> (${el.group})</span>
          <span>Dizilim: <b>${el.conf}</b></span>
          <span>1. İyonlaşma Enerjisi: <b>${el.ie} kJ/mol</b></span>
          <span>Durum: <b>${ionized ? `${el.sym}⁺(g) + e⁻` : `${el.sym}(g) nötr`}</b></span>
        </div>

        <div class="ies-stage">${atomSimSVG()}</div>

        <label class="ara-slider ies-slider" for="ies-energy-range">
          Atoma verilen enerji: <b>${energy} kJ/mol</b> <small>(Koparma eşiği: ${el.ie} kJ/mol)</small>
          <input id="ies-energy-range" type="range" min="0" max="${MAX_ENERGY}" step="10" value="${energy}" aria-valuetext="${energy} kJ/mol">
        </label>

        <nav class="topic-back ies-controls">
          <button type="button" class="btn btn-primary" id="ies-eject">⚡ ${ionized ? 'Tekrar kopar' : 'Son elektronu kopar'} (${el.ie} kJ/mol)</button>
          <button type="button" class="btn btn-ghost" id="ies-reset" ${energy === 0 && !ionized ? 'disabled' : ''}>↺ Atomu sıfırla</button>
          <button type="button" class="btn btn-ghost" id="ies-tour">${tourTimer !== null ? '⏸ Turu durdur' : '▶ Li → Ne sırayla izle'}</button>
        </nav>

        <p class="ies-note" role="status">${el.note}</p>

        <hr class="ies-divider">

        <h2>📊 2. Periyot Elektron Koparma Enerji Farkları</h2>
        <p class="ies-sub">Soldan sağa doğru iyonlaşma enerjisi genellikle artar; ancak <b>2A &gt; 3A (Be &gt; B)</b> ve <b>5A &gt; 6A (N &gt; O)</b> noktalarında küresel simetri nedeniyle düşüş görülür (<b>1A &lt; 3A &lt; 2A &lt; 4A &lt; 6A &lt; 5A &lt; 7A &lt; 8A</b>).</p>
        <div class="ies-chart">${chartSVG()}</div>

        ${compareHTML()}
      </article>`;

    // Bind element buttons
    host.querySelectorAll('[data-ies-el]').forEach((btn) => {
      btn.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        selectElement(+btn.dataset.iesEl, false);
      };
    });

    // Bind chart clicks to select element
    host.querySelectorAll('[data-ies-pick]').forEach((node) => {
      node.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        selectElement(+node.dataset.iesPick, false);
      };
    });

    // Bind energy slider (partial DOM update so dragging never loses pointer capture)
    const slider = host.querySelector('#ies-energy-range');
    if (slider) {
      slider.oninput = (ev) => {
        stopTimers();
        const val = +ev.target.value;
        const cur = PERIOD2[selected];
        const wasIonized = ionized;
        energy = val;
        if (val >= cur.ie) {
          ionized = true;
          justIonized = !wasIonized;
          if (!wasIonized && typeof FX !== 'undefined' && FX.sfx) FX.sfx.pop();
        } else {
          ionized = false;
          justIonized = false;
        }
        const stage = host.querySelector('.ies-stage');
        if (stage) stage.innerHTML = atomSimSVG();
        justIonized = false;
        const lblVal = host.querySelector('.ies-slider > b');
        if (lblVal) lblVal.textContent = `${energy} kJ/mol`;
        slider.setAttribute('aria-valuetext', `${energy} kJ/mol`);
        const summary = host.querySelector('.ara-summary');
        if (summary) {
          summary.innerHTML = `
            <span><b><sub>${cur.z}</sub>${cur.sym} · ${cur.name}</b> (${cur.group})</span>
            <span>Dizilim: <b>${cur.conf}</b></span>
            <span>1. İyonlaşma Enerjisi: <b>${cur.ie} kJ/mol</b></span>
            <span>Durum: <b>${ionized ? `${cur.sym}⁺(g) + e⁻` : `${cur.sym}(g) nötr`}</b></span>`;
        }
        const ej = host.querySelector('#ies-eject');
        if (ej) ej.textContent = `⚡ ${ionized ? 'Tekrar kopar' : 'Son elektronu kopar'} (${cur.ie} kJ/mol)`;
        const rst = host.querySelector('#ies-reset');
        if (rst) rst.disabled = energy === 0 && !ionized;
      };
    }

    // Bind action buttons
    const ejectBtn = host.querySelector('#ies-eject');
    if (ejectBtn) {
      ejectBtn.onclick = () => {
        if (ionized) {
          // Briefly reset then fire again so animation visibly replays
          ionized = false;
          energy = 0;
          draw();
          pulseTimer = setTimeout(() => triggerIonize(), 80);
        } else {
          triggerIonize();
        }
      };
    }

    const resetBtn = host.querySelector('#ies-reset');
    if (resetBtn) {
      resetBtn.onclick = () => {
        stopTimers();
        energy = 0;
        ionized = false;
        justIonized = false;
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        draw();
      };
    }

    const tourBtn = host.querySelector('#ies-tour');
    if (tourBtn) {
      tourBtn.onclick = () => {
        if (tourTimer !== null) {
          stopTimers();
          draw();
          return;
        }
        const runStep = (idx) => {
          selected = idx;
          energy = 0;
          ionized = false;
          justIonized = false;
          draw();
          pulseTimer = setTimeout(() => {
            if (!host) return;
            energy = PERIOD2[selected].ie;
            ionized = true;
            justIonized = true;
            if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.pop();
            draw();
          }, 700);
        };
        let step = selected >= PERIOD2.length - 1 ? 0 : selected;
        runStep(step);
        tourTimer = setInterval(() => {
          if (!host) { stopTimers(); return; }
          step++;
          if (step >= PERIOD2.length) {
            stopTimers();
            draw();
            return;
          }
          runStep(step);
        }, 2800);
      };
    }

    // Compare controls
    const selA = host.querySelector('#ies-cmp-a');
    const selB = host.querySelector('#ies-cmp-b');
    if (selA) selA.onchange = (ev) => { cmpA = +ev.target.value; draw(); };
    if (selB) selB.onchange = (ev) => { cmpB = +ev.target.value; draw(); };
    host.querySelectorAll('[data-ies-preset]').forEach((btn) => {
      btn.onclick = () => {
        const [a, b] = btn.dataset.iesPreset.split(',').map(Number);
        cmpA = a;
        cmpB = b;
        selected = a;
        energy = 0;
        ionized = false;
        justIonized = false;
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        draw();
      };
    });

    // Ensure slider keeps focus smoothly during dragging? Not needed unless desired, keep simple.
    void animNow;
  }

  function mount(container) {
    unmount();
    host = container;
    selected = 0;
    energy = 0;
    ionized = false;
    justIonized = false;
    cmpA = 1;
    cmpB = 2;
    draw();
  }

  return { markup, mount, unmount };
})();
