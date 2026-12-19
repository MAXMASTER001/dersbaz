/* js/group-families.js */
'use strict';
/* =========================================================
   1A, 2A, 3A, 7A ve 8A Grupları — Konu Bilgisi ve 15 Soru Kartı
   9. Sınıf Kimya · Türkiye Yüzyılı Maarif Modeli
   ========================================================= */
const GroupFamilies = (() => {
  const families = [
    {
      code: '1A',
      name: 'Alkali Metaller',
      icon: '🔥',
      color: '#dc2626',
      valence: '1 değerlik elektronu (ns¹)',
      charge: 'Bileşiklerinde +1 yük alır (Li⁺, Na⁺, K⁺)',
      members: [[1, 'H*'], [3, 'Li'], [11, 'Na'], [19, 'K'], [37, 'Rb'], [55, 'Cs']],
      exception: 'Hidrojen (₁H) 1A grubunda yer almasına rağmen ametaldir; alkali metal değildir.',
      props: [
        'Periyodik sistemin en aktif metalleridir; doğada serbest değil bileşikleri hâlinde bulunurlar.',
        'Bıçakla kesilebilecek kadar yumuşaktırlar, parlak yüzeylidirler, ısı ve elektriği iyi iletirler.',
        'Su ile şiddetli tepkime vererek baz (ör. NaOH) ve H₂ gazı oluştururlar.',
        'Grupta aşağı inildikçe atom yarıçapı ve metalik aktiflik artar; erime noktası azalır.',
      ],
    },
    {
      code: '2A',
      name: 'Toprak Alkali Metaller',
      icon: '🪨',
      color: '#ea580c',
      valence: '2 değerlik elektronu (ns²)',
      charge: 'Bileşiklerinde +2 yük alır (Mg²⁺, Ca²⁺)',
      members: [[4, 'Be'], [12, 'Mg'], [20, 'Ca'], [38, 'Sr'], [56, 'Ba']],
      exception: 'Tamamı metaldir. Berilyum (₄Be) oksidi amfoter özellik gösterir; diğerleri bazik oksit oluşturur.',
      props: [
        'Tamamı metaldir ve 1A metallerinden daha serttirler.',
        'Aynı periyottaki 1A metallerine göre erime ve kaynama noktaları daha yüksektir.',
        'Aktif metallerdir; oksijenle bazik oksitler (MgO, CaO) oluştururlar.',
        'Grupta aşağı inildikçe katman sayısı, atom yarıçapı ve metalik aktiflik artar.',
      ],
    },
    {
      code: '3A',
      name: 'Toprak Metaller',
      icon: '🛠️',
      color: '#16a34a',
      valence: '3 değerlik elektronu (ns² np¹)',
      charge: 'Alüminyum bileşiklerinde +3 yük alır (Al³⁺)',
      members: [[5, 'B'], [13, 'Al'], [31, 'Ga'], [49, 'In'], [81, 'Tl']],
      exception: 'İlk üye Bor (₅B) yarı metaldir; Alüminyum (₁₃Al) ve altındakiler metaldir.',
      props: [
        'Bor (B) yarı metaldir; genellikle kovalent bağ yapar ve ısıya dayanıklı borosilikat camlarda kullanılır.',
        'Alüminyum (Al) hafif, dayanıklı ve amfoter özellikli bir metaldir.',
        'Grup içinde yukarıdan aşağıya doğru metalik özellik belirgin biçimde artar.',
        'Valans orbitalleri ns² np¹ biçimindedir; toplam 3 değerlik elektronuna sahiptirler.',
      ],
    },
    {
      code: '7A',
      name: 'Halojenler (Tuz Yapıcılar)',
      icon: '🧪',
      color: '#7c3aed',
      valence: '7 değerlik elektronu (ns² np⁵)',
      charge: 'Flor yalnız −1; diğerleri iyonik bileşiklerde −1 (Cl⁻, Br⁻, I⁻)',
      members: [[9, 'F'], [17, 'Cl'], [35, 'Br'], [53, 'I']],
      exception: 'Flor (₉F) periyodik tablonun en elektronegatif elementidir ve bileşiklerinde yalnızca −1 değerlik alır.',
      props: [
        'Periyodik sistemin en aktif ametalleridir; metallerle kolayca iyonik tuzlar (NaCl, KBr) oluştururlar.',
        'Doğada iki atomlu moleküller hâlinde bulunurlar: F₂, Cl₂, Br₂, I₂.',
        'Oda koşullarında F₂ ve Cl₂ gaz, Br₂ sıvı, I₂ katı hâldedir.',
        'Yukarı çıkıldıkça elektronegatiflik ve ametalik aktiflik artar; aşağı indikçe erime/kaynama noktası artar.',
      ],
    },
    {
      code: '8A',
      name: 'Soy Gazlar (Asal Gazlar)',
      icon: '🎈',
      color: '#0284c7',
      valence: 'He hariç 8 (ns² np⁶); He’de 2 (1s²)',
      charge: 'Kararlıdır; normal koşullarda iyon/bağ oluşturma eğilimi yoktur',
      members: [[2, 'He'], [10, 'Ne'], [18, 'Ar'], [36, 'Kr'], [54, 'Xe'], [86, 'Rn']],
      exception: 'Helyum (₂He) 1s² dizilimine (2 değerlik elektronu · dublet) sahip olmasına rağmen 2A değil 8A grubundadır.',
      props: [
        'En dış enerji katmanları tam dolu olduğu için son derece kararlıdırlar.',
        'Oda koşullarında tek atomlu (He, Ne, Ar) ve renksiz gaz hâlindedirler.',
        'Kimyasal tepkimeye girme eğilimleri çok düşüktür.',
        'Erime ve kaynama noktaları çok düşüktür; grupta aşağı inildikçe atom yarıçapı ve kaynama noktası artar.',
      ],
    },
  ];

  const questions = [
    {
      group: '1A',
      elements: [[3, 'Li'], [11, 'Na'], [19, 'K']],
      q: '1A grubundaki alkali metallerin değerlik elektron sayısı ve bileşiklerinde aldıkları iyon yükü hangisidir?',
      options: ['1 değerlik elektronu · +1 yük', '2 değerlik elektronu · +2 yük', '1 değerlik elektronu · −1 yük', '7 değerlik elektronu · −1 yük'],
      correct: 0,
      hint: '1A grubunun elektron dizilimi ns¹ ile sonlanır; 1 elektron vererek soy gaz düzenine ulaşırlar.',
      why: 'Alkali metallerin son katmanında 1 elektron (ns¹) vardır. Bu elektronu kolayca vererek +1 yüklü katyon (Li⁺, Na⁺, K⁺) oluştururlar.',
    },
    {
      group: '1A',
      elements: [[1, 'H'], [3, 'Li'], [11, 'Na']],
      q: '1A grubunda yer almasına rağmen alkali metal değil, ametal olan element hangisidir?',
      options: ['Lityum (Li)', 'Hidrojen (H)', 'Sodyum (Na)', 'Potasyum (K)'],
      correct: 1,
      hint: '1. periyot 1A grubundaki en hafif elementi düşün.',
      why: 'Hidrojen (₁H) 1s¹ dizilimi nedeniyle 1A grubunda yer alır ama metal değil, ametaldir.',
    },
    {
      group: '1A',
      elements: [[11, 'Na'], [19, 'K']],
      q: 'Alkali metallerin (1A) genel özellikleri için aşağıdakilerden hangisi doğrudur?',
      options: ['Oda koşullarında iki atomlu gaz hâlindedirler.', 'Tepkimeye girme eğilimleri yoktur.', 'Yumuşaktırlar ve suyla tepkime vererek H₂ gazı çıkarırlar.', 'Bileşiklerinde yalnızca −1 değerlik alırlar.'],
      correct: 2,
      hint: 'Sodyum veya potasyum suya atıldığında ne gözlenir?',
      why: '1A metalleri bıçakla kesilebilecek kadar yumuşak, çok aktif metallerdir; suyla şiddetli tepkime vererek baz ve H₂ gazı oluştururlar.',
    },
    {
      group: '2A',
      elements: [[4, 'Be'], [12, 'Mg'], [20, 'Ca']],
      q: '2A grubu (toprak alkali metaller) için aşağıdakilerden hangisi doğrudur?',
      options: ['Tamamı ametaldir.', 'Tamamı metaldir ve bileşiklerinde +2 yük alırlar.', 'Son katmanlarında 3 elektron vardır.', 'Oda koşullarında tek atomlu gazdırlar.'],
      correct: 1,
      hint: '2A grubunun valans dizilimi ns² şeklindedir.',
      why: '2A grubunun tüm üyeleri (Be, Mg, Ca, Sr, Ba, Ra) metaldir; 2 değerlik elektronunu vererek bileşiklerinde +2 yük (Mg²⁺, Ca²⁺) alırlar.',
    },
    {
      group: '2A',
      elements: [[11, 'Na'], [12, 'Mg'], [19, 'K'], [20, 'Ca']],
      q: 'Aynı periyottaki 1A ve 2A grubu metalleri karşılaştırıldığında hangisi doğrudur?',
      options: ['2A metalleri, 1A metallerinden daha serttir ve erime noktaları genellikle daha yüksektir.', '2A metalleri 1A metallerinden daha yumuşaktır.', '1A metalleri bileşiklerinde +2 yük alır.', '2A metallerinin değerlik elektronu 1’dir.'],
      correct: 0,
      hint: 'Magnezyum (Mg) ile sodyumun (Na) sertliğini ve metalik bağ gücünü karşılaştır.',
      why: '2A metallerinde değerlik elektron sayısı (2) daha fazla ve atom yarıçapı daha küçük olduğundan 1A metallerine göre daha serttirler ve erime noktaları daha yüksektir.',
    },
    {
      group: '2A',
      elements: [[4, 'Be'], [12, 'Mg'], [20, 'Ca']],
      q: '2A grubunda yukarıdan aşağıya (Be → Mg → Ca) inildikçe hangisi artar?',
      options: ['İyonlaşma enerjisi', 'Elektronegatiflik', 'Atom yarıçapı ve metalik aktiflik', 'Değerlik elektron sayısı'],
      correct: 2,
      hint: 'Aşağı inildikçe yeni enerji katmanları eklenir; dış elektronları vermek kolaylaşır.',
      why: 'Grupta aşağı inildikçe katman sayısı arttığından atom yarıçapı büyür, elektron vermek kolaylaşır ve metalik aktiflik artar. Değerlik elektron sayısı 2 olarak sabit kalır.',
    },
    {
      group: '3A',
      elements: [[5, 'B'], [13, 'Al']],
      q: '3A grubunda yer alan ₅B (Bor) ve ₁₃Al (Alüminyum) elementlerinin element sınıfları hangisidir?',
      options: ['İkisi de metaldir.', 'İkisi de ametaldir.', 'B metal, Al yarı metaldir.', 'B yarı metal, Al metaldir.'],
      correct: 3,
      hint: 'Aynı gruptaki tüm elementler her zaman aynı sınıfta olmayabilir.',
      why: '3A grubunun ilk üyesi Bor (₅B) yarı metaldir; Alüminyum (₁₃Al) ve altındaki üyeler metaldir.',
    },
    {
      group: '3A',
      elements: [[13, 'Al']],
      q: '3A grubundaki ₁₃Al atomunun valans elektron dizilimi ve iyonik bileşiklerde aldığı yük hangisidir?',
      options: ['3s² 3p¹ · +3 yük (Al³⁺)', '3s² · +2 yük (Al²⁺)', '3s² 3p³ · −3 yük (Al³⁻)', '3s¹ · +1 yük (Al⁺)'],
      correct: 0,
      hint: '13 elektronu yerleştir: 1s² 2s² 2p⁶ 3s² 3p¹.',
      why: 'Alüminyumun son katmanı 3s² 3p¹ (3 değerlik elektronu) şeklindedir. 3 elektron vererek Al³⁺ iyonunu oluşturur.',
    },
    {
      group: '3A',
      elements: [[5, 'B'], [13, 'Al'], [31, 'Ga']],
      q: '3A grubunun özel adı ve temel hâl valans orbital dizilimi hangisidir?',
      options: ['Halojenler · ns² np⁵', 'Toprak metalleri · ns² np¹', 'Toprak alkali metaller · ns²', 'Soy gazlar · ns² np⁶'],
      correct: 1,
      hint: '3 değerlik elektronu için s orbitali 2, p orbitali 1 elektron taşır.',
      why: '3A grubu “Toprak metalleri” olarak adlandırılır ve temel hâl valans dizilimleri ns² np¹ (2 + 1 = 3) şeklindedir.',
    },
    {
      group: '7A',
      elements: [[9, 'F'], [17, 'Cl'], [35, 'Br'], [53, 'I']],
      q: '7A grubu (halojenler) elementlerinin oda koşullarındaki fiziksel hâlleri hangisinde doğru verilmiştir?',
      options: ['Tamamı gazdır.', 'F₂ sıvı, Cl₂ gaz, Br₂ ve I₂ katıdır.', 'F₂ ve Cl₂ gaz, Br₂ sıvı, I₂ katıdır.', 'F₂ ve Cl₂ katı, Br₂ sıvı, I₂ gazdır.'],
      correct: 2,
      hint: 'Aşağı inildikçe moleküller arası çekim artar: gaz → sıvı → katı.',
      why: 'Halojenlerde aşağı inildikçe tanecik büyüklüğü ve çekim kuvvetleri artar: F₂ ve Cl₂ gaz, Br₂ sıvı, I₂ katıdır.',
    },
    {
      group: '7A',
      elements: [[9, 'F'], [17, 'Cl']],
      q: '7A grubundaki Flor (₉F) elementi için aşağıdakilerden hangisi doğrudur?',
      options: ['Bileşiklerinde +1’den +7’ye kadar yük alır.', 'En elektronegatif elementtir ve bileşiklerinde yalnızca −1 değerlik alır.', 'Oda koşullarında katı hâldedir.', 'Bir metaldir.'],
      correct: 1,
      hint: 'Periyodik tablonun bağ elektronlarını en güçlü çeken elementini hatırla.',
      why: 'Flor (₉F) en elektronegatif elementtir; elektron alma eğilimi çok yüksek olduğundan tüm bileşiklerinde yalnızca −1 değerlik alır.',
    },
    {
      group: '7A',
      elements: [[9, 'F'], [17, 'Cl'], [35, 'Br']],
      q: 'Halojenlerin (7A) özellikleri için aşağıdakilerden hangisi YANLIŞTIR?',
      options: ['Metallerle tepkimeye girerek tuz oluştururlar.', 'Son katmanlarında 7 değerlik elektronu bulunur.', 'Doğada iki atomlu moleküller (F₂, Cl₂, Br₂) hâlinde bulunurlar.', 'Oda koşullarında tek atomlu gazlar hâlinde bulunurlar.'],
      correct: 3,
      hint: 'Tek atomlu gaz hâlinde bulunan grup hangisidir?',
      why: 'Halojenler iki atomlu moleküller (X₂) hâlindedir. Oda koşullarında tek atomlu gaz hâlinde bulunanlar 8A (soy gazlar) grubudur.',
    },
    {
      group: '8A',
      elements: [[2, 'He'], [10, 'Ne'], [18, 'Ar']],
      q: '8A grubunda (soy gazlar) yer alan ₂He elementini diğer soy gazlardan ayıran özellik nedir?',
      options: ['Oda koşullarında sıvı olması', 'Değerlik elektron sayısının 8 değil 2 olması (1s²)', 'Aktif bir metal olması', 'İki atomlu molekül oluşturması'],
      correct: 1,
      hint: 'Helyumun yalnızca 1. enerji katmanı vardır ve en fazla 2 elektron alabilir.',
      why: 'Helyum (₂He) 1s² dizilimine sahiptir; 2 değerlik elektronu ile 1. katmanı tam dolu (dublet) kararlı bir soy gazdır.',
    },
    {
      group: '8A',
      elements: [[2, 'He'], [10, 'Ne'], [18, 'Ar']],
      q: 'Soy gazların (8A) kimyasal tepkimeye girme eğilimlerinin çok düşük olmasının temel nedeni nedir?',
      options: ['Atom numaralarının çok küçük olması', 'En dış enerji katmanlarının elektronlarla tam dolu ve kararlı olması', 'Katı hâlde bulunmaları', 'Değerlik elektronlarının 1 olması'],
      correct: 1,
      hint: 'Dublet (2) ve oktet (8) kararlılığını düşün.',
      why: 'Soy gazların değerlik katmanları (He’de 2, diğerlerinde 8 elektron) tam dolu olduğu için elektron alma, verme veya ortaklaşma eğilimleri çok düşüktür.',
    },
    {
      group: 'Karma',
      elements: [[11, 'Na'], [17, 'Cl'], [18, 'Ar']],
      q: '3. periyotta bulunan ₁₁Na (1A), ₁₇Cl (7A) ve ₁₈Ar (8A) elementleri için hangisi doğrudur?',
      options: ['Na aktif metal (+1), Cl aktif ametal (−1), Ar ise kararlı tek atomlu soy gazdır.', 'Üçü de oda koşullarında tek atomlu gazdır.', 'Cl, Na’dan daha büyük atom yarıçapına sahiptir.', 'Ar bileşiklerinde +8 yük alır.'],
      correct: 0,
      hint: 'Her birinin grup ailesini (1A, 7A, 8A) belirleyip özelliklerini eşleştir.',
      why: '₁₁Na (1A) aktif alkali metal (+1), ₁₇Cl (7A) aktif halojen ametal (−1), ₁₈Ar (8A) ise kararlı tek atomlu soy gazdır.',
    },
  ];

  let root = null;
  let mode = 'cards'; // 'cards' | 'quiz' | 'info'
  let activeFamily = 0;
  let qIndex = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  let showInfo = false;
  const solved = new Set();

  function compactCheatSheet() {
    if (!showInfo) return '';
    return `<div class="gf-info-drawer">
      <div class="gf-info-grid">
        ${families.map((f) => `<div class="gf-info-card" style="border-top:3px solid ${f.color}">
          <h3>${f.icon} ${f.code} · ${f.name}</h3>
          <p><b>Valans:</b> ${f.valence}</p>
          <p><b>Yük:</b> ${f.charge}</p>
          <p><b>Dikkat:</b> ${f.exception}</p>
        </div>`).join('')}
      </div>
    </div>`;
  }

  function renderInfo() {
    const f = families[activeFamily];
    root.innerHTML = `<section class="screen lesson-handout periodic-foy gf-lesson">
      <div class="gf-toolbar">
        <a class="btn btn-sm btn-ghost" href="#/menu">← Kimya menüsüne dön</a>
        <button type="button" class="btn btn-sm btn-primary" id="gfam-go-cards">🎯 Soru Kartları (${solved.size}/${questions.length})</button>
      </div>
      <h1 class="screen-title">🗂️ 1A, 2A, 3A, 7A ve 8A Grupları</h1>
      <p class="sub">9. sınıf · Maarif Modeli · Grup aileleri ve temel özellikleri</p>

      <nav class="topic-back" role="tablist" aria-label="Grup seç">
        ${families.map((item, i) => `<button type="button" class="btn ${i === activeFamily ? 'btn-primary' : 'btn-ghost'}" data-fam-tab="${i}" aria-selected="${i === activeFamily}">${item.icon} ${item.code} · ${item.name}</button>`).join('')}
      </nav>

      <article class="panel" style="border-top:4px solid ${f.color}">
        <h2 style="margin-top:0;color:${f.color}">${f.icon} ${f.code} Grubu — ${f.name}</h2>
        <div class="pp-atom-labels">
          ${f.members.map(([z, s]) => `<span><b>${s}</b><small>Z = ${z}</small></span>`).join('')}
        </div>
        <div class="gf-info-grid" style="margin:12px 0">
          <div class="gf-info-card"><h3>Değerlik Elektronu</h3><p><b>${f.valence}</b></p></div>
          <div class="gf-info-card"><h3>İyon Yükü / Değerlik</h3><p><b>${f.charge}</b></p></div>
        </div>
        <h3>Temel Özellikler</h3>
        <ul style="line-height:1.75">${f.props.map((p) => `<li>${p}</li>`).join('')}</ul>
        <div class="pf-notes" style="margin-top:14px"><p><b>⚠️ Önemli Nokta / İstisna:</b> ${f.exception}</p></div>
      </article>

      <div style="display:flex;flex-wrap:wrap;gap:10px">
        <button type="button" class="btn btn-primary" id="gfam-start-quiz">🎯 15 Soru Kartını Çöz →</button>
      </div>
    </section>`;

    root.querySelector('#gfam-go-cards').onclick = () => { mode = 'cards'; render(); };
    root.querySelector('#gfam-start-quiz').onclick = () => { mode = 'cards'; window.scrollTo(0, 0); render(); };
    root.querySelectorAll('[data-fam-tab]').forEach((b) => {
      b.onclick = () => { activeFamily = Number(b.dataset.famTab); render(); };
    });
  }

  function renderCards() {
    root.innerHTML = `<section class="screen lesson-handout periodic-foy gf-lesson">
      <div class="gf-toolbar">
        <a class="btn btn-sm btn-ghost" href="#/menu">← Kimya menüsüne dön</a>
        <button type="button" class="btn btn-sm btn-ghost" id="gfam-go-info">📘 Grup Bilgileri (1A, 2A, 3A, 7A, 8A)</button>
        <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-ghost'}" id="gfam-quick-info">${showInfo ? 'Özet kartı gizle' : '⚡ Hızlı Özet'}</button>
      </div>
      <h1 class="screen-title">🗂️ 1A, 2A, 3A, 7A ve 8A Grupları · Soru Kartları</h1>
      <p class="sub">${questions.length} soru kartı · Tamamlanan: <b>${solved.size} / ${questions.length}</b> · Bir kart seçip hemen başla.</p>
      ${compactCheatSheet()}
      <div class="pp-question-grid">
        ${questions.map((item, i) => `<button type="button" class="pp-question-tile ${solved.has(i) ? 'pp-solved' : ''}" data-gfam-q="${i}">
          <b>${i + 1}</b>
          <span>${item.group} Grubu</span>
          ${solved.has(i) ? '<small>✓ Tamamlandı</small>' : ''}
        </button>`).join('')}
      </div>
    </section>`;

    root.querySelector('#gfam-go-info').onclick = () => { mode = 'info'; showInfo = false; render(); };
    root.querySelector('#gfam-quick-info').onclick = () => { showInfo = !showInfo; render(); };
    root.querySelectorAll('[data-gfam-q]').forEach((b) => {
      b.onclick = () => {
        qIndex = Number(b.dataset.gfamQ);
        choice = -1;
        wrong = false;
        showHint = false;
        showInfo = false;
        mode = 'quiz';
        window.scrollTo(0, 0);
        render();
      };
    });
  }

  function renderQuiz() {
    const item = questions[qIndex];
    const correct = choice === item.correct;

    root.innerHTML = `<section class="screen lesson-handout periodic-foy gf-lesson">
      <nav class="topic-back">
        <a class="btn btn-sm btn-ghost" href="#/menu">← Kimya menüsü</a>
        <button type="button" class="btn btn-sm btn-ghost" id="gfam-back-cards">← Soru kartları (${solved.size}/${questions.length})</button>
        <button type="button" class="btn btn-sm ${showInfo ? 'btn-primary' : 'btn-ghost'}" id="gfam-info-toggle">${showInfo ? '📘 Bilgiyi gizle' : '📘 Grup Bilgisi (1A–8A)'}</button>
      </nav>
      <h1 class="screen-title">${item.group} Grubu · Soru ${qIndex + 1} / ${questions.length}</h1>
      ${compactCheatSheet()}
      <article class="panel gf-quiz-panel">
        <div class="gf-stem-box">
          <span class="gf-stem-tag">${item.group} Grubu Özellikleri</span>
          <div class="pp-atom-labels" style="justify-content:center;margin:10px 0">
            ${item.elements.map(([z, s]) => `<span><b>${s}</b><small>Z = ${z}</small></span>`).join('')}
          </div>
          <p class="gf-clue-text">${item.q}</p>
        </div>
        <div class="pp-choice-grid">
          ${item.options.map((opt, i) => correct && i !== item.correct ? '' : `<button type="button" class="pp-choice ${correct ? 'pp-correct' : ''}" data-gfam-choice="${i}" ${correct ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${correct ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${item.why}</p></div>` : wrong ? '<p class="pp-retry">Yanlış cevap. İpucuna veya grup bilgisine bakıp tekrar dene.</p>' : ''}
        </div>
        ${!correct ? `<div style="margin-top:10px"><button type="button" class="btn btn-sm btn-ghost" id="gfam-hint">💡 İpucu</button>${showHint ? `<p style="margin-top:8px">${item.hint}</p>` : ''}</div>` : ''}
        <nav class="topic-back" style="margin-top:16px">
          <button type="button" class="btn btn-ghost" id="gfam-prev" ${qIndex === 0 ? 'disabled' : ''}>← Önceki soru</button>
          <button type="button" class="btn btn-primary" id="gfam-next">${qIndex === questions.length - 1 ? 'Soru kartlarına dön' : 'Sonraki soru →'}</button>
        </nav>
      </article>
    </section>`;

    root.querySelector('#gfam-back-cards').onclick = () => { mode = 'cards'; showInfo = false; render(); };
    root.querySelector('#gfam-info-toggle').onclick = () => { showInfo = !showInfo; render(); };
    root.querySelectorAll('[data-gfam-choice]').forEach((b) => {
      b.onclick = () => {
        choice = Number(b.dataset.gfamChoice);
        wrong = choice !== item.correct;
        if (wrong) {
          if (typeof FX !== 'undefined') FX.sfx.wrong();
        } else {
          if (typeof FX !== 'undefined') FX.sfx.correct();
          if (!solved.has(qIndex)) {
            solved.add(qIndex);
            if (typeof Game !== 'undefined' && Game.finishActivity && (solved.size % 5 === 0 || solved.size === questions.length)) {
              Game.finishActivity({
                activityId: 'groupfamilies',
                mode: 'cards',
                correct: solved.size,
                total: questions.length,
                xp: solved.size === questions.length ? 80 : 35,
                badge: solved.size === questions.length ? 'familyMaster' : null,
              });
            }
          }
        }
        render();
      };
    });
    const hBtn = root.querySelector('#gfam-hint');
    if (hBtn) hBtn.onclick = () => { showHint = true; render(); };
    root.querySelector('#gfam-prev').onclick = () => {
      if (qIndex > 0) { qIndex--; choice = -1; wrong = false; showHint = false; render(); }
    };
    root.querySelector('#gfam-next').onclick = () => {
      if (qIndex === questions.length - 1) { mode = 'cards'; showInfo = false; render(); return; }
      qIndex++; choice = -1; wrong = false; showHint = false; render();
    };
  }

  function render() {
    if (!root) return;
    if (mode === 'info') renderInfo();
    else if (mode === 'quiz') renderQuiz();
    else renderCards();
  }

  return {
    mount(app) {
      root = app;
      mode = 'cards';
      showInfo = false;
      render();
    },
    unmount() {
      root = null;
    },
  };
})();
