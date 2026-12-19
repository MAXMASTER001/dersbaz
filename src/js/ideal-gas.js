/* js/ideal-gas.js */
'use strict';
/* =========================================================
   İdeal Gaz Denklemi (PV = nRT) — Konu Anlatımı, Basınç Birim
   Çevirici (atm ↔ cmHg ↔ mmHg) ve 12 Hesaplama Soru Kartı
   10. Sınıf Kimya · Türkiye Yüzyılı Maarif Modeli
   ========================================================= */
const IdealGasLesson = (() => {
  const examples = [
    {
      title: 'Örnek 1 · cmHg → atm dönüşümü ve hacim hesaplama',
      badges: [['P = 152 cmHg', 'Basınç'], ['t = 273 °C', 'Sıcaklık'], ['n = 2 mol', 'V = ?']],
      stem: '152 cmHg basınç altında, 273 °C sıcaklıktaki 2 mol ideal gaz kaç L hacim kaplar?',
      steps: [
        'Basıncı atm’ye çevir: P = 152 / 76 = 2 atm',
        'Sıcaklığı Kelvin’e çevir: T = 273 + 273 = 546 K (273’ün katı olduğu için R = 22,4 / 273 seçilir)',
        'P · V = n · R · T → 2 · V = 2 · (22,4 / 273) · 546',
        '2 · V = 2 · 22,4 · 2 = 89,6 → V = 44,8 L'
      ],
      result: 'V = 44,8 L'
    },
    {
      title: 'Örnek 2 · R = 0,082 ile basınç hesaplama (atm ve cmHg)',
      badges: [['n = 0,5 mol', 'V = 4,1 L'], ['t = 27 °C', 'P = ? atm / cmHg']],
      stem: '27 °C sıcaklıkta 4,1 L hacimli kapta bulunan 0,5 mol ideal gazın basıncı kaç atm ve kaç cmHg’dir?',
      steps: [
        'Sıcaklığı Kelvin’e çevir: T = 27 + 273 = 300 K (R = 0,082 seçilir)',
        'P · 4,1 = 0,5 · 0,082 · 300',
        'P · 4,1 = 0,5 · 24,6 = 12,3 → P = 12,3 / 4,1 = 3 atm',
        'cmHg’ye çevir: 3 atm × 76 = 228 cmHg'
      ],
      result: 'P = 3 atm = 228 cmHg'
    },
    {
      title: 'Örnek 3 · Kütle üzerinden mol (n = m / Mₐ) ile basınç',
      badges: [['m = 8 g He', 'He = 4 g/mol'], ['t = 0 °C', 'V = 11,2 L']],
      stem: '0 °C sıcaklıkta 11,2 L’lik kapta bulunan 8 g He gazı kaç atm basınç yapar? (He: 4 g/mol)',
      steps: [
        'Mol sayısını bul: n = m / Mₐ = 8 / 4 = 2 mol',
        'Sıcaklığı Kelvin’e çevir: T = 0 + 273 = 273 K',
        'P · 11,2 = 2 · (22,4 / 273) · 273 = 44,8',
        'P = 44,8 / 11,2 = 4 atm (istersen 4 × 76 = 304 cmHg)'
      ],
      result: 'P = 4 atm (304 cmHg)'
    }
  ];

  const questions = [
    // --- BASINÇ BİRİM ÇEVİRİLERİ (1–4) ---
    {
      cat: 'cevirme',
      topic: 'Basınç Çevirisi · cmHg → atm',
      badges: [['1 atm = 76 cmHg', ''], ['152 cmHg', '→ ? atm']],
      q: '152 cmHg basınç kaç atmosfer (atm) değerine eşittir?',
      options: ['0,5 atm', '1,5 atm', '2 atm', '3 atm'],
      correct: 2,
      hint: '1 atm = 76 cmHg olduğuna göre 152 sayısını 76’ya böl.',
      why: 'P(atm) = 152 / 76 = 2 atm.'
    },
    {
      cat: 'cevirme',
      topic: 'Basınç Çevirisi · atm → cmHg ve mmHg',
      badges: [['0,5 atm', '→ ? cmHg / mmHg']],
      q: '0,5 atm basınç sırasıyla kaç cmHg ve kaç mmHg’dir?',
      options: [
        '38 cmHg ve 380 mmHg',
        '76 cmHg ve 380 mmHg',
        '38 cmHg ve 760 mmHg',
        '19 cmHg ve 190 mmHg'
      ],
      correct: 0,
      hint: '1 atm = 76 cmHg = 760 mmHg eşitliğinin yarısını al.',
      why: '0,5 × 76 = 38 cmHg ve 0,5 × 760 = 380 mmHg.'
    },
    {
      cat: 'cevirme',
      topic: 'Basınç Çevirisi · mmHg → atm',
      badges: [['1 atm = 760 mmHg', ''], ['190 mmHg', '→ ? atm']],
      q: '190 mmHg basınç kaç atm’dir?',
      options: ['0,2 atm', '0,25 atm', '0,5 atm', '2,5 atm'],
      correct: 1,
      hint: '190 / 760 oranını sadeleştir (190 × 4 = 760).',
      why: 'P(atm) = 190 / 760 = 1 / 4 = 0,25 atm.'
    },
    {
      cat: 'cevirme',
      topic: 'Basınç Çevirisi · atm → cmHg',
      badges: [['1,5 atm', '→ ? cmHg']],
      q: '1,5 atm basınç kaç cmHg’dir?',
      options: ['96 cmHg', '114 cmHg', '152 cmHg', '190 cmHg'],
      correct: 1,
      hint: '1,5 × 76 = 76 + 38 işlemini yap.',
      why: '1 atm = 76 cmHg ve 0,5 atm = 38 cmHg olduğundan 1,5 atm = 76 + 38 = 114 cmHg.'
    },

    // --- PV = nRT HESAPLAMA SORULARI (5–12) ---
    {
      cat: 'hesap',
      topic: 'PV = nRT · Basınç Hesaplama',
      badges: [['t = 0 °C', 'V = 22,4 L'], ['n = 2 mol', 'P = ? atm']],
      q: '0 °C sıcaklıkta 22,4 L hacimli kapalı bir kapta bulunan 2 mol ideal gaz kaç atm basınç yapar?',
      options: ['1 atm', '2 atm', '3 atm', '4 atm'],
      correct: 1,
      hint: 'T = 273 K ve R = 22,4 / 273 kullanarak P · V = n · R · T denkleminde yerine koy.',
      why: 'P · 22,4 = 2 · (22,4 / 273) · 273 → P · 22,4 = 44,8 → P = 2 atm.'
    },
    {
      cat: 'hesap',
      topic: 'PV = nRT · 273 °C Sıcaklıkta Basınç',
      badges: [['t = 273 °C', 'V = 11,2 L'], ['n = 0,5 mol', 'P = ? atm']],
      q: '273 °C sıcaklıkta 11,2 L’lik kapta bulunan 0,5 mol ideal gazın basıncı kaç atm’dir?',
      options: ['0,5 atm', '1 atm', '2 atm', '4 atm'],
      correct: 2,
      hint: 'T = 273 + 273 = 546 K olur; 546 / 273 = 2 sadeleştirmesini kullan.',
      why: 'P · 11,2 = 0,5 · (22,4 / 273) · 546 = 0,5 · 22,4 · 2 = 22,4 → P = 22,4 / 11,2 = 2 atm.'
    },
    {
      cat: 'hesap',
      topic: 'PV = nRT · R = 0,082 Kullanımı',
      badges: [['t = 27 °C', 'V = 4,1 L'], ['n = 0,5 mol', 'P = ? atm']],
      q: '27 °C sıcaklıkta 4,1 L hacimli kapta bulunan 0,5 mol ideal gazın basıncı kaç atm’dir?',
      options: ['1,5 atm', '2 atm', '3 atm', '6 atm'],
      correct: 2,
      hint: 'T = 27 + 273 = 300 K ve R = 0,082 al (0,082 × 300 = 24,6).',
      why: 'P · 4,1 = 0,5 · 0,082 · 300 = 12,3 → P = 12,3 / 4,1 = 3 atm.'
    },
    {
      cat: 'hesap',
      topic: 'PV = nRT · cmHg Çevirili Hacim',
      badges: [['P = 152 cmHg', 't = 0 °C'], ['n = 1 mol', 'V = ? L']],
      q: '152 cmHg basınç altında, 0 °C sıcaklıktaki 1 mol ideal gaz kaç L hacim kaplar?',
      options: ['5,6 L', '11,2 L', '22,4 L', '44,8 L'],
      correct: 1,
      hint: 'Önce 152 cmHg basıncı atm’ye çevir (152 / 76 = 2 atm).',
      why: 'P = 152 / 76 = 2 atm, T = 273 K. 2 · V = 1 · (22,4 / 273) · 273 = 22,4 → V = 11,2 L.'
    },
    {
      cat: 'hesap',
      topic: 'PV = nRT · cmHg Çevirili Mol Sayısı',
      badges: [['P = 38 cmHg', 't = 273 °C'], ['V = 22,4 L', 'n = ? mol']],
      q: '38 cmHg basınç altında, 273 °C’de 22,4 L hacim kaplayan ideal gaz kaç moldür?',
      options: ['0,25 mol', '0,5 mol', '1 mol', '2 mol'],
      correct: 0,
      hint: '38 cmHg = 0,5 atm ve 273 °C = 546 K olarak dönüştür.',
      why: '0,5 · 22,4 = n · (22,4 / 273) · 546 → 11,2 = n · 44,8 → n = 0,25 mol.'
    },
    {
      cat: 'hesap',
      topic: 'PV = nRT · Kütle ve Mol Kütlesi',
      badges: [['m = 8 g He', 'He = 4 g/mol'], ['t = 0 °C · 5,6 L', 'P = ? atm']],
      q: '0 °C sıcaklıkta 5,6 L’lik kapta bulunan 8 g He gazı kaç atm basınç yapar? (He: 4 g/mol)',
      options: ['2 atm', '4 atm', '6 atm', '8 atm'],
      correct: 3,
      hint: 'Önce n = m / Mₐ = 8 / 4 = 2 mol bul; sonra PV = nRT uygula.',
      why: 'n = 8 / 4 = 2 mol, T = 273 K. P · 5,6 = 2 · (22,4 / 273) · 273 = 44,8 → P = 44,8 / 5,6 = 8 atm.'
    },
    {
      cat: 'hesap',
      topic: 'PV = nRT · Mol Hesaplama (R = 0,082)',
      badges: [['P = 3 atm', 'V = 8,2 L'], ['t = 27 °C', 'n = ? mol']],
      q: '27 °C sıcaklıkta 8,2 L’lik kapta 3 atm basınç yapan ideal gaz kaç moldür?',
      options: ['0,5 mol', '1 mol', '1,5 mol', '2 mol'],
      correct: 1,
      hint: 'T = 300 K, R = 0,082 al; 3 × 8,2 = 24,6 ve 0,082 × 300 = 24,6.',
      why: '3 · 8,2 = n · 0,082 · 300 → 24,6 = 24,6 · n → n = 1 mol.'
    },
    {
      cat: 'hesap',
      topic: 'PV = nRT · cmHg Çevirili Sıcaklık (°C)',
      badges: [['P = 152 cmHg', 'V = 22,4 L'], ['n = 1 mol', 't = ? °C']],
      q: '22,4 L’lik kapta bulunan 1 mol ideal gaz 152 cmHg basınç yapıyorsa sıcaklığı kaç °C’dir?',
      options: ['0 °C', '136,5 °C', '273 °C', '546 °C'],
      correct: 2,
      hint: 'Önce T’yi Kelvin (K) bul, sonra °C için 273 çıkar! (152 cmHg = 2 atm)',
      why: 'P = 2 atm. 2 · 22,4 = 1 · (22,4 / 273) · T → T = 546 K. Celsius: t = 546 − 273 = 273 °C.'
    }
  ];

  let root = null;
  let tab = 'lesson'; // 'lesson' | 'quiz'
  let filter = 'all'; // 'all' | 'cevirme' | 'hesap'
  let qView = 'menu'; // 'menu' | 'question'
  let qIndex = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  let backFn = null;
  let convVal = 1;
  let convUnit = 'atm'; // 'atm' | 'cmHg' | 'mmHg'
  const solved = new Set();

  const fmt = (v, d = 3) => Number(v.toFixed(d)).toLocaleString('tr-TR');

  function filteredIndices() {
    return questions
      .map((q, i) => ({ q, i }))
      .filter((x) => filter === 'all' || x.q.cat === filter)
      .map((x) => x.i);
  }

  function convertValues() {
    const v = Math.max(0, Number(convVal) || 0);
    const atm = convUnit === 'atm' ? v : convUnit === 'cmHg' ? v / 76 : v / 760;
    return { atm, cmHg: atm * 76, mmHg: atm * 760 };
  }

  function render() {
    if (!root) return;
    if (tab === 'quiz') {
      if (qView === 'question') renderQuestion();
      else renderQuizMenu();
      return;
    }
    renderLesson();
  }

  function topBar() {
    return `
      <nav class="topic-back pf-no-print">
        ${backFn
          ? '<button type="button" class="btn btn-sm btn-ghost" id="ig-back">← Gazlar menüsüne dön</button>'
          : '<a class="btn btn-sm btn-ghost" href="#/gaslessons">← Gazlar menüsüne dön</a>'}
        <a class="btn btn-sm btn-ghost" href="#/gaslaws">🎈 Gaz Yasaları Atölyesi</a>
      </nav>
      <h1 class="screen-title" style="font-size:clamp(21px,2.5vw,27px)!important">📐 İdeal Gaz Denklemi (P·V = n·R·T)</h1>
      <nav class="topic-back pf-no-print">
        <button type="button" class="btn btn-sm ${tab === 'lesson' ? 'btn-primary' : 'btn-ghost'}" id="ig-tab-lesson">📖 Konu Anlatımı &amp; Birim Çevirici</button>
        <button type="button" class="btn btn-sm ${tab === 'quiz' ? 'btn-primary' : 'btn-ghost'}" id="ig-tab-quiz">🎯 Soru Kartları (${solved.size}/${questions.length})</button>
      </nav>`;
  }

  function bindTopBar() {
    const b = root.querySelector('#ig-back');
    if (b && backFn) b.onclick = backFn;
    root.querySelector('#ig-tab-lesson').onclick = () => {
      if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
      tab = 'lesson';
      render();
    };
    root.querySelector('#ig-tab-quiz').onclick = () => {
      if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
      tab = 'quiz';
      qView = 'menu';
      render();
    };
  }

  function renderLesson() {
    const cv = convertValues();
    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ig-screen" data-handout-key="idealgas:lesson">
        ${topBar()}

        <div class="panel ig-hero">
          <div class="ig-eq">P · V = n · R · T</div>
          <p class="ig-lead">Boyle (V ∝ 1/P), Charles (V ∝ T) ve Avogadro (V ∝ n) yasalarının tek denklemde birleşimidir. İdeal gazın basınç, hacim, mol sayısı ve mutlak sıcaklık ilişkisini verir.</p>
          <div class="ig-var-grid">
            <div><b>P</b><span>Basınç · <strong>atm</strong></span></div>
            <div><b>V</b><span>Hacim · <strong>L</strong> (1 L = 1000 mL)</span></div>
            <div><b>n</b><span>Mol · <strong>mol</strong> (n = m / Mₐ)</span></div>
            <div><b>T</b><span>Sıcaklık · <strong>K</strong> (t°C + 273)</span></div>
            <div><b>R</b><span><strong>22,4 / 273</strong> veya <strong>0,082</strong></span></div>
          </div>
        </div>

        <div class="ig-two-col">
          <article class="panel">
            <h3>🔄 Basınç Birim Çevirmeleri</h3>
            <p class="ig-key-eq">1 atm = 76 cmHg = 760 mmHg</p>
            <table class="gl-table ig-table">
              <thead><tr><th>atm</th><th>cmHg</th><th>mmHg</th></tr></thead>
              <tbody>
                <tr><td>0,25 atm</td><td>19 cmHg</td><td>190 mmHg</td></tr>
                <tr><td>0,5 atm</td><td>38 cmHg</td><td>380 mmHg</td></tr>
                <tr><td>1 atm</td><td>76 cmHg</td><td>760 mmHg</td></tr>
                <tr><td>1,5 atm</td><td>114 cmHg</td><td>1140 mmHg</td></tr>
                <tr><td>2 atm</td><td>152 cmHg</td><td>1520 mmHg</td></tr>
              </tbody>
            </table>
            <p class="ig-tip"><b>Kural:</b> PV = nRT denkleminde basınç her zaman <b>atm</b> alınır. cmHg → 76’ya böl, mmHg → 760’a böl.</p>
          </article>

          <article class="panel">
            <h3>🧮 Canlı Basınç Çevirici (atm ↔ cmHg ↔ mmHg)</h3>
            <div class="ig-conv-row">
              <input type="number" class="inp" id="ig-conv-val" min="0" step="any" value="${convVal}" aria-label="Basınç değeri">
              <select class="inp" id="ig-conv-unit" aria-label="Basınç birimi">
                <option value="atm" ${convUnit === 'atm' ? 'selected' : ''}>atm</option>
                <option value="cmHg" ${convUnit === 'cmHg' ? 'selected' : ''}>cmHg</option>
                <option value="mmHg" ${convUnit === 'mmHg' ? 'selected' : ''}>mmHg</option>
              </select>
            </div>
            <div class="ig-conv-presets">
              <button type="button" class="btn btn-sm btn-ghost" data-ig-pre="38,cmHg">38 cmHg</button>
              <button type="button" class="btn btn-sm btn-ghost" data-ig-pre="152,cmHg">152 cmHg</button>
              <button type="button" class="btn btn-sm btn-ghost" data-ig-pre="190,mmHg">190 mmHg</button>
              <button type="button" class="btn btn-sm btn-ghost" data-ig-pre="1.5,atm">1,5 atm</button>
            </div>
            <div class="ig-conv-out" id="ig-conv-out" role="status">
              <span><b>${fmt(cv.atm)}</b> atm</span>
              <span><b>${fmt(cv.cmHg)}</b> cmHg</span>
              <span><b>${fmt(cv.mmHg)}</b> mmHg</span>
            </div>
            <div class="pf-notes" style="margin-top:10px">
              <p><b>R sabitini seçme ipucu:</b> Sıcaklık 0 °C (273 K), 273 °C (546 K) gibi 273’ün katıysa <b>R = 22,4 / 273</b>; 27 °C (300 K), 127 °C (400 K) gibi ise <b>R = 0,082</b> seçmek işlemi çok kolaylaştırır.</p>
            </div>
          </article>
        </div>

        <h2 style="font-size:18px;margin:16px 0 8px">Birlikte Çözelim · 3 Örnek</h2>
        ${examples.map((ex) => `
          <article class="pp-example ig-example">
            <h3>${ex.title}</h3>
            <div class="pp-atom-labels">${ex.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}</div>
            <p>${ex.stem}</p>
            <details>
              <summary>Çözümü aç</summary>
              <ol class="ig-steps">${ex.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
              <p class="pp-result">${ex.result}</p>
            </details>
          </article>`).join('')}

        <div style="margin-top:14px">
          <button type="button" class="btn btn-primary" id="ig-go-quiz">🎯 Şimdi 12 Soru Kartını Çöz →</button>
        </div>
      </section>`;

    bindTopBar();
    const updateConv = () => {
      const c = convertValues();
      const out = root.querySelector('#ig-conv-out');
      if (out) {
        out.innerHTML = `<span><b>${fmt(c.atm)}</b> atm</span><span><b>${fmt(c.cmHg)}</b> cmHg</span><span><b>${fmt(c.mmHg)}</b> mmHg</span>`;
      }
    };
    root.querySelector('#ig-conv-val').oninput = (ev) => { convVal = ev.target.value; updateConv(); };
    root.querySelector('#ig-conv-unit').onchange = (ev) => { convUnit = ev.target.value; updateConv(); };
    root.querySelectorAll('[data-ig-pre]').forEach((btn) => {
      btn.onclick = () => {
        const [v, u] = btn.dataset.igPre.split(',');
        convVal = Number(v);
        convUnit = u;
        root.querySelector('#ig-conv-val').value = convVal;
        root.querySelector('#ig-conv-unit').value = convUnit;
        updateConv();
      };
    });
    root.querySelector('#ig-go-quiz').onclick = () => {
      if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
      tab = 'quiz';
      qView = 'menu';
      render();
    };
  }

  function renderQuizMenu() {
    const list = filteredIndices();
    const cevCount = questions.filter((q) => q.cat === 'cevirme').length;
    const hesCount = questions.filter((q) => q.cat === 'hesap').length;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ig-screen">
        ${topBar()}
        <p class="sub" style="margin:4px 0 10px">${questions.length} soru · Basınç çevirileri (${cevCount}) ve PV = nRT hesaplamaları (${hesCount}) · Tamamlanan: <b>${solved.size} / ${questions.length}</b></p>
        <nav class="topic-back" aria-label="Soru filtresi">
          <button type="button" class="btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-ghost'}" data-ig-filter="all">Tümü (${questions.length})</button>
          <button type="button" class="btn btn-sm ${filter === 'cevirme' ? 'btn-primary' : 'btn-ghost'}" data-ig-filter="cevirme">🔄 Basınç Çevirileri (${cevCount})</button>
          <button type="button" class="btn btn-sm ${filter === 'hesap' ? 'btn-primary' : 'btn-ghost'}" data-ig-filter="hesap">🧮 PV = nRT Hesaplama (${hesCount})</button>
        </nav>
        <div class="pp-question-grid">
          ${list.map((idx) => {
            const q = questions[idx];
            const done = solved.has(idx);
            return `<button type="button" class="pp-question-tile ${done ? 'pp-solved' : ''}" data-ig-open="${idx}">
              <b>${idx + 1}</b>
              <span>${q.topic.replace('Basınç Çevirisi · ', '').replace('PV = nRT · ', '')}</span>
              <small>${done ? '✓ Tamamlandı' : (q.cat === 'cevirme' ? 'Çeviri' : 'Hesaplama')}</small>
            </button>`;
          }).join('')}
        </div>
      </section>`;

    bindTopBar();
    root.querySelectorAll('[data-ig-filter]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        filter = b.dataset.igFilter;
        renderQuizMenu();
      };
    });
    root.querySelectorAll('[data-ig-open]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        qIndex = +b.dataset.igOpen;
        choice = -1;
        wrong = false;
        showHint = false;
        qView = 'question';
        renderQuestion();
      };
    });
  }

  function renderQuestion() {
    const list = filteredIndices();
    const pos = Math.max(0, list.indexOf(qIndex));
    const q = questions[qIndex];
    const isCorrect = choice === q.correct;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ig-screen" data-handout-key="idealgas:q:${qIndex}">
        <nav class="topic-back">
          <button type="button" class="btn btn-sm btn-ghost" id="ig-q-list">← Soru kartlarına dön</button>
          <button type="button" class="btn btn-sm btn-ghost" id="ig-q-lesson">📖 Konu bilgisi</button>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(20px,2.3vw,24px)!important">${q.topic}</h1>
        <p style="margin:4px 0 8px;font-size:13.5px">Soru ${qIndex + 1} / ${questions.length} · Çözülen: <b>${solved.size} / ${questions.length}</b> · Hatırla: <b>1 atm = 76 cmHg = 760 mmHg</b> · <b>T(K) = t(°C) + 273</b></p>
        <div class="pp-atom-labels">
          ${q.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}
        </div>
        <h2 style="font-size:clamp(15.5px,1.9vw,18.5px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
        <div class="pp-choice-grid">
          ${q.options.map((opt, i) => (isCorrect && i !== q.correct)
            ? ''
            : `<button type="button" class="pp-choice ${isCorrect ? 'pp-correct' : ''}" data-ig-choice="${i}" ${isCorrect ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`
          ).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${isCorrect
            ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>`
            : wrong
              ? '<p class="pp-retry">Yanlış cevap. Birimleri (atm ve Kelvin) kontrol edip tekrar dene.</p>'
              : ''}
        </div>
        ${!isCorrect
          ? `<div style="margin:10px 0"><button type="button" class="btn btn-sm btn-ghost" id="ig-hint">💡 İpucu</button>${showHint ? `<p style="margin:8px 0 0;font-size:14px;color:#002395">${q.hint}</p>` : ''}</div>`
          : ''}
        <nav class="topic-back" style="margin-top:14px">
          <button type="button" class="btn btn-ghost" id="ig-prev" ${pos === 0 ? 'disabled' : ''}>← Önceki soru</button>
          <button type="button" class="btn btn-primary" id="ig-next">${pos >= list.length - 1 ? 'Soru kartlarına dön' : 'Sonraki soru →'}</button>
        </nav>
      </section>`;

    root.querySelector('#ig-q-list').onclick = () => { qView = 'menu'; renderQuizMenu(); };
    root.querySelector('#ig-q-lesson').onclick = () => { tab = 'lesson'; renderLesson(); };
    root.querySelectorAll('[data-ig-choice]').forEach((b) => {
      b.onclick = () => {
        choice = +b.dataset.igChoice;
        wrong = choice !== q.correct;
        if (wrong) {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.wrong();
        } else {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.correct();
          if (!solved.has(qIndex)) {
            solved.add(qIndex);
            if (typeof Game !== 'undefined' && Game.finishActivity) {
              const allDone = solved.size === questions.length;
              if (allDone || solved.size % 4 === 0) {
                Game.finishActivity({
                  activityId: 'idealgas',
                  mode: 'cards',
                  correct: solved.size,
                  total: questions.length,
                  xp: allDone ? 80 : 30,
                  badge: allDone ? 'gasMaster' : null
                });
              }
            }
          }
        }
        renderQuestion();
      };
    });

    const hintBtn = root.querySelector('#ig-hint');
    if (hintBtn) hintBtn.onclick = () => { showHint = true; renderQuestion(); };

    root.querySelector('#ig-prev').onclick = () => {
      if (pos > 0) {
        qIndex = list[pos - 1];
        choice = -1;
        wrong = false;
        showHint = false;
        renderQuestion();
      }
    };
    root.querySelector('#ig-next').onclick = () => {
      if (pos >= list.length - 1) {
        qView = 'menu';
        renderQuizMenu();
        return;
      }
      qIndex = list[pos + 1];
      choice = -1;
      wrong = false;
      showHint = false;
      renderQuestion();
    };
  }

  function mount(app, onBack = null) {
    root = app;
    backFn = typeof onBack === 'function' ? onBack : null;
    tab = 'lesson';
    filter = 'all';
    qView = 'menu';
    render();
  }

  function unmount() {
    root = null;
    backFn = null;
  }

  return { mount, unmount };
})();
