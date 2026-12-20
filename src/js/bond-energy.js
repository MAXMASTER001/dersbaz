/* js/bond-energy.js */
'use strict';
/* =========================================================
   Atomlarda Bağ Enerjisi — 9. Sınıf Kimya (Maarif Modeli)
   Bağ Kırılması / Oluşması · Bağ Sayısı · Bağ Uzunluğu
   Etkileşimli Karşılaştırma ve 10 Dört Şıklı Soru Kartı
   ========================================================= */
const BondEnergyLesson = (() => {
  const GROUPS = {
    order: {
      btn: '🔗 Bağ Sayısı (C–C · C=C · C≡C)',
      title: 'Bağ Sayısı Arttıkça Bağ Kısalır ve Güçlenir',
      note: 'Aynı iki atom arasında tekli → ikili → üçlü bağa geçildikçe çekirdekler arası çekim artar, bağ uzunluğu kısalır ve bağı kırmak için gereken bağ enerjisi büyür.',
      items: [
        { label: 'C – C', name: 'Tekli bağ', a: 'C', b: 'C', lines: 1, len: 154, energy: 347, color: '#0284c7' },
        { label: 'C = C', name: 'İkili bağ', a: 'C', b: 'C', lines: 2, len: 134, energy: 614, color: '#7c3aed' },
        { label: 'C ≡ C', name: 'Üçlü bağ', a: 'C', b: 'C', lines: 3, len: 120, energy: 839, color: '#dc2626' }
      ]
    },
    radius: {
      btn: '📏 Atom Çapı (H–F · H–Cl · H–Br · H–I)',
      title: 'Atom Çapı Büyüdükçe Bağ Uzar ve Enerjisi Azalır',
      note: '7A grubunda aşağı indikçe halojen atomunun çapı büyür (F < Cl < Br < I). Bağ uzadığı için çekim zayıflar; en sağlam bağ H–F, en zayıf bağ H–I olur.',
      items: [
        { label: 'H – F', name: 'En kısa · en sağlam', a: 'H', b: 'F', lines: 1, len: 92, energy: 565, color: '#dc2626', rB: 16 },
        { label: 'H – Cl', name: 'Orta uzunluk', a: 'H', b: 'Cl', lines: 1, len: 127, energy: 431, color: '#ea580c', rB: 20 },
        { label: 'H – Br', name: 'Uzun bağ', a: 'H', b: 'Br', lines: 1, len: 141, energy: 366, color: '#0284c7', rB: 23 },
        { label: 'H – I', name: 'En uzun · en zayıf', a: 'H', b: 'I', lines: 1, len: 161, energy: 299, color: '#64748b', rB: 26 }
      ]
    },
    nitrogen: {
      btn: '⚡ Azot Bağları (N–N · N=N · N≡N)',
      title: 'Azot Gazı (N₂) Neden Çok Kararlıdır?',
      note: 'Azot atomları arasındaki üçlü bağ (N≡N) 945 kJ/mol enerjiyle en güçlü kovalent bağlardan biridir. Bu yüzden havadaki N₂ gazı oda koşullarında tepkimeye girmez.',
      items: [
        { label: 'N – N', name: 'Tekli bağ', a: 'N', b: 'N', lines: 1, len: 145, energy: 163, color: '#0284c7' },
        { label: 'N = N', name: 'İkili bağ', a: 'N', b: 'N', lines: 2, len: 125, energy: 418, color: '#7c3aed' },
        { label: 'N ≡ N', name: 'Üçlü bağ (çok sağlam)', a: 'N', b: 'N', lines: 3, len: 110, energy: 945, color: '#dc2626' }
      ]
    }
  };

  const QUESTIONS = [
    {
      topic: 'Bağ Enerjisi Tanımı',
      badges: [['Bağ kırılması', 'Enerji alır'], ['Bağ oluşması', 'Enerji verir']],
      q: 'Gaz hâlindeki H₂ molekülünün H–H bağının kırılması (H–H(g) + 436 kJ → 2H(g)) için hangisi doğrudur?',
      options: [
        'Bağ kırılması endotermiktir (dışarıdan enerji alır).',
        'Bağ kırılması ekzotermiktir (dışarıya enerji verir).',
        'Bağ kırılırken hiç enerji değişimi olmaz.',
        'Atomlar arasındaki çekim artarak yeni bağ oluşur.'
      ],
      correct: 0,
      hint: 'İki atomu birbirinden ayırmak için çekim kuvvetini yenmek gerekir; yani sisteme enerji verilir.',
      why: 'Kimyasal bağların kırılması her zaman enerji gerektirir (endotermik), bağların oluşması ise dışarıya enerji verir (ekzotermik).'
    },
    {
      topic: 'Bağ Oluşumu ve Enerji',
      badges: [['2Cl(g) → Cl₂(g)', '+ 243 kJ']],
      q: 'İki klor atomunun birleşerek Cl₂ molekülü oluşturması sırasında 243 kJ/mol enerji açığa çıkıyor. Bu durum neyi gösterir?',
      options: [
        'Cl–Cl bağ enerjisi 0 kJ/mol’dür.',
        'Bağ oluşumu ekzotermiktir ve Cl–Cl bağını kırmak için 243 kJ/mol enerji gerekir.',
        'Cl₂ molekülü iki ayrı Cl atomundan daha kararsızdır.',
        'Bu olay zayıf (fiziksel) bir etkileşimdir.'
      ],
      correct: 1,
      hint: 'Bağ oluşurken açığa çıkan enerji, aynı bağı kırmak için gereken bağ enerjisine eşittir.',
      why: 'Bağ oluşumu ekzotermiktir; sistem daha düşük enerjili ve daha kararlı hâle geçer. Aynı Cl–Cl bağını kırmak için de 243 kJ/mol enerji gerekir.'
    },
    {
      topic: 'Bağ Sayısı ve Bağ Enerjisi',
      badges: [['C–C', 'Tekli'], ['C=C', 'İkili'], ['C≡C', 'Üçlü']],
      q: 'Karbon atomları arasındaki C–C, C=C ve C≡C bağlarının bağ enerjilerinin büyükten küçüğe sıralaması hangisidir?',
      options: [
        'C–C > C=C > C≡C',
        'C=C > C–C > C≡C',
        'C≡C > C=C > C–C',
        'C–C = C=C = C≡C'
      ],
      correct: 2,
      hint: 'İki atom arasında ortaklaşa kullanılan elektron çifti arttıkça bağ sağlamlaşır.',
      why: 'Bağ sayısı arttıkça çekim gücü ve bağ enerjisi artar: C≡C (839) > C=C (614) > C–C (347 kJ/mol).'
    },
    {
      topic: 'Bağ Uzunluğu ve Bağ Enerjisi',
      badges: [['N–N', 'N=N'], ['N≡N', 'Uzunluk?']],
      q: 'Aynı iki atom arasında bağ sayısı arttıkça bağ uzunluğu ve bağ enerjisi nasıl değişir?',
      options: [
        'Bağ uzunluğu artar, bağ enerjisi artar.',
        'Bağ uzunluğu kısalır, bağ enerjisi artar.',
        'Bağ uzunluğu kısalır, bağ enerjisi azalır.',
        'İkisi de değişmez.'
      ],
      correct: 1,
      hint: 'Üçlü bağda atomlar birbirine daha çok yaklaşır ve daha sıkı tutulur.',
      why: 'Bağ sayısı arttıkça (tekli → ikili → üçlü) atomlar birbirine yaklaşır; yani bağ kısalır ve bağı kırmak zorlaştığı için bağ enerjisi artar.'
    },
    {
      topic: 'Atom Çapı ve Bağ Enerjisi',
      badges: [['₉F · ₁₇Cl · ₃₅Br · ₅₃I', '7A Grubu']],
      q: 'H–F, H–Cl, H–Br ve H–I bağlarından hangisinin bağ enerjisi en büyüktür?',
      options: ['H–F', 'H–Cl', 'H–Br', 'H–I'],
      correct: 0,
      hint: '7A grubunda en küçük yarıçaplı ve en elektronegatif atom hangisidir?',
      why: 'Flor (F) atomunun çapı en küçük ve elektronegatifliği en büyük olduğu için H–F bağı en kısa ve en sağlam bağdır (565 kJ/mol).'
    },
    {
      topic: 'Halojen Hidrojenür Sıralaması',
      badges: [['H–F (565)', 'H–Cl (431)'], ['H–I (299)', 'kJ/mol']],
      q: 'H–I bağının enerjisinin (299 kJ/mol) H–Cl bağından (431 kJ/mol) daha küçük olmasının temel nedeni nedir?',
      options: [
        'İyot (I) atomunun yarıçapı Cl’den büyük olduğundan H–I bağı daha uzundur.',
        'H–I bağı üçlü kovalent bağdır.',
        'Hidrojen atomu iyotla bağ yapamaz.',
        'Klor atomu iyottan daha büyüktür.'
      ],
      correct: 0,
      hint: 'Bağ uzunluğu ile bağ enerjisi genellikle ters ilişkilidir.',
      why: 'I atomu 7A grubunda Cl’nin çok altındadır ve atom çapı büyüktür. H–I bağı daha uzun olduğundan daha kolay kırılır.'
    },
    {
      topic: 'Güçlü ve Zayıf Etkileşim Sınırı',
      badges: [['> 40 kJ/mol', 'Güçlü bağ'], ['< 40 kJ/mol', 'Zayıf etkileşim']],
      q: 'İki tanecik arasındaki etkileşimi koparmak için gereken enerji 18 kJ/mol olarak ölçülüyor. Bu etkileşim genellikle hangi sınıfa girer?',
      options: [
        'İyonik bağ (güçlü etkileşim)',
        'Üçlü kovalent bağ (güçlü etkileşim)',
        'Moleküller arası zayıf etkileşim (fiziksel değişim)',
        'Metalik bağ (güçlü etkileşim)'
      ],
      correct: 2,
      hint: 'Genel ölçüt olarak 40 kJ/mol’den küçük enerjiler zayıf etkileşimleri gösterir.',
      why: '18 kJ/mol < 40 kJ/mol olduğundan bu olay genellikle moleküller arası zayıf etkileşimin kopması (hal değişimi vb.) olarak sınıflandırılır.'
    },
    {
      topic: 'Bağ Sağlamlığı Karşılaştırma',
      badges: [['O₂: 498 kJ/mol', 'N₂: 945 kJ/mol'], ['Cl₂: 243 kJ/mol', '']],
      q: 'Bağ enerjileri verilen N₂ (945 kJ/mol), O₂ (498 kJ/mol) ve Cl₂ (243 kJ/mol) moleküllerinden hangisinin bağını kırmak en zordur?',
      options: ['Cl₂', 'O₂', 'N₂', 'Hepsini kırmak aynı kolaylıktadır.'],
      correct: 2,
      hint: 'Bağ enerjisi ne kadar büyükse bağ o kadar sağlamdır.',
      why: 'N≡N üçlü bağının enerjisi (945 kJ/mol) en yüksek olduğu için N₂ molekülündeki bağı kırmak en zordur.'
    },
    {
      topic: 'H₂O Buharlaşma vs Ayrışma',
      badges: [['H₂O(s) → H₂O(g)', '44 kJ/mol'], ['H–O bağı', '463 kJ/mol']],
      q: 'Suyun buharlaşması için yaklaşık 44 kJ/mol gerekirken, su molekülü içindeki O–H bağını kırmak için 463 kJ/mol gerekir. Bu farkın nedeni nedir?',
      options: [
        'Buharlaşmada moleküller arası zayıf etkileşimler, ayrışmada ise güçlü kovalent bağlar kopar.',
        'Buharlaşmada su molekülleri hidrojen ve oksijen atomlarına parçalanır.',
        'O–H bağı zayıf etkileşimdir.',
        'Buharlaşma kimyasal, ayrışma fiziksel değişimdir.'
      ],
      correct: 0,
      hint: 'Hal değişiminde molekülün içi bozulmaz; yalnızca moleküller birbirinden uzaklaşır.',
      why: 'Buharlaşma sırasında moleküller arası hidrojen bağları kopar (fiziksel); O–H bağının kırılması ise güçlü kovalent bağı koparır (kimyasal).'
    },
    {
      topic: 'Bağ Enerjisi Yorumu',
      badges: [['X–Y: 380 kJ/mol', 'X=Y: 620 kJ/mol']],
      q: 'Aynı X ve Y atomları arasındaki X–Y ve X=Y bağları için aşağıdakilerden hangisi doğrudur?',
      options: [
        'X–Y bağı, X=Y bağından daha kısadır.',
        'X=Y bağı daha sağlamdır ve bağı kırmak için daha fazla enerji gerekir.',
        'X–Y bağında daha fazla ortak elektron çifti vardır.',
        'İki bağın uzunluğu kesinlikle eşittir.'
      ],
      correct: 1,
      hint: 'İkili bağda 2 çift elektron ortaklaşa kullanılır.',
      why: 'X=Y ikili bağı, X–Y tekli bağından daha kısadır ve bağ enerjisi (620 > 380 kJ/mol) daha büyük olduğu için daha sağlamdır.'
    }
  ];

  let root = null;
  let tab = 'lesson';
  let grpKey = 'order';
  let brokenIdx = -1;
  let showInfo = false;
  let qView = 'menu';
  let qIdx = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  const solved = new Set();

  function visualSVG(g) {
    const maxE = 960;
    const rowH = 66;
    const H = 36 + g.items.length * rowH + 14;
    const rows = g.items.map((it, i) => {
      const y = 52 + i * rowH;
      const isBroken = brokenIdx === i;
      const dist = Math.round(62 + ((it.len - 90) / 75) * 44);
      const ax = 128 - dist / 2 - (isBroken ? 22 : 0);
      const bx = 128 + dist / 2 + (isBroken ? 22 : 0);
      const rA = 16;
      const rB = it.rB || 16;

      let bondLines = '';
      if (!isBroken) {
        const offsets = it.lines === 1 ? [0] : it.lines === 2 ? [-5, 5] : [-8, 0, 8];
        bondLines = offsets.map((dy) =>
          `<line x1="${(ax + rA).toFixed(1)}" y1="${y + dy}" x2="${(bx - rB).toFixed(1)}" y2="${y + dy}" stroke="${it.color}" stroke-width="3.2" stroke-linecap="round"/>`
        ).join('');
      } else {
        bondLines = `<text x="128" y="${y + 4}" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="900">⚡ Koptu!</text>`;
      }

      const barW = Math.round((it.energy / maxE) * 240);
      return `<g data-be-break="${i}" style="cursor:pointer">
        <rect x="10" y="${y - 26}" width="640" height="54" rx="12" fill="${isBroken ? '#fef2f2' : '#fff'}" stroke="${isBroken ? '#dc2626' : '#cbd5e1'}" stroke-width="${isBroken ? 2 : 1.2}"/>
        ${bondLines}
        <circle cx="${ax.toFixed(1)}" cy="${y}" r="${rA}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.8"/>
        <text x="${ax.toFixed(1)}" y="${y + 4.5}" text-anchor="middle" font-size="12" font-weight="900" fill="#1e3a8a">${it.a}</text>
        <circle cx="${bx.toFixed(1)}" cy="${y}" r="${rB}" fill="#fde68a" stroke="#92400e" stroke-width="1.8"/>
        <text x="${bx.toFixed(1)}" y="${y + 4.5}" text-anchor="middle" font-size="12" font-weight="900" fill="#78350f">${it.b}</text>

        <text x="235" y="${y - 4}" fill="#0f172a" font-size="14" font-weight="900">${it.label}</text>
        <text x="235" y="${y + 13}" fill="#475569" font-size="11.5" font-weight="700">${it.name} · ${it.len} pm</text>

        <rect x="372" y="${y - 10}" width="240" height="18" rx="9" fill="#e2e8f0"/>
        <rect x="372" y="${y - 10}" width="${barW}" height="18" rx="9" fill="${it.color}"/>
        <text x="${Math.min(604, 378 + barW)}" y="${y + 3}" fill="${barW > 170 ? '#fff' : '#0f172a'}" text-anchor="${barW > 170 ? 'end' : 'start'}" font-size="11.5" font-weight="900">${it.energy} kJ/mol</text>
      </g>`;
    }).join('');

    return `<svg class="ab-svg" viewBox="0 0 660 ${H}" role="img" aria-label="${g.title}">
      <text x="16" y="18" fill="#002395" font-size="12.5" font-weight="800">Bağ Modeli ve Uzunluğu (pm)</text>
      <text x="372" y="18" fill="#002395" font-size="12.5" font-weight="800">Bağ Enerjisi (kJ/mol) — Kırmak için satıra dokun</text>
      ${rows}
    </svg>`;
  }

  function topBar() {
    return `
      <div class="rx-head-row">
        <div>
          <span class="tag">9. sınıf · 2. Tema · Kimyasal Bağlar</span>
          <h1 class="screen-title" style="font-size:clamp(21px,2.5vw,27px)!important">⚡ Atomlarda Bağ Enerjisi</h1>
          <p class="sub" style="margin:2px 0 6px">Bağ kırılması–oluşması, bağ sayısı ve atom çapının bağ enerjisine etkisini keşfet.</p>
        </div>
        <div class="rx-head-actions">
          <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-gold'}" id="be-info-btn" aria-expanded="${showInfo}">${showInfo ? '📘 Ön Bilgiyi Gizle' : '📘 Ön Bilgi'}</button>
        </div>
      </div>
      ${showInfo ? `<div class="panel rx-preinfo" style="margin-bottom:10px">
        <h3>📘 Ön Bilgi · Bağ Enerjisi Temel Kuralları</h3>
        <ul style="margin:6px 0;padding-left:18px;font-size:13.5px;line-height:1.5">
          <li><b>Bağ enerjisi:</b> Gaz hâlindeki 1 mol kimyasal bağı kırmak için gereken (veya oluşurken açığa çıkan) enerjidir (<b>kJ/mol</b>).</li>
          <li><b>Bağ kırılması</b> enerji alır (<b>endotermik</b>); <b>bağ oluşması</b> enerji verir (<b>ekzotermik</b>).</li>
          <li><b>Bağ sayısı arttıkça:</b> Bağ kısalır, bağ sağlamlığı ve bağ enerjisi artar (<b>tekli &lt; ikili &lt; üçlü</b>).</li>
          <li><b>Atom çapı büyüdükçe:</b> Bağ uzar, çekim zayıflar ve bağ enerjisi azalır (<b>H–F &gt; H–Cl &gt; H–Br &gt; H–I</b>).</li>
          <li><b>40 kJ/mol ölçütü:</b> Genellikle &gt; 40 kJ/mol güçlü kimyasal bağ, &lt; 40 kJ/mol moleküller arası zayıf etkileşimdir.</li>
        </ul>
      </div>` : ''}
      <nav class="topic-back pf-no-print" style="margin-bottom:10px">
        <button type="button" class="btn btn-sm ${tab === 'lesson' ? 'btn-primary' : 'btn-ghost'}" id="be-tab-lesson">📖 Konu &amp; Görsel Karşılaştırma</button>
        <button type="button" class="btn btn-sm ${tab === 'quiz' ? 'btn-primary' : 'btn-ghost'}" id="be-tab-quiz">🎯 Soru Kartları (${solved.size}/${QUESTIONS.length})</button>
      </nav>`;
  }

  function bindTop() {
    root.querySelector('#be-info-btn').onclick = () => { showInfo = !showInfo; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
    root.querySelector('#be-tab-lesson').onclick = () => { tab = 'lesson'; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
    root.querySelector('#be-tab-quiz').onclick = () => { tab = 'quiz'; qView = 'menu'; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
  }

  function renderLesson() {
    const g = GROUPS[grpKey];
    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen" data-handout-key="bondenergy:${grpKey}">
        ${topBar()}

        <div class="ab-eq-card" style="margin:0 0 12px">
          <div><small>Bağ kırılması (Endotermik)</small><b style="color:#dc2626">H–H(g) + 436 kJ → 2H(g)</b></div>
          <div><small>Bağ oluşması (Ekzotermik)</small><b style="color:#15803d">2H(g) → H–H(g) + 436 kJ</b></div>
          <div><small>Güçlü / Zayıf Sınırı</small><b>Güçlü &gt; 40 kJ/mol · Zayıf &lt; 40 kJ/mol</b></div>
        </div>

        <article class="panel ab-section">
          <h2>🔬 Bağ Uzunluğu ve Bağ Enerjisi Karşılaştırması</h2>
          <div class="ab-str-btns" role="group" aria-label="Karşılaştırma grubu seç">
            ${Object.entries(GROUPS).map(([k, v]) =>
              `<button type="button" class="btn btn-sm ${grpKey === k ? 'btn-primary' : 'btn-ghost'}" data-be-grp="${k}" aria-pressed="${grpKey === k}">${v.btn}</button>`
            ).join('')}
          </div>
          <p class="ab-sub"><b>${g.title}:</b> ${g.note}</p>
          <div class="ab-svg-wrap">${visualSVG(g)}</div>
          <p class="ab-note" style="margin-top:8px">İpucu: Herhangi bir bağ satırına tıklayarak o bağı kırmayı deneyebilirsin; yüksek enerjili bağları kırmak daha zordur!</p>
        </article>

        <div style="margin-top:12px">
          <button type="button" class="btn btn-primary" id="be-go-quiz">🎯 Şimdi 10 Soru Kartını Çöz →</button>
        </div>
      </section>`;

    bindTop();
    root.querySelectorAll('[data-be-grp]').forEach((b) => {
      b.onclick = () => {
        grpKey = b.dataset.beGrp;
        brokenIdx = -1;
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        renderLesson();
      };
    });
    root.querySelectorAll('[data-be-break]').forEach((row) => {
      row.onclick = () => {
        const idx = +row.dataset.beBreak;
        brokenIdx = brokenIdx === idx ? -1 : idx;
        if (typeof FX !== 'undefined' && FX.sfx) (brokenIdx >= 0 ? FX.sfx.pop : FX.sfx.click)();
        renderLesson();
      };
    });
    root.querySelector('#be-go-quiz').onclick = () => { tab = 'quiz'; qView = 'menu'; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); render(); };
  }

  function renderQuizMenu() {
    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen">
        ${topBar()}
        <p class="sub" style="margin:4px 0 10px">${QUESTIONS.length} dört şıklı soru · Tamamlanan: <b>${solved.size} / ${QUESTIONS.length}</b></p>
        <div class="pp-question-grid">
          ${QUESTIONS.map((q, i) => {
            const done = solved.has(i);
            return `<button type="button" class="pp-question-tile ${done ? 'pp-solved' : ''}" data-be-open="${i}">
              <b>${i + 1}</b>
              <span>${q.topic}</span>
              <small>${done ? '✓ Tamamlandı' : '4 şıklı soru'}</small>
            </button>`;
          }).join('')}
        </div>
      </section>`;

    bindTop();
    root.querySelectorAll('[data-be-open]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        qIdx = +b.dataset.beOpen;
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
      <section class="screen lesson-handout periodic-foy ab-screen" data-handout-key="bondenergy:q:${qIdx}">
        <nav class="topic-back">
          <button type="button" class="btn btn-sm btn-ghost" id="be-q-list">← Soru kartlarına dön</button>
          <button type="button" class="btn btn-sm btn-ghost" id="be-q-lesson">📖 Konuya dön</button>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(20px,2.3vw,24px)!important">${q.topic} · Soru ${qIdx + 1} / ${QUESTIONS.length}</h1>
        <div class="pp-atom-labels">${q.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}</div>
        <h2 style="font-size:clamp(15.5px,1.9vw,18.5px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
        <div class="pp-choice-grid">
          ${q.options.map((opt, i) => (ok && i !== q.correct)
            ? ''
            : `<button type="button" class="pp-choice ${ok ? 'pp-correct' : ''}" data-be-choice="${i}" ${ok ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`
          ).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${ok ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>` : wrong ? '<p class="pp-retry">Yanlış cevap. İpucuna bakıp tekrar dene.</p>' : ''}
        </div>
        ${!ok ? `<div style="margin:10px 0"><button type="button" class="btn btn-sm btn-ghost" id="be-hint">💡 İpucu</button>${showHint ? `<p style="margin:8px 0 0;font-size:14px;color:#002395">${q.hint}</p>` : ''}</div>` : ''}
        <nav class="topic-back" style="margin-top:14px">
          <button type="button" class="btn btn-ghost" id="be-prev" ${qIdx === 0 ? 'disabled' : ''}>← Önceki soru</button>
          <button type="button" class="btn btn-primary" id="be-next">${qIdx >= QUESTIONS.length - 1 ? 'Soru kartlarına dön' : 'Sonraki soru →'}</button>
        </nav>
      </section>`;

    root.querySelector('#be-q-list').onclick = () => { qView = 'menu'; renderQuizMenu(); };
    root.querySelector('#be-q-lesson').onclick = () => { tab = 'lesson'; renderLesson(); };
    root.querySelectorAll('[data-be-choice]').forEach((b) => {
      b.onclick = () => {
        choice = +b.dataset.beChoice;
        wrong = choice !== q.correct;
        if (wrong) {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.wrong();
        } else {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.correct();
          if (!solved.has(qIdx)) {
            solved.add(qIdx);
            if (typeof Game !== 'undefined' && Game.finishActivity && (solved.size === QUESTIONS.length || solved.size % 5 === 0)) {
              Game.finishActivity({
                activityId: 'bondenergy',
                mode: 'cards',
                correct: solved.size,
                total: QUESTIONS.length,
                xp: solved.size === QUESTIONS.length ? 70 : 25,
                badge: solved.size === QUESTIONS.length ? 'bondMaster' : null
              });
            }
          }
        }
        renderQuizQuestion();
      };
    });
    const hb = root.querySelector('#be-hint');
    if (hb) hb.onclick = () => { showHint = true; renderQuizQuestion(); };
    root.querySelector('#be-prev').onclick = () => { if (qIdx > 0) { qIdx--; choice = -1; wrong = false; showHint = false; renderQuizQuestion(); } };
    root.querySelector('#be-next').onclick = () => { if (qIdx >= QUESTIONS.length - 1) { qView = 'menu'; renderQuizMenu(); return; } qIdx++; choice = -1; wrong = false; showHint = false; renderQuizQuestion(); };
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
    grpKey = 'order';
    brokenIdx = -1;
    showInfo = false;
    qView = 'menu';
    render();
  }

  function unmount() { root = null; }

  return { mount, unmount };
})();
