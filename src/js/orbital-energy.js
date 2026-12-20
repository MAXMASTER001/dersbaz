/* js/orbital-energy.js */
'use strict';
/* =========================================================
   Orbitallerin Enerjilerinin Kıyaslanması — 12 Soru Kartı
   Madelung–Klechkowski (n + l) Kuralı · 9. Sınıf Kimya
   ========================================================= */
const OrbitalEnergyQuiz = (() => {
  const QUESTIONS = [
    {
      topic: '4s ve 3d Kıyaslaması',
      badges: [['4s', 'n=4, l=0'], ['3d', 'n=3, l=2']],
      q: 'Çok elektronlu bir atomda 4s ve 3d orbitallerinin enerjileri arasındaki ilişki hangisidir?',
      options: ['4s > 3d', '3d > 4s', '4s = 3d', 'Karşılaştırılamaz'],
      correct: 1,
      hint: 'n + l değerlerini hesapla: s için l = 0, d için l = 2.',
      why: '4s için n + l = 4 + 0 = 4; 3d için n + l = 3 + 2 = 5’tir. n + l değeri büyük olduğundan 3d > 4s (bu yüzden elektronlar önce 4s’ye yerleşir).'
    },
    {
      topic: 'Eşit (n + l) Durumu · 3p ve 4s',
      badges: [['3p', 'n+l = 4'], ['4s', 'n+l = 4']],
      q: 'n + l değerleri eşit olan 3p ve 4s orbitallerinden hangisinin enerjisi daha büyüktür?',
      options: ['3p > 4s', '4s > 3p', '3p = 4s', '4s’nin l değeri büyük olduğu için 4s küçüktür'],
      correct: 1,
      hint: 'n + l değerleri eşitse baş kuantum sayısı (n) büyük olan orbital daha yüksek enerjilidir.',
      why: '3p (3+1=4) ve 4s (4+0=4) için n + l eşittir. Baş kuantum sayısı büyük olan 4s (n=4), 3p’den (n=3) daha yüksek enerjilidir: 4s > 3p.'
    },
    {
      topic: 'Eşit (n + l) Durumu · 3d ve 4p',
      badges: [['3d', '3 + 2 = 5'], ['4p', '4 + 1 = 5']],
      q: '3d ve 4p orbitallerinin enerjilerinin karşılaştırılması hangisinde doğru verilmiştir?',
      options: ['3d > 4p', '4p > 3d', '3d = 4p', '3d > 4p > 5s'],
      correct: 1,
      hint: 'İkisinin de n + l toplamı 5’tir; n değerlerini karşılaştır.',
      why: '3d (3+2=5) ve 4p (4+1=5) eşit n + l değerine sahiptir. n değeri daha büyük olduğu için 4p > 3d olur.'
    },
    {
      topic: 'Üçlü Sıralama (n + l = 5)',
      badges: [['3d', '4p'], ['5s', 'Hepsinde n+l = 5']],
      q: '3d, 4p ve 5s orbitallerinin enerjilerinin büyükten küçüğe doğru sıralaması hangisidir?',
      options: ['3d > 4p > 5s', '4p > 5s > 3d', '5s > 4p > 3d', '5s = 4p = 3d'],
      correct: 2,
      hint: 'Üçünün de n + l toplamı 5’tir; baş kuantum sayılarına (n = 3, 4, 5) göre sırala.',
      why: 'n + l = 5 olan orbitallerde n büyüdükçe enerji artar: 5s > 4p > 3d.'
    },
    {
      topic: 'Üçlü Sıralama (n + l = 7)',
      badges: [['4f (4+3)', '5d (5+2)'], ['6p (6+1)', 'n + l = 7']],
      q: '4f, 5d ve 6p orbitallerinin enerjilerinin küçükten büyüğe doğru sıralaması hangisidir?',
      options: ['4f < 5d < 6p', '6p < 5d < 4f', '5d < 4f < 6p', '4f < 6p < 5d'],
      correct: 0,
      hint: 'f için l = 3, d için l = 2, p için l = 1. Üçünde de n + l = 7 olduğuna dikkat et.',
      why: 'n + l = 7 olduğundan baş kuantum sayısı küçükten büyüğe sıralanır: 4f < 5d < 6p.'
    },
    {
      topic: '2. ve 3. Katman Kıyaslaması',
      badges: [['2s', '2p'], ['3s', 'Enerji sırası?']],
      q: '2s, 2p ve 3s orbitallerinin enerjilerinin büyükten küçüğe doğru sıralaması hangisidir?',
      options: ['2p > 3s > 2s', '3s > 2p > 2s', '2s > 2p > 3s', '3s = 2p > 2s'],
      correct: 1,
      hint: '2s: 2+0=2 · 2p: 2+1=3 · 3s: 3+0=3. 2p ile 3s eşit toplamda olduğundan n’ye bak.',
      why: '2s (2) en küçüktür. 2p (3) ve 3s (3) eşit n + l değerindedir; n = 3 > 2 olduğu için 3s > 2p > 2s.'
    },
    {
      topic: 'En Yüksek Enerjili Orbital',
      badges: [['4s · 3d · 4p · 5s', 'Hangisi en büyük?']],
      q: '4s, 3d, 4p ve 5s orbitallerinden hangisinin enerjisi en büyüktür?',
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
      hint: 'Aufbau kuralına göre elektronlar enerjisi en düşük orbitalden başlayarak yerleşir.',
      why: 'Enerji sırası 3p (n+l=4, n=3) < 4s (n+l=4, n=4) < 3d (n+l=5) olduğundan dolma sırası 3p → 4s → 3d’dir.'
    },
    {
      topic: 'Eş Enerjili (Dejenere) Orbitaller',
      badges: [['2pₓ', '2pᵧ'], ['2p_z', 'Aynı alt kabuk']],
      q: 'Aynı atomdaki 2pₓ, 2pᵧ ve 2p_z orbitallerinin enerjileri arasındaki ilişki hangisidir?',
      options: ['2pₓ > 2pᵧ > 2p_z', '2p_z > 2pᵧ > 2pₓ', '2pₓ = 2pᵧ = 2p_z', '2pₓ > 2pᵧ = 2p_z'],
      correct: 2,
      hint: 'Üçü de aynı ana enerji düzeyinde (n=2) ve aynı p alt kabuğunda (l=1) bulunur.',
      why: 'Aynı alt kabuktaki orbitaller (üç 2p orbitali veya beş 3d orbitali) birbirine eş enerjilidir: 2pₓ = 2pᵧ = 2p_z.'
    },
    {
      topic: 'n + l = 6 Kıyaslaması',
      badges: [['4d', '5p'], ['6s', 'Hangisi en düşük?']],
      q: '4d, 5p ve 6s orbitallerinden hangisinin enerjisi en düşüktür?',
      options: ['4d', '5p', '6s', 'Üçünün enerjisi eşittir'],
      correct: 0,
      hint: '4d (4+2=6), 5p (5+1=6), 6s (6+0=6). Eşit toplamda n değeri en küçük olanı bul.',
      why: 'Üç orbitalin de n + l değeri 6’dır. Baş kuantum sayısı en küçük olan 4d (n=4) en düşük enerjilidir (4d < 5p < 6s).'
    },
    {
      topic: 'Aynı Katmanda (n = 3) Enerji',
      badges: [['3s (l=0)', '3p (l=1)'], ['3d (l=2)', 'n = 3 sabit']],
      q: 'Çok elektronlu bir atomda aynı enerji düzeyindeki 3s, 3p ve 3d orbitallerinin enerji sıralaması hangisidir?',
      options: ['3s > 3p > 3d', '3d > 3p > 3s', '3s = 3p = 3d', '3p > 3d > 3s'],
      correct: 1,
      hint: 'n aynı iken l değeri (s=0, p=1, d=2) büyüdükçe n + l ve enerji artar.',
      why: '3s (3+0=3) < 3p (3+1=4) < 3d (3+2=5) → Büyükten küçüğe: 3d > 3p > 3s.'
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
  let view = 'menu';
  let qIdx = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  let showInfo = false;
  const solved = new Set();

  function infoBox() {
    if (!showInfo) return '';
    return `<div class="panel rx-preinfo" style="margin:8px 0 12px">
      <h3>📘 Ön Bilgi · Madelung–Klechkowski (n + l) Kuralı</h3>
      <ul style="margin:6px 0;padding-left:18px;font-size:13.5px;line-height:1.55">
        <li><b>l değerleri:</b> <b>s = 0</b> · <b>p = 1</b> · <b>d = 2</b> · <b>f = 3</b></li>
        <li><b>1. Kural:</b> <b>n + l</b> toplamı büyük olan orbitalin enerjisi daha büyüktür (ör. 3d: 3+2=5 &gt; 4s: 4+0=4).</li>
        <li><b>2. Kural:</b> <b>n + l</b> toplamları <b>eşitse</b> baş kuantum sayısı (<b>n</b>) büyük olanın enerjisi daha büyüktür (ör. 5s &gt; 4p &gt; 3d).</li>
        <li><b>Eş enerjili orbitaller:</b> Aynı alt kabuktaki orbitaller (2pₓ = 2pᵧ = 2p_z) eş enerjilidir.</li>
        <li><b>Enerji artış sırası:</b> <code>1s &lt; 2s &lt; 2p &lt; 3s &lt; 3p &lt; 4s &lt; 3d &lt; 4p &lt; 5s &lt; 4d &lt; 5p &lt; 6s &lt; 4f &lt; 5d &lt; 6p</code></li>
      </ul>
    </div>`;
  }

  function renderMenu() {
    view = 'menu';
    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen">
        <nav class="topic-back">
          <a class="btn btn-sm btn-ghost" href="#/menu">← Sınıf menüsüne dön</a>
          <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-gold'}" id="oe-info-btn" aria-expanded="${showInfo}">${showInfo ? '📘 (n + l) Kuralını Gizle' : '📘 Ön Bilgi (n + l Kuralı)'}</button>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(21px,2.5vw,27px)!important">📊 Orbitallerin Enerjilerinin Kıyaslanması</h1>
        <p class="sub" style="margin:4px 0 10px">${QUESTIONS.length} dört şıklı soru kartı · (n + l) kuralı, eşit toplam durumu ve eş enerjili orbitaller · Tamamlanan: <b>${solved.size} / ${QUESTIONS.length}</b></p>
        ${infoBox()}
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

    root.querySelector('#oe-info-btn').onclick = () => { showInfo = !showInfo; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); renderMenu(); };
    root.querySelectorAll('[data-oe-open]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        qIdx = +b.dataset.oeOpen;
        choice = -1;
        wrong = false;
        showHint = false;
        renderQuestion();
      };
    });
  }

  function renderQuestion() {
    view = 'question';
    const q = QUESTIONS[qIdx];
    const ok = choice === q.correct;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen" data-handout-key="orbitalenergy:${qIdx}">
        <nav class="topic-back">
          <button type="button" class="btn btn-sm btn-ghost" id="oe-list">← Soru kartlarına dön</button>
          <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-gold'}" id="oe-q-info" aria-expanded="${showInfo}">${showInfo ? '📘 Kuralı Gizle' : '📘 (n + l) Kuralı'}</button>
        </nav>
        ${infoBox()}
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

    root.querySelector('#oe-list').onclick = renderMenu;
    root.querySelector('#oe-q-info').onclick = () => { showInfo = !showInfo; if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click(); renderQuestion(); };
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
    root.querySelector('#oe-next').onclick = () => { if (qIdx >= QUESTIONS.length - 1) { renderMenu(); return; } qIdx++; choice = -1; wrong = false; showHint = false; renderQuestion(); };
  }

  function mount(app) {
    root = app;
    view = 'menu';
    showInfo = false;
    renderMenu();
  }

  function unmount() { root = null; }

  return { mount, unmount };
})();
