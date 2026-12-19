/* js/mol-quiz.js */
'use strict';
/* =========================================================
   Mol Kavramı Soru Kartları — 16 Dört Şıklı Soru
   Tanecik ↔ Mol · Gram ↔ Mol · Mol Atom · Tane Atom
   10. Sınıf Kimya · Türkiye Yüzyılı Maarif Modeli
   ========================================================= */
const MolQuiz = (() => {
  const questions = [
    // --- 1. TANECİKTEN MOLE / MOLDEN TANECİĞE (1–4) ---
    {
      cat: 'tanecik',
      label: 'Tanecik → Mol',
      badges: [['N = 3,01 × 10²³', 'He atomu'], ['Nₐ = 6,02 × 10²³', 'n = ? mol']],
      q: '3,01 × 10²³ tane He atomu kaç moldür? (Nₐ = 6,02 × 10²³)',
      options: ['0,25 mol', '0,5 mol', '1 mol', '2 mol'],
      correct: 1,
      hint: 'n = N / Nₐ formülünü kullan: 3,01 sayısı 6,02’nin yarısıdır.',
      why: 'n = (3,01 × 10²³) / (6,02 × 10²³) = 0,5 mol.'
    },
    {
      cat: 'tanecik',
      label: 'Tanecik → Mol',
      badges: [['N = 1,204 × 10²⁴', 'H₂O molekülü'], ['Nₐ = 6,02 × 10²³', 'n = ? mol']],
      q: '1,204 × 10²⁴ tane H₂O molekülü kaç moldür? (Nₐ = 6,02 × 10²³)',
      options: ['0,2 mol', '1 mol', '2 mol', '4 mol'],
      correct: 2,
      hint: '1,204 × 10²⁴ = 12,04 × 10²³ olarak yazıp 6,02 × 10²³’e böl.',
      why: 'n = (12,04 × 10²³) / (6,02 × 10²³) = 2 mol.'
    },
    {
      cat: 'tanecik',
      label: 'Tanecik → Mol',
      badges: [['N = 1,505 × 10²³', 'CO₂ molekülü'], ['Nₐ = 6,02 × 10²³', 'n = ? mol']],
      q: '1,505 × 10²³ tane CO₂ molekülü kaç moldür? (Nₐ = 6,02 × 10²³)',
      options: ['0,25 mol', '0,5 mol', '0,75 mol', '2,5 mol'],
      correct: 0,
      hint: '6,02’nin dörtte biri 1,505’tir.',
      why: 'n = (1,505 × 10²³) / (6,02 × 10²³) = 1 / 4 = 0,25 mol.'
    },
    {
      cat: 'tanecik',
      label: 'Mol → Tanecik',
      badges: [['n = 0,3 mol', 'O₂ molekülü'], ['Nₐ = 6,02 × 10²³', 'N = ? tane']],
      q: '0,3 mol O₂ gazında kaç tane O₂ molekülü bulunur? (Nₐ = 6,02 × 10²³)',
      options: ['1,806 × 10²³ tane', '3,01 × 10²³ tane', '6,02 × 10²³ tane', '1,204 × 10²⁴ tane'],
      correct: 0,
      hint: 'N = n × Nₐ formülünden 0,3 × 6,02 × 10²³ işlemini yap.',
      why: 'N = 0,3 × 6,02 × 10²³ = 1,806 × 10²³ tane O₂ molekülü.'
    },

    // --- 2. GRAMDAN MOLE / MOLDEN GRAMA (5–8) ---
    {
      cat: 'gram',
      label: 'Gram → Mol',
      badges: [['m = 36 g H₂O', 'H: 1 · O: 16'], ['Mₐ = 18 g/mol', 'n = ? mol']],
      q: '36 gram su (H₂O) kaç moldür? (H: 1, O: 16 g/mol)',
      options: ['1 mol', '1,5 mol', '2 mol', '3 mol'],
      correct: 2,
      hint: 'H₂O’nun mol kütlesi 2(1) + 16 = 18 g/mol’dür. n = m / Mₐ uygula.',
      why: 'Mₐ(H₂O) = 18 g/mol → n = 36 / 18 = 2 mol.'
    },
    {
      cat: 'gram',
      label: 'Gram → Mol',
      badges: [['m = 22 g CO₂', 'C: 12 · O: 16'], ['Mₐ = 44 g/mol', 'n = ? mol']],
      q: '22 gram karbondioksit (CO₂) kaç moldür? (C: 12, O: 16 g/mol)',
      options: ['0,25 mol', '0,5 mol', '1 mol', '2 mol'],
      correct: 1,
      hint: 'Mₐ(CO₂) = 12 + 2(16) = 44 g/mol. 22 / 44 oranını bul.',
      why: 'Mₐ(CO₂) = 44 g/mol → n = 22 / 44 = 0,5 mol.'
    },
    {
      cat: 'gram',
      label: 'Gram → Mol',
      badges: [['m = 8 g CH₄', 'C: 12 · H: 1'], ['Mₐ = 16 g/mol', 'n = ? mol']],
      q: '8 gram metan (CH₄) gazı kaç moldür? (C: 12, H: 1 g/mol)',
      options: ['0,2 mol', '0,5 mol', '1 mol', '2 mol'],
      correct: 1,
      hint: 'Mₐ(CH₄) = 12 + 4(1) = 16 g/mol. n = 8 / 16.',
      why: 'Mₐ(CH₄) = 16 g/mol → n = 8 / 16 = 0,5 mol.'
    },
    {
      cat: 'gram',
      label: 'Mol → Gram',
      badges: [['n = 0,25 mol', 'CaCO₃'], ['Ca: 40 · C: 12 · O: 16', 'm = ? g']],
      q: '0,25 mol CaCO₃ bileşiği kaç gramdır? (Ca: 40, C: 12, O: 16 g/mol)',
      options: ['20 g', '25 g', '50 g', '75 g'],
      correct: 1,
      hint: 'Mₐ(CaCO₃) = 40 + 12 + 3(16) = 100 g/mol. m = n × Mₐ kullan.',
      why: 'Mₐ(CaCO₃) = 100 g/mol → m = 0,25 × 100 = 25 g.'
    },

    // --- 3. BİLEŞİKTE KAÇ MOL ATOM VAR? (9–12) ---
    {
      cat: 'mol_atom',
      label: 'Kaç mol atom?',
      badges: [['1 mol H₂O', '2 H + 1 O'], ['Toplam mol atom?', '']],
      q: '1 mol H₂O bileşiğinde toplam kaç mol atom bulunur?',
      options: ['1 mol atom', '2 mol atom', '3 mol atom', '6 mol atom'],
      correct: 2,
      hint: 'Bir H₂O formülünde 2 hidrojen + 1 oksijen = 3 atom vardır.',
      why: '1 mol H₂O bileşiğinde 2 mol H atomu ve 1 mol O atomu olmak üzere toplam 2 + 1 = 3 mol atom vardır.'
    },
    {
      cat: 'mol_atom',
      label: 'Kaç mol atom?',
      badges: [['1 mol NH₃', '1 N + 3 H'], ['H ve toplam mol atom?', '']],
      q: '1 mol NH₃ (amonyak) bileşiğinde kaç mol H atomu ve toplam kaç mol atom vardır?',
      options: [
        '1 mol H atomu, toplam 3 mol atom',
        '3 mol H atomu, toplam 4 mol atom',
        '3 mol H atomu, toplam 3 mol atom',
        '4 mol H atomu, toplam 5 mol atom'
      ],
      correct: 1,
      hint: 'Formüldeki alt indislere bak: N için 1, H için 3.',
      why: '1 mol NH₃ bileşiğinde 1 mol N ve 3 mol H atomu bulunur; toplam atom sayısı 1 + 3 = 4 mol atomdur.'
    },
    {
      cat: 'mol_atom',
      label: 'Kaç mol atom?',
      badges: [['2 mol CH₄', '1 C + 4 H = 5 atom'], ['Toplam mol atom?', '']],
      q: '2 mol CH₄ bileşiğinde toplam kaç mol atom bulunur?',
      options: ['5 mol atom', '8 mol atom', '10 mol atom', '12 mol atom'],
      correct: 2,
      hint: '1 mol CH₄’te 5 mol atom varsa 2 mol CH₄’te kaç mol atom olur?',
      why: '1 mol CH₄’te (1 + 4) = 5 mol atom bulunur. 2 mol CH₄’te 2 × 5 = 10 mol atom vardır.'
    },
    {
      cat: 'mol_atom',
      label: 'Kaç mol atom?',
      badges: [['0,5 mol H₂SO₄', '2 H + 1 S + 4 O'], ['O ve toplam mol atom?', '']],
      q: '0,5 mol H₂SO₄ bileşiğinde kaç mol O atomu ve toplam kaç mol atom bulunur?',
      options: [
        '2 mol O atomu, toplam 3,5 mol atom',
        '4 mol O atomu, toplam 7 mol atom',
        '2 mol O atomu, toplam 7 mol atom',
        '1 mol O atomu, toplam 3,5 mol atom'
      ],
      correct: 0,
      hint: 'Her alt indisi bileşiğin mol sayısı (0,5) ile çarp.',
      why: 'O atomu: 0,5 × 4 = 2 mol O. Toplam atom: 0,5 × (2 + 1 + 4) = 0,5 × 7 = 3,5 mol atom.'
    },

    // --- 4. BİLEŞİKTE KAÇ TANE ATOM VAR? (13–16) ---
    {
      cat: 'tane_atom',
      label: 'Kaç tane atom?',
      badges: [['1 mol CO₂', '1 C + 2 O = 3 atom'], ['Kaç tane atom?', 'Nₐ cinsinden']],
      q: '1 mol CO₂ bileşiğinde toplam kaç tane atom bulunur? (Nₐ: Avogadro sayısı)',
      options: ['Nₐ tane', '2 · Nₐ tane', '3 · Nₐ tane', '6 · Nₐ tane'],
      correct: 2,
      hint: 'Önce kaç mol atom olduğunu bul (3 mol atom), sonra Nₐ ile çarp.',
      why: '1 mol CO₂’de 1 + 2 = 3 mol atom vardır. 1 mol = Nₐ tane olduğundan toplam 3 · Nₐ tane atom bulunur.'
    },
    {
      cat: 'tane_atom',
      label: 'Kaç tane atom?',
      badges: [['1 mol CH₄', '5 mol atom'], ['Nₐ = 6,02 × 10²³', 'Kaç tane atom?']],
      q: '1 mol CH₄ bileşiğinde toplam kaç tane atom vardır? (Nₐ = 6,02 × 10²³)',
      options: ['6,02 × 10²³ tane', '1,204 × 10²⁴ tane', '2,408 × 10²⁴ tane', '3,01 × 10²⁴ tane'],
      correct: 3,
      hint: '1 mol CH₄’te 5 mol atom vardır. 5 × 6,02 × 10²³ = 30,1 × 10²³ = ?',
      why: '1 mol CH₄ = 5 mol atom → 5 × 6,02 × 10²³ = 30,1 × 10²³ = 3,01 × 10²⁴ tane atom.'
    },
    {
      cat: 'tane_atom',
      label: 'Kaç tane atom?',
      badges: [['0,5 mol H₂O', '0,5 × 3 = 1,5 mol atom'], ['Nₐ = 6,02 × 10²³', 'Kaç tane atom?']],
      q: '0,5 mol H₂O bileşiğinde toplam kaç tane atom vardır? (Nₐ = 6,02 × 10²³)',
      options: ['3,01 × 10²³ tane', '6,02 × 10²³ tane', '9,03 × 10²³ tane', '1,806 × 10²⁴ tane'],
      correct: 2,
      hint: '0,5 mol H₂O’da 1,5 mol atom vardır. 1,5 × 6,02 × 10²³ işlemini yap.',
      why: '0,5 × 3 = 1,5 mol atom → 1,5 × 6,02 × 10²³ = 9,03 × 10²³ tane atom.'
    },
    {
      cat: 'tane_atom',
      label: 'Kaç tane atom?',
      badges: [['2 mol NH₃', '2 × 3 = 6 mol H'], ['Kaç tane H atomu?', 'Nₐ cinsinden']],
      q: '2 mol NH₃ bileşiğinde kaç tane hidrojen (H) atomu bulunur? (Nₐ: Avogadro sayısı)',
      options: ['2 · Nₐ tane', '3 · Nₐ tane', '6 · Nₐ tane', '8 · Nₐ tane'],
      correct: 2,
      hint: '1 mol NH₃’te 3 mol H atomu vardır; 2 mol NH₃’te kaç mol H atomu olur?',
      why: '2 mol NH₃ bileşiğinde 2 × 3 = 6 mol H atomu, yani 6 · Nₐ tane H atomu bulunur.'
    }
  ];

  let root = null;
  let filter = 'all'; // 'all' | 'tanecik' | 'gram' | 'mol_atom' | 'tane_atom'
  let view = 'menu';  // 'menu' | 'question'
  let qIndex = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  let showInfo = false;
  const solved = new Set();

  const filteredIndices = () => questions
    .map((q, i) => ({ q, i }))
    .filter((x) => filter === 'all' || x.q.cat === filter)
    .map((x) => x.i);

  function infoBox() {
    if (!showInfo) return '';
    return `<div class="panel rx-preinfo" style="margin:8px 0 12px">
      <h3>📘 Hızlı Mol Formülleri</h3>
      <ul style="margin:6px 0;padding-left:18px;font-size:13.5px;line-height:1.55">
        <li><b>Tanecik ↔ Mol:</b> <code>n = N / Nₐ</code> &nbsp; (Nₐ = 6,02 × 10²³)</li>
        <li><b>Gram ↔ Mol:</b> <code>n = m / Mₐ</code> &nbsp; (m: kütle, Mₐ: 1 mol kütlesi)</li>
        <li><b>Bileşikte mol atom:</b> <code>Mol atom = Bileşiğin molü × Formüldeki atom sayısı</code></li>
        <li><b>Bileşikte tane atom:</b> <code>Tane atom = Mol atom × Nₐ</code></li>
      </ul>
    </div>`;
  }

  function renderMenu() {
    view = 'menu';
    const list = filteredIndices();
    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy">
        <nav class="topic-back">
          <a class="btn btn-sm btn-ghost" href="#/menu">← Sınıf menüsüne dön</a>
          <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-gold'}" id="mq-info-btn" aria-expanded="${showInfo}">${showInfo ? '📘 Formülleri Gizle' : '📘 Hızlı Formüller'}</button>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(21px,2.5vw,27px)!important">🎯 Mol Kavramı Soru Kartları</h1>
        <p class="sub" style="margin:4px 0 10px">${questions.length} dört şıklı soru · Tanecikten mole, gramdan mole, mol atom ve tane atom · Tamamlanan: <b>${solved.size} / ${questions.length}</b></p>
        ${infoBox()}
        <nav class="topic-back" aria-label="Soru kategorisi">
          ${[
            ['all', 'Tümü (16)'],
            ['tanecik', '✨ Tanecik ↔ Mol (4)'],
            ['gram', '⚖️ Gram ↔ Mol (4)'],
            ['mol_atom', '🧪 Kaç Mol Atom? (4)'],
            ['tane_atom', '🔢 Kaç Tane Atom? (4)']
          ].map(([k, lbl]) => `<button type="button" class="btn btn-sm ${filter === k ? 'btn-primary' : 'btn-ghost'}" data-mq-filter="${k}">${lbl}</button>`).join('')}
        </nav>
        <div class="pp-question-grid">
          ${list.map((idx) => {
            const q = questions[idx];
            const done = solved.has(idx);
            return `<button type="button" class="pp-question-tile ${done ? 'pp-solved' : ''}" data-mq-open="${idx}">
              <b>${idx + 1}</b>
              <span>${q.label}</span>
              <small>${done ? '✓ Tamamlandı' : '4 şıklı soru'}</small>
            </button>`;
          }).join('')}
        </div>
      </section>`;

    root.querySelector('#mq-info-btn').onclick = () => {
      showInfo = !showInfo;
      if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
      renderMenu();
    };
    root.querySelectorAll('[data-mq-filter]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        filter = b.dataset.mqFilter;
        renderMenu();
      };
    });
    root.querySelectorAll('[data-mq-open]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        qIndex = +b.dataset.mqOpen;
        choice = -1;
        wrong = false;
        showHint = false;
        renderQuestion();
      };
    });
  }

  function renderQuestion() {
    view = 'question';
    const list = filteredIndices();
    const pos = Math.max(0, list.indexOf(qIndex));
    const q = questions[qIndex];
    const ok = choice === q.correct;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy" data-handout-key="molquiz:${qIndex}">
        <nav class="topic-back">
          <button type="button" class="btn btn-sm btn-ghost" id="mq-list">← Soru kartlarına dön</button>
          <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-gold'}" id="mq-q-info" aria-expanded="${showInfo}">${showInfo ? '📘 Formülleri Gizle' : '📘 Hızlı Formüller'}</button>
        </nav>
        ${infoBox()}
        <h1 class="screen-title" style="font-size:clamp(20px,2.3vw,24px)!important">${q.label} · Soru ${qIndex + 1} / ${questions.length}</h1>
        <p style="margin:4px 0 8px;font-size:13.5px">Çözülen: <b>${solved.size} / ${questions.length}</b></p>
        <div class="pp-atom-labels">
          ${q.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}
        </div>
        <h2 style="font-size:clamp(15.5px,1.9vw,18.5px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
        <div class="pp-choice-grid">
          ${q.options.map((opt, i) => (ok && i !== q.correct)
            ? ''
            : `<button type="button" class="pp-choice ${ok ? 'pp-correct' : ''}" data-mq-choice="${i}" ${ok ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`
          ).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${ok
            ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>`
            : wrong
              ? '<p class="pp-retry">Yanlış cevap. İpucuna veya formüllere bakıp tekrar dene.</p>'
              : ''}
        </div>
        ${!ok
          ? `<div style="margin:10px 0"><button type="button" class="btn btn-sm btn-ghost" id="mq-hint">💡 İpucu</button>${showHint ? `<p style="margin:8px 0 0;font-size:14px;color:#002395">${q.hint}</p>` : ''}</div>`
          : ''}
        <nav class="topic-back" style="margin-top:14px">
          <button type="button" class="btn btn-ghost" id="mq-prev" ${pos === 0 ? 'disabled' : ''}>← Önceki soru</button>
          <button type="button" class="btn btn-primary" id="mq-next">${pos >= list.length - 1 ? 'Soru kartlarına dön' : 'Sonraki soru →'}</button>
        </nav>
      </section>`;

    root.querySelector('#mq-list').onclick = renderMenu;
    root.querySelector('#mq-q-info').onclick = () => {
      showInfo = !showInfo;
      if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
      renderQuestion();
    };
    root.querySelectorAll('[data-mq-choice]').forEach((b) => {
      b.onclick = () => {
        choice = +b.dataset.mqChoice;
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
                  activityId: 'molquiz',
                  mode: 'cards',
                  correct: solved.size,
                  total: questions.length,
                  xp: allDone ? 80 : 30,
                  badge: allDone ? 'molMaster' : null
                });
              }
            }
          }
        }
        renderQuestion();
      };
    });

    const hb = root.querySelector('#mq-hint');
    if (hb) hb.onclick = () => { showHint = true; renderQuestion(); };

    root.querySelector('#mq-prev').onclick = () => {
      if (pos > 0) {
        qIndex = list[pos - 1];
        choice = -1;
        wrong = false;
        showHint = false;
        renderQuestion();
      }
    };
    root.querySelector('#mq-next').onclick = () => {
      if (pos >= list.length - 1) {
        renderMenu();
        return;
      }
      qIndex = list[pos + 1];
      choice = -1;
      wrong = false;
      showHint = false;
      renderQuestion();
    };
  }

  function mount(app) {
    root = app;
    filter = 'all';
    view = 'menu';
    renderMenu();
  }

  function unmount() {
    root = null;
  }

  return { mount, unmount };
})();
