/* js/gas-quiz.js */
'use strict';
/* =========================================================
   Gazların Özellikleri ve Gaz Yasaları — 16 Soru Kartı
   10. Sınıf Kimya · Türkiye Yüzyılı Maarif Modeli
   ========================================================= */
const GasQuiz = (() => {
  const questions = [
    // --- GAZLARIN ÖZELLİKLERİ (1–8) ---
    {
      cat: 'ozellik',
      topic: 'Gazların Özellikleri · Basınç',
      badges: [['P', 'Basınç'], ['F / A', 'Birim yüzeye kuvvet']],
      q: 'Kapalı bir kaptaki gaz basıncı hangi olay sonucunda oluşur?',
      options: [
        'Gaz taneciklerinin kabın duvarlarına çarparak birim yüzeye kuvvet uygulaması',
        'Gaz taneciklerinin zamanla büyüyüp şişmesi',
        'Gaz taneciklerinin kabın tabanında hareketsiz toplanması',
        'Gazların yalnızca yerçekimi etkisiyle aşağı çökmesi'
      ],
      correct: 0,
      hint: 'Taneciklerin sürekli hareketini ve kap çeperleriyle çarpışmasını düşün.',
      why: 'Gaz tanecikleri sürekli ve rastgele hareket ederek kabın iç yüzeylerine çarpar. Bu çarpışmaların birim yüzeye uyguladığı kuvvet gaz basıncını (P) oluşturur.'
    },
    {
      cat: 'ozellik',
      topic: 'Gazların Özellikleri · Hacim ve Şekil',
      badges: [['V', 'Hacim'], ['Boşluk', 'Çok fazla']],
      q: 'Gazların belirli bir şekli ve hacmi olmamasının temel nedeni nedir?',
      options: [
        'Taneciklerinin kütlesinin sıfır olması',
        'Tanecikler arası boşlukların çok fazla ve çekim kuvvetlerinin çok zayıf olması',
        'Yalnızca çok düşük sıcaklıklarda hareket etmeleri',
        'Atomlarının proton sayısının sürekli değişmesi'
      ],
      correct: 1,
      hint: 'Katı ve sıvılara kıyasla gaz tanecikleri arasındaki uzaklığı düşün.',
      why: 'Gaz tanecikleri arasındaki uzaklık çok fazladır ve etkileşimler çok zayıftır. Bu nedenle gazlar bulundukları kabın şeklini ve hacmini tamamen alırlar.'
    },
    {
      cat: 'ozellik',
      topic: 'Gazların Özellikleri · Sıcaklık (Kelvin)',
      badges: [['T(K)', 't(°C) + 273'], ['t = 27 °C', '→ ? K']],
      q: '27 °C sıcaklıktaki bir gazın mutlak (Kelvin) sıcaklığı yaklaşık kaç K’dir?',
      options: ['246 K', '273 K', '300 K', '327 K'],
      correct: 2,
      hint: 'T(K) = t(°C) + 273 dönüşümünü kullan.',
      why: 'Kelvin sıcaklığı T(K) = t(°C) + 273 (tam olarak +273,15) ile bulunur: 27 + 273 = 300 K.'
    },
    {
      cat: 'ozellik',
      topic: 'Gazların Özellikleri · Sıcaklık ve Hareket',
      badges: [['300 K → 600 K', 'Mutlak sıcaklık ×2']],
      q: 'Aynı gazın mutlak sıcaklığı 300 K’den 600 K’ye çıkarıldığında tanecikler için hangisi doğrudur?',
      options: [
        'Taneciklerin çapı 2 katına çıkar.',
        'Ortalama kinetik enerjisi 2 katına çıkar ve tanecikler daha hızlı hareket eder.',
        'Tanecik sayısı 2 katına çıkar.',
        'Taneciklerin hareketi yavaşlar.'
      ],
      correct: 1,
      hint: 'Mutlak sıcaklık ortalama öteleme kinetik enerjisiyle doğru orantılıdır; tanecik boyutu büyümez.',
      why: 'Kelvin sıcaklığı 2 katına çıkınca taneciklerin ortalama kinetik enerjisi 2 katına çıkar ve ortalama süratleri artar. Taneciklerin kendi boyutu ve sayısı değişmez.'
    },
    {
      cat: 'ozellik',
      topic: 'Gazların Özellikleri · Sıkıştırılabilirlik',
      badges: [['Sıkıştırma', 'V azalır']],
      q: 'Pistonlu bir kaptaki gaz piston itilerek sıkıştırıldığında aşağıdakilerden hangisi gerçekleşir?',
      options: [
        'Gaz taneciklerinin kendi boyutları küçülür.',
        'Tanecikler arasındaki boşluk azalır; taneciklerin boyutu değişmez.',
        'Gazın mol sayısı kendiliğinden azalır.',
        'Gaz tanecikleri arasındaki boşluk artar.'
      ],
      correct: 1,
      hint: 'Sıkıştırma sırasında küçülen şey tanecik mi, yoksa aralarındaki mesafe mi?',
      why: 'Gazların sıkıştırılabilmesi tanecikler arasındaki büyük boşluklardan kaynaklanır. Sıkıştırma sırasında boşluk azalır, taneciklerin kendisi küçülmez.'
    },
    {
      cat: 'ozellik',
      topic: 'Gazların Özellikleri · Genleşme',
      badges: [['Genleşme', 'P sabit · T artar']],
      q: 'Sabit basınçta ısıtılan serbest pistonlu kaptaki bir gaz genleşirken hangisi gözlenir?',
      options: [
        'Tanecikler arası ortalama uzaklık ve gazın hacmi artar.',
        'Taneciklerin sayısı artar.',
        'Piston içeri doğru itilir ve hacim küçülür.',
        'Gazın kütlesi artar.'
      ],
      correct: 0,
      hint: 'Isınan tanecikler hızlanır ve serbest pistonu dışarı iter.',
      why: 'Isıtılan gazda tanecikler hızlanır, piston dışarı kayar; hacim ve tanecikler arasındaki ortalama uzaklık artar. Kütle ve tanecik sayısı değişmez.'
    },
    {
      cat: 'ozellik',
      topic: 'Gazların Özellikleri · Difüzyon',
      badges: [['Yayılma', 'Karışma']],
      q: 'Aralarındaki bölme kaldırıldığında iki farklı gazın birbiri içinde kendiliğinden ve homojen biçimde karışmasına ne ad verilir?',
      options: ['Yoğuşma', 'Sıkıştırılma', 'Difüzyon (yayılma)', 'Süblimleşme'],
      correct: 2,
      hint: 'Odaya sıkılan parfümün kısa sürede her yere yayılması da aynı olaya örnektir.',
      why: 'Gaz taneciklerinin sürekli ve rastgele hareketi sayesinde birbirleri içinde kendiliğinden yayılıp karışmasına difüzyon denir.'
    },
    {
      cat: 'ozellik',
      topic: 'Gazların Özellikleri · Yoğunluk',
      badges: [['d = m / V', 'm = 2 g sabit'], ['V: 2 L → 4 L', '']],
      q: 'Sabit kütleli (2 g) bir gazın bulunduğu pistonlu kabın hacmi 2 L’den 4 L’ye çıkarılırsa gazın yoğunluğu nasıl değişir?',
      options: [
        '2 katına çıkar (2 g/L olur).',
        'Yarıya iner (0,5 g/L olur).',
        'Değişmez (1 g/L kalır).',
        'Dört katına çıkar (4 g/L olur).'
      ],
      correct: 1,
      hint: 'd = m / V bağıntısında m sabitken V iki katına çıkıyor.',
      why: 'Başlangıçta d₁ = 2 / 2 = 1 g/L’dir. Hacim 4 L olunca d₂ = 2 / 4 = 0,5 g/L olur; yani yoğunluk yarıya iner.'
    },

    // --- GAZ YASALARI (9–16) ---
    {
      cat: 'yasa',
      topic: 'Gaz Yasaları · Birimler',
      badges: [['1 atm', 'Standart basınç']],
      q: '1 atm basınç yaklaşık kaç mmHg değerine eşittir?',
      options: ['100 mmHg', '273 mmHg', '760 mmHg', '1000 mmHg'],
      correct: 2,
      hint: 'Torricelli deneyindeki cıva sütunu yüksekliğini hatırla.',
      why: '1 atm = 760 mmHg = 76 cmHg ≈ 101,325 kPa’dır.'
    },
    {
      cat: 'yasa',
      topic: 'Gaz Yasaları · Boyle Yasası',
      badges: [['Boyle', 'P₁V₁ = P₂V₂'], ['T, n sabit', 'Ters orantı']],
      q: 'Sıcaklık (T) ve mol sayısı (n) sabit tutularak bir gazın hacmi yarıya indirilirse basıncı nasıl değişir?',
      options: [
        'Yarıya iner.',
        'Değişmez.',
        '2 katına çıkar.',
        '4 katına çıkar.'
      ],
      correct: 2,
      hint: 'Boyle yasasına göre P ile V ters orantılıdır (P × V = sabit).',
      why: 'Hacim yarıya indiğinde aynı sayıda tanecik daha dar hacimde duvarlara iki kat sık çarpar; P₁V₁ = P₂V₂ gereği basınç 2 katına çıkar.'
    },
    {
      cat: 'yasa',
      topic: 'Gaz Yasaları · Boyle Hesaplama',
      badges: [['P₁ = 4 atm', 'V₁ = 6 L'], ['V₂ = 3 L', 'P₂ = ?']],
      q: 'Sabit sıcaklıkta 4 atm basınçta 6 L hacim kaplayan ideal bir gazın hacmi 3 L’ye düşürülürse yeni basıncı kaç atm olur?',
      options: ['2 atm', '6 atm', '8 atm', '12 atm'],
      correct: 2,
      hint: 'P₁ · V₁ = P₂ · V₂ eşitliğini kullan: 4 × 6 = P₂ × 3.',
      why: 'P₁V₁ = P₂V₂ → 4 × 6 = P₂ × 3 → 24 = 3P₂ → P₂ = 8 atm.'
    },
    {
      cat: 'yasa',
      topic: 'Gaz Yasaları · Charles Yasası',
      badges: [['Charles', 'V₁ / T₁ = V₂ / T₂'], ['P, n sabit', 'Doğru orantı']],
      q: 'Basınç (P) ve mol sayısı (n) sabitken bir gazın sıcaklığı 20 °C’den 40 °C’ye çıkarıldığında hacmi 2 katına çıkar mı?',
      options: [
        'Evet, çünkü 40 °C, 20 °C’nin iki katıdır.',
        'Hayır, çünkü hacim mutlak (Kelvin) sıcaklıkla doğru orantılıdır (293 K → 313 K iki kat değildir).',
        'Evet, çünkü gazlarda tüm sıcaklık birimleri aynı oranı verir.',
        'Hayır, sıcaklık artınca gaz hacmi her zaman azalır.'
      ],
      correct: 1,
      hint: 'Gaz yasalarında °C değil, mutlaka Kelvin (K) ölçeği kullanılır!',
      why: '20 °C = 293 K ve 40 °C = 313 K’dir. Kelvin sıcaklığı iki katına çıkmadığı için hacim de iki katına çıkmaz (hacmin 2 katı olması için 586 K gerekir).'
    },
    {
      cat: 'yasa',
      topic: 'Gaz Yasaları · Charles Hesaplama',
      badges: [['V₁ = 2 L', 'T₁ = 300 K'], ['T₂ = 450 K', 'V₂ = ?']],
      q: 'Sabit basınçlı serbest pistonlu kapta 300 K’de 2 L hacim kaplayan gaz 450 K’ye ısıtılırsa yeni hacmi kaç L olur?',
      options: ['1,5 L', '2,5 L', '3 L', '4 L'],
      correct: 2,
      hint: 'V₁ / T₁ = V₂ / T₂ bağıntısına değerleri yerleştir.',
      why: '2 / 300 = V₂ / 450 → V₂ = (2 × 450) / 300 = 3 L.'
    },
    {
      cat: 'yasa',
      topic: 'Gaz Yasaları · Gay-Lussac Yasası',
      badges: [['Gay-Lussac', 'P₁ / T₁ = P₂ / T₂'], ['V, n sabit', 'Kilitli kap']],
      q: 'Sabit hacimli kapalı bir kapta 300 K sıcaklıkta 1,5 atm basınç yapan ideal gaz 600 K’ye ısıtılırsa basıncı kaç atm olur?',
      options: ['0,75 atm', '1,5 atm', '3 atm', '4,5 atm'],
      correct: 2,
      hint: 'Hacim ve mol sabitken P ile T(K) doğru orantılıdır.',
      why: 'P₁ / T₁ = P₂ / T₂ → 1,5 / 300 = P₂ / 600 → Sıcaklık 2 katına çıktığından basınç da 2 katına çıkar: P₂ = 3 atm.'
    },
    {
      cat: 'yasa',
      topic: 'Gaz Yasaları · Avogadro Yasası',
      badges: [['Avogadro', 'V₁ / n₁ = V₂ / n₂'], ['P, T sabit', 'n: 0,2 → 0,5 mol']],
      q: 'Sabit sıcaklık ve basınçta 0,2 mol gaz 4,8 L hacim kaplıyor. Kaba aynı koşullarda 0,3 mol daha gaz eklenirse toplam hacim kaç L olur?',
      options: ['7,2 L', '9,6 L', '12 L', '14,4 L'],
      correct: 2,
      hint: 'Toplam mol sayısı n₂ = 0,2 + 0,3 = 0,5 mol olur. V₁ / n₁ = V₂ / n₂ kullan.',
      why: 'Toplam mol sayısı 0,5 mol olur. 4,8 / 0,2 = V₂ / 0,5 → 24 = V₂ / 0,5 → V₂ = 12 L.'
    },
    {
      cat: 'yasa',
      topic: 'Gaz Yasaları · Yasa Eşleştirme',
      badges: [['P, T sabit', 'V ∝ n'], ['4 Gaz Yasası', 'Karşılaştırma']],
      q: 'Hangi gaz yasasında basınç (P) ve sıcaklık (T) sabit tutularak hacim (V) ile mol sayısı (n) arasındaki doğru orantı incelenir?',
      options: [
        'Boyle Yasası',
        'Charles Yasası',
        'Gay-Lussac Yasası',
        'Avogadro Yasası'
      ],
      correct: 3,
      hint: 'Aynı sıcaklık ve basınçta eşit hacimli gazların eşit mol sayıda tanecik içerdiğini belirten yasayı düşün.',
      why: 'Basınç ve sıcaklık sabitken hacim ile mol sayısı arasındaki doğru orantı (V₁ / n₁ = V₂ / n₂) Avogadro Yasası ile açıklanır.'
    }
  ];

  let root = null;
  let filter = 'all'; // 'all' | 'ozellik' | 'yasa'
  let view = 'menu';  // 'menu' | 'question'
  let qIndex = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  let backFn = null;
  const solved = new Set();

  function filteredIndices() {
    return questions
      .map((q, i) => ({ q, i }))
      .filter((x) => filter === 'all' || x.q.cat === filter)
      .map((x) => x.i);
  }

  function renderMenu() {
    view = 'menu';
    const list = filteredIndices();
    const ozCount = questions.filter((q) => q.cat === 'ozellik').length;
    const yasaCount = questions.filter((q) => q.cat === 'yasa').length;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy">
        <nav class="topic-back">
          ${backFn
            ? '<button type="button" class="btn btn-sm btn-ghost" id="gq-back">← Gazlar menüsüne dön</button>'
            : '<a class="btn btn-sm btn-ghost" href="#/gaslessons">← Gazlar menüsüne dön</a>'}
          <a class="btn btn-sm btn-ghost" href="#/gaslaws">🎈 Deney Atölyesine git</a>
        </nav>
        <h1 class="screen-title">🎯 Gazlar ve Gaz Yasaları Soru Kartları</h1>
        <p class="sub">${questions.length} soru · Gazların özellikleri (${ozCount}) ve gaz yasaları (${yasaCount}) · Tamamlanan: <b>${solved.size} / ${questions.length}</b></p>
        <nav class="topic-back" aria-label="Kategori filtresi">
          <button type="button" class="btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-ghost'}" data-gq-filter="all">Tümü (${questions.length})</button>
          <button type="button" class="btn btn-sm ${filter === 'ozellik' ? 'btn-primary' : 'btn-ghost'}" data-gq-filter="ozellik">💨 Gazların Özellikleri (${ozCount})</button>
          <button type="button" class="btn btn-sm ${filter === 'yasa' ? 'btn-primary' : 'btn-ghost'}" data-gq-filter="yasa">📐 Gaz Yasaları (${yasaCount})</button>
        </nav>
        <div class="pp-question-grid">
          ${list.map((idx) => {
            const q = questions[idx];
            const done = solved.has(idx);
            return `<button type="button" class="pp-question-tile ${done ? 'pp-solved' : ''}" data-gq-open="${idx}">
              <b>${idx + 1}</b>
              <span>${q.topic.replace('Gazların Özellikleri · ', '').replace('Gaz Yasaları · ', '')}</span>
              <small>${done ? '✓ Tamamlandı' : (q.cat === 'ozellik' ? 'Özellik' : 'Yasa')}</small>
            </button>`;
          }).join('')}
        </div>
      </section>`;

    const backBtn = root.querySelector('#gq-back');
    if (backBtn && backFn) backBtn.onclick = backFn;
    root.querySelectorAll('[data-gq-filter]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        filter = b.dataset.gqFilter;
        renderMenu();
      };
    });
    root.querySelectorAll('[data-gq-open]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        qIndex = +b.dataset.gqOpen;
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
    const isCorrect = choice === q.correct;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy" data-handout-key="gasquiz:${qIndex}">
        <nav class="topic-back">
          <button type="button" class="btn btn-sm btn-ghost" id="gq-list">← Soru kartlarına dön</button>
          <span class="tag">${q.cat === 'ozellik' ? 'Gazların Özellikleri' : 'Gaz Yasaları'}</span>
        </nav>
        <h1 class="screen-title">${q.topic}</h1>
        <p style="margin:4px 0 8px;font-size:14px">Soru ${qIndex + 1} / ${questions.length} · Çözülen: <b>${solved.size} / ${questions.length}</b></p>
        <div class="pp-atom-labels">
          ${q.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}
        </div>
        <h2 style="font-size:clamp(16px,2vw,19px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
        <div class="pp-choice-grid">
          ${q.options.map((opt, i) => (isCorrect && i !== q.correct)
            ? ''
            : `<button type="button" class="pp-choice ${isCorrect ? 'pp-correct' : ''}" data-gq-choice="${i}" ${isCorrect ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`
          ).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${isCorrect
            ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>`
            : wrong
              ? '<p class="pp-retry">Yanlış cevap. İpucuna bakıp tekrar deneyebilirsin.</p>'
              : ''}
        </div>
        ${!isCorrect
          ? `<div style="margin:10px 0"><button type="button" class="btn btn-sm btn-ghost" id="gq-hint">💡 İpucu</button>${showHint ? `<p style="margin:8px 0 0;font-size:14.5px;color:#002395">${q.hint}</p>` : ''}</div>`
          : ''}
        <nav class="topic-back" style="margin-top:14px">
          <button type="button" class="btn btn-ghost" id="gq-prev" ${pos === 0 ? 'disabled' : ''}>← Önceki soru</button>
          <button type="button" class="btn btn-primary" id="gq-next">${pos >= list.length - 1 ? 'Soru kartlarına dön' : 'Sonraki soru →'}</button>
        </nav>
      </section>`;

    root.querySelector('#gq-list').onclick = renderMenu;
    root.querySelectorAll('[data-gq-choice]').forEach((b) => {
      b.onclick = () => {
        choice = +b.dataset.gqChoice;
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
                  activityId: 'gasquiz',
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

    const hintBtn = root.querySelector('#gq-hint');
    if (hintBtn) hintBtn.onclick = () => { showHint = true; renderQuestion(); };

    root.querySelector('#gq-prev').onclick = () => {
      if (pos > 0) {
        qIndex = list[pos - 1];
        choice = -1;
        wrong = false;
        showHint = false;
        renderQuestion();
      }
    };
    root.querySelector('#gq-next').onclick = () => {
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

  function mount(app, onBack = null) {
    root = app;
    backFn = typeof onBack === 'function' ? onBack : null;
    filter = 'all';
    view = 'menu';
    renderMenu();
  }

  function unmount() {
    root = null;
    backFn = null;
  }

  return { mount, unmount };
})();
