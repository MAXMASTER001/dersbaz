/* js/exam-9-d1y2.js */
'use strict';
/* =========================================================
   9. Sınıf Kimya · 1. Dönem 2. Yazılı Hazırlık (20 Soru)
   Bağ Enerjisinden İtibaren 2. Tema (Çeşitlilik):
   MEB Kontrol Noktası · Tema Sonu · MEB Örnek Senaryoları
   ========================================================= */
const Exam9D1Y2 = (() => {
  const CATS = [
    ['all', 'Tümü (20)'],
    ['bag_enerji', '⚡ Bağ Enerjisi (3)'],
    ['metalik', '🔩 Metalik Bağ (3)'],
    ['iyonik', '🧂 İyonik Bağ (3)'],
    ['kovalent', '🔗 Kovalent Bağ (3)'],
    ['lewis', '🔵 Lewis Yapısı (3)'],
    ['polarlik', '🧲 Polar–Apolar (3)'],
    ['adlandirma', '🏷️ Adlandırma (2)']
  ];

  const QUESTIONS = [
    // --- 1. BAĞ ENERJİSİ (1–3) ---
    {
      cat: 'bag_enerji',
      topic: 'Bağ Enerjisi · Kırılma ve Oluşma',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['1) H–H(g) + 436 kJ → 2H(g)', ''], ['2) 2Cl(g) → Cl₂(g) + 243 kJ', '']],
      q: 'Yukarıdaki iki kimyasal olay incelendiğinde bağ enerjisi açısından hangi değerlendirme doğrudur?',
      options: [
        '1. olay bağ kırılması olup endotermiktir; 2. olay bağ oluşumu olup ekzotermiktir.',
        '1. olay bağ oluşumu olup ekzotermiktir; 2. olay bağ kırılması olup endotermiktir.',
        'Her iki olay da ısı açığa çıkaran fiziksel değişimlerdir.',
        'Cl–Cl bağını kırmak, H–H bağını kırmaktan daha zordur.'
      ],
      correct: 0,
      hint: 'Bağ kırılırken enerji alınır (sol tarafta), bağ oluşurken enerji açığa çıkar (sağ tarafta).',
      why: '1. olayda H–H bağı dışarıdan 436 kJ/mol enerji alarak kırılır (endotermik). 2. olayda iki Cl atomu birleşip Cl–Cl bağını oluştururken 243 kJ/mol enerji verir (ekzotermik).'
    },
    {
      cat: 'bag_enerji',
      topic: 'Bağ Enerjisi · Bağ Sayısı ve Uzunluğu',
      source: 'MEB Tema Sonu Tarzı',
      badges: [['C–C (154 pm)', 'Tekli'], ['C=C (134 pm)', 'İkili'], ['C≡C (120 pm)', 'Üçlü']],
      q: 'Karbon atomları arasındaki C–C, C=C ve C≡C bağlarının bağ enerjilerinin büyükten küçüğe sıralaması hangisidir?',
      options: [
        'C–C > C=C > C≡C',
        'C=C > C–C > C≡C',
        'C≡C > C=C > C–C',
        'C–C = C=C = C≡C'
      ],
      correct: 2,
      hint: 'Bağ sayısı arttıkça bağ kısalır ve iki atom arasındaki çekim kuvveti büyür.',
      why: 'Aynı iki atom arasında bağ sayısı arttıkça bağ kısalır ve sağlamlaşır: C≡C (839) > C=C (614) > C–C (347 kJ/mol).'
    },
    {
      cat: 'bag_enerji',
      topic: 'Bağ Enerjisi · Atom Yarıçapı Etkisi',
      source: 'MEB Örnek Senaryo Tarzı',
      badges: [['₁H · ₉F · ₁₇Cl · ₃₅Br · ₅₃I', '7A Halojenler']],
      q: 'H–F, H–Cl, H–Br ve H–I kovalent bağlarından hangisinin bağ enerjisi en büyüktür ve temel nedeni nedir?',
      options: [
        'H–I; çünkü iyodun atom numarası ve kütlesi en büyüktür.',
        'H–F; çünkü florun atom yarıçapı en küçük olduğundan bağ en kısa ve en sağlamdır.',
        'H–Cl; çünkü klor 3. periyotta yer alır.',
        'Hepsi tekli bağ olduğu için bağ enerjileri birbirine eşittir.'
      ],
      correct: 1,
      hint: '7A grubunda yukarı çıkıldıkça atom çapı küçülür, bağ kısalır ve bağ enerjisi artar.',
      why: 'Flor (₉F) yarıçapı en küçük ve elektronegatifliği en büyük halojendir; bu nedenle H–F bağı en kısa ve en yüksek enerjili bağdır (565 kJ/mol).'
    },

    // --- 2. METALİK BAĞ (4–6) ---
    {
      cat: 'metalik',
      topic: 'Metalik Bağ · Elektron Denizi Modeli',
      source: 'MEB 1. Dönem 2. Yazılı (KİM.9.2.1)',
      badges: [['₂₉Cu', 'Bakır tel'], ['Elektron denizi', 'Metalik bağ']],
      q: 'Bakır (₂₉Cu) metalinin elektriği iyi iletmesi ve dövülerek tel veya levha hâline getirilebilmesi aşağıdakilerden hangisiyle açıklanır?',
      options: [
        'Pozitif metal iyonları arasında serbest hareket eden değerlik elektronları (elektron denizi) ve bağın yönsüz olmasıyla',
        'Bakır atomları arasında elektron alışverişiyle oluşan iyonik kristal örgüyle',
        'Bakır atomlarının kovalent bağla ikili moleküller oluşturmasıyla',
        'Bakır atomları arasında yalnızca zayıf London kuvvetlerinin bulunmasıyla'
      ],
      correct: 0,
      hint: 'Metalik bağda hareketli elektron denizi iletkenliği, yönsüz çekim ise şekillendirilebilirliği sağlar.',
      why: 'Serbest hareket eden değerlik elektronları (elektron denizi) elektrik iletkenliğini sağlar; katmanlar kaydığında çekim sürmeye devam ettiği için metal kırılmadan şekil alır.'
    },
    {
      cat: 'metalik',
      topic: 'Metalik Bağ · Aynı Periyotta Kıyaslama',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['₁₁Na (1A)', '₁₂Mg (2A)'], ['₁₃Al (3A)', '3. Periyot']],
      q: 'Aynı periyotta bulunan ₁₁Na, ₁₂Mg ve ₁₃Al metallerinin metalik bağ kuvveti ve erime noktalarının büyükten küçüğe sıralaması hangisidir?',
      options: [
        'Na > Mg > Al',
        'Mg > Na > Al',
        'Na > Al > Mg',
        'Al > Mg > Na'
      ],
      correct: 3,
      hint: 'Aynı periyotta soldan sağa atom yarıçapı küçülür, elektron denizine verilen değerlik elektron sayısı (1 → 2 → 3) artar.',
      why: 'Al’de katyon yükü (+3) en büyük ve atom yarıçapı en küçüktür; bu yüzden metalik bağ kuvveti ve erime noktası Al > Mg > Na şeklinde sıralanır.'
    },
    {
      cat: 'metalik',
      topic: 'Metalik Bağ · Aynı Grupta Değişim',
      source: 'MEB Tema Sonu Tarzı',
      badges: [['₃Li · ₁₁Na · ₁₉K', '1A Grubu']],
      q: '1A grubundaki ₃Li, ₁₁Na ve ₁₉K metallerinde yukarıdan aşağıya doğru inildikçe metalik bağ kuvveti ve erime noktası nasıl değişir?',
      options: [
        'Atom yarıçapı arttığı için metalik bağ kuvveti artar (K > Na > Li).',
        'Atom yarıçapı arttığı için metalik bağ kuvveti ve erime noktası azalır (Li > Na > K).',
        'Değerlik elektron sayısı aynı olduğu için erime noktaları eşittir.',
        'Önce artar, sonra azalır.'
      ],
      correct: 1,
      hint: 'Aynı grupta aşağı indikçe katman sayısı artar, çekirdek ile elektron denizi arası mesafe büyür.',
      why: 'Aynı grupta değerlik elektron sayısı aynı (+1) kalırken atom çapı büyür; bu nedenle çekim zayıflar ve metalik bağ kuvveti Li > Na > K biçiminde azalır.'
    },

    // --- 3. İYONİK BAĞ (7–9) ---
    {
      cat: 'iyonik',
      topic: 'İyonik Bağ · Formül ve Lewis Yapısı',
      source: 'MEB 1. Dönem 2. Yazılı (KİM.9.2.2)',
      badges: [['₁₂Mg (2–8–2)', '2 e⁻ verir'], ['₉F (2–7)', '1 e⁻ alır']],
      q: '₁₂Mg ve ₉F atomları arasında elektron alışverişiyle oluşan iyonik bileşiğin formülü ve iyon yükleri hangisidir?',
      options: [
        'MgF · Mg⁺ ve F⁻',
        'Mg₂F · Mg⁺ ve F²⁻',
        'MgF₂ · Mg²⁺ ve iki F⁻ (her F oktetini tamamlar)',
        'MgF₂ · elektron ortaklaşmasıyla oluşur'
      ],
      correct: 2,
      hint: 'Mg kararlı olmak için 2 elektron verir (Mg²⁺); her F atomu yalnızca 1 elektron alabilir (F⁻).',
      why: '1 Mg atomunun verdiği 2 elektronu 2 adet F atomu alır; toplam yük (+2) + 2(−1) = 0 olacak şekilde MgF₂ iyonik bileşiği oluşur.'
    },
    {
      cat: 'iyonik',
      topic: 'İyonik Bağ · Elektrik İletkenliği',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['NaCl(k)', 'İletmez'], ['NaCl(s) / (suda)', 'İletir']],
      q: 'İyonik bağlı NaCl bileşiği katı hâlde elektriği iletmezken eritildiğinde veya suda çözündüğünde neden elektrik akımını iletir?',
      options: [
        'Katı hâlde iyonlar kristal örgüde sabitken, sıvı veya sulu çözeltide iyonların serbestçe hareket edebilmesi nedeniyle',
        'Suda çözündüğünde serbest metal elektronları oluşturduğu için',
        'Katı hâlde hiç iyon içermediği için',
        'Suda çözününce kovalent bağa dönüştüğü için'
      ],
      correct: 0,
      hint: 'Elektrik iletimi için hareket edebilen yüklü tanecikler gerekir.',
      why: 'İyonik katılarda iyonlar kristal örgü içinde sabit konumdadır. Eritildiğinde veya suda çözündüğünde Na⁺ ve Cl⁻ iyonları serbestçe hareket ederek akımı iletir.'
    },
    {
      cat: 'iyonik',
      topic: 'İyonik Bağ · Kristal Yapı ve Kırılganlık',
      source: 'MEB Tema Sonu Tarzı',
      badges: [['İyonik kristal', '+ − + −'], ['Darbe etkisi', 'Kırılgan']],
      q: 'İyonik kristallerin oda koşullarında katı, yüksek erime noktalı ve darbeye karşı kırılgan olmasının temel nedeni hangisidir?',
      options: [
        'Tek tek bağımsız moleküllerden oluşmaları',
        'Zayıf Van der Waals kuvvetleriyle bir arada tutulmaları',
        'Sadece aynı cins ametal atomlarından oluşmaları',
        'Güçlü elektrostatik çekimle kurulan kristal örgüde darbeyle kayan aynı yüklü iyonların birbirini itmesi'
      ],
      correct: 3,
      hint: 'İyonik katılar molekül değil, art arda dizilen + ve − iyonlardan oluşan kristal örgüdür.',
      why: 'Zıt yüklü iyonlar arasındaki güçlü çekim yüksek erime noktası verir; darbe ile tabakalar kayınca + ile + (ve − ile −) karşılaşıp birbirini iter ve kristal kırılır.'
    },

    // --- 4. KOVALENT BAĞ (10–12) ---
    {
      cat: 'kovalent',
      topic: 'Kovalent Bağ · Apolar ve Polar Bağ Ayrımı',
      source: 'MEB 1. Dönem 2. Yazılı (KİM.9.2.3)',
      badges: [['₁H · ₆C · ₇N · ₈O · ₁₇Cl', 'Ametaller']],
      q: 'Aşağıdaki moleküllerden hangisinde atomlar arasında oluşan kovalent bağ apolar kovalent bağdır?',
      options: ['HCl', 'O₂', 'H₂O', 'NH₃'],
      correct: 1,
      hint: 'Apolar kovalent bağ aynı tür iki ametal atomu arasında oluşur.',
      why: 'O₂ molekülündeki iki oksijen atomunun elektronegatiflikleri aynı olduğundan ortak elektronlar eşit çekilir; bağ apolar kovalenttir.'
    },
    {
      cat: 'kovalent',
      topic: 'Kovalent Bağ · Bağlayıcı Elektron Çifti',
      source: 'MEB Kontrol Noktası Tarzı',
      badges: [['₇N (2–5)', '5 değerlik e⁻'], ['N₂ molekülü', ':N≡N:']],
      q: 'Azot (₇N) atomlarının oluşturduğu N₂ molekülünde iki azot atomu arasında kaç çift elektron ortaklaşa kullanılır?',
      options: ['1 çift (2 elektron)', '2 çift (4 elektron)', '3 çift (6 elektron)', '4 çift (8 elektron)'],
      correct: 2,
      hint: '5 değerlik elektronu olan azot atomunun oktetini (8) tamamlamak için 3 elektrona daha ihtiyacı vardır.',
      why: 'Her azot atomu 3 elektronunu ortaklaşa kullanarak üçlü kovalent bağ (:N≡N:) oluşturur; yani 3 çift (6 adet) elektron ortaklaşa kullanılır.'
    },
    {
      cat: 'kovalent',
      topic: 'Kovalent Bağ · Polarlık ve Kısmi Yük',
      source: 'MEB Örnek Senaryo Tarzı',
      badges: [['₁H – ₁₇Cl', 'EN(Cl) > EN(H)']],
      q: 'H–Cl molekülünde klor (₁₇Cl) atomunun elektronegatifliği hidrojen (₁H) atomundan büyüktür. Buna göre hangisi doğrudur?',
      options: [
        'Ortak elektronlar Cl’ye daha yakındır; Cl kısmi negatif (δ⁻), H kısmi pozitif (δ⁺) yüklenir.',
        'Ortak elektronlar H’ye daha yakındır; H kısmi negatif (δ⁻) yüklenir.',
        'Bağ apolar kovalenttir ve molekülde kutuplaşma yoktur.',
        'H ile Cl arasında elektron alışverişiyle iyonik bağ oluşmuştur.'
      ],
      correct: 0,
      hint: 'Elektronegatifliği büyük olan atom bağ elektronlarını kendine daha çok çeker.',
      why: 'Farklı ametaller arasında polar kovalent bağ oluşur. Elektronegatifliği yüksek olan Cl bağ elektronlarını daha çok çekerek δ⁻, H ise δ⁺ olur.'
    },

    // --- 5. LEWİS NOKTA YAPISI (13–15) ---
    {
      cat: 'lewis',
      topic: 'Lewis Yapısı · H₂O Molekülü',
      source: 'MEB Kontrol Noktası Tarzı (KİM.9.2.4)',
      badges: [['₁H (1)', '₈O (2–6)'], ['H₂O', 'Lewis noktası']],
      q: 'H₂O molekülünün Lewis nokta yapısında merkez oksijen (₈O) atomu etrafında kaç ortaklanmış (bağlayıcı) ve kaç ortaklanmamış elektron çifti bulunur?',
      options: [
        '4 ortaklanmış çift, 0 ortaklanmamış çift',
        '2 ortaklanmış çift, 2 ortaklanmamış çift',
        '3 ortaklanmış çift, 1 ortaklanmamış çift',
        '1 ortaklanmış çift, 3 ortaklanmamış çift'
      ],
      correct: 1,
      hint: 'Oksijenin 6 değerlik elektronundan 2’si H’lerle bağ yapar; geriye kalan 4 elektron kaç çift eder?',
      why: 'Oksijen 2 hidrojenle 2 tekli bağ (2 ortaklanmış çift) kurar; bağ yapmayan 4 elektronu da 2 ortaklanmamış elektron çifti oluşturur.'
    },
    {
      cat: 'lewis',
      topic: 'Lewis Yapısı · NH₃ Molekülü',
      source: 'MEB 1. Dönem 2. Yazılı Örnek Senaryo',
      badges: [['₇N (2–5)', '₁H (1)'], ['NH₃', 'Amonyak']],
      q: 'NH₃ molekülünün Lewis nokta yapısında toplam kaç bağlayıcı elektron çifti ve kaç ortaklanmamış elektron çifti vardır?',
      options: [
        '3 bağlayıcı çift, 1 ortaklanmamış çift',
        '3 bağlayıcı çift, 0 ortaklanmamış çift',
        '2 bağlayıcı çift, 2 ortaklanmamış çift',
        '4 bağlayıcı çift, 1 ortaklanmamış çift'
      ],
      correct: 0,
      hint: 'Azotun 5 değerlik elektronundan 3’ü üç H atomuyla bağ yapar; geriye 2 elektron (1 çift) kalır.',
      why: 'NH₃’te N atomu üç H ile 3 tekli bağ (3 bağlayıcı çift) yapar ve N üzerinde 1 ortaklanmamış elektron çifti bulunur.'
    },
    {
      cat: 'lewis',
      topic: 'Lewis Yapısı · CO₂ Molekülü',
      source: 'MEB Tema Sonu Tarzı',
      badges: [['₆C (2–4)', '₈O (2–6)'], ['CO₂', 'O=C=O']],
      q: 'CO₂ molekülünün Lewis yapısında merkez karbon (₆C) atomu toplam kaç kovalent bağ yapar ve karbon üzerinde ortaklanmamış elektron çifti kalır mı?',
      options: [
        '2 kovalent bağ yapar; 2 ortaklanmamış elektron çifti kalır.',
        '3 kovalent bağ yapar; 1 ortaklanmamış elektron çifti kalır.',
        '4 kovalent bağ yapar; 2 ortaklanmamış elektron çifti kalır.',
        '4 kovalent bağ (iki ikili bağ) yapar; karbon üzerinde ortaklanmamış elektron çifti kalmaz.'
      ],
      correct: 3,
      hint: 'Karbonun 4 değerlik elektronunun tamamı iki oksijenle ikili bağlar kurmak için kullanılır.',
      why: 'CO₂’de yapı :Ö=C=Ö: şeklindedir. Karbon 4 değerlik elektronunun hepsini bağa kattığı için 4 kovalent bağ yapar ve üzerinde ortaklanmamış elektron çifti kalmaz.'
    },

    // --- 6. POLAR VE APOLAR MOLEKÜLLER (16–18) ---
    {
      cat: 'polarlik',
      topic: 'Polar–Apolar · CH₄ ve H₂O Karşılaştırması',
      source: 'MEB Kontrol Noktası Tarzı (KİM.9.2.5)',
      badges: [['₆C · ₁H · ₈O', 'CH₄ vs H₂O']],
      q: 'CH₄ molekülü apolar iken H₂O molekülünün polar olmasının temel nedeni aşağıdakilerden hangisidir?',
      options: [
        'CH₄’te bağlar iyonik, H₂O’da kovalenttir.',
        'H₂O’da yalnızca aynı cins atomlar bağ yapmıştır.',
        'CH₄’te merkez C üzerinde ortaklanmamış elektron çifti yoktur ve yük dağılımı simetriktir; H₂O’da merkez O’daki 2 ortaklanmamış çift simetriyi bozar.',
        'CH₄ molekülünde karbon oktetini tamamlamamıştır.'
      ],
      correct: 2,
      hint: 'Merkez atom üzerindeki ortaklanmamış elektron çiftlerinin molekül simetrisine etkisini düşün.',
      why: 'CH₄ simetrik bir dağılıma sahip olduğu için apolardır. H₂O’da oksijen üzerindeki 2 ortaklanmamış elektron çifti kırık doğru (simetrik olmayan) yapı oluşturur; bu yüzden H₂O polardır.'
    },
    {
      cat: 'polarlik',
      topic: 'Polar Bağ İçeren Apolar Molekül',
      source: 'MEB Tema Sonu Tarzı',
      badges: [['₁H · ₆C · ₇N · ₈O · ₁₇Cl', 'Polar bağ · Apolar molekül']],
      q: 'Aşağıdaki moleküllerden hangisinde atomlar arasındaki bağlar polar kovalent olduğu hâlde molekülün geneli apolardır?',
      options: ['HCl', 'CO₂', 'NH₃', 'H₂O'],
      correct: 1,
      hint: 'Merkez atomda ortaklanmamış elektron çifti olmayan ve iki ucundan eşit çekilen doğrusal molekülü bul.',
      why: 'CO₂ (O=C=O) molekülünde C=O bağları polardır; ancak doğrusal simetri nedeniyle iki oksijenin çekimi birbirini dengeler ve molekül apolar olur.'
    },
    {
      cat: 'polarlik',
      topic: 'Moleküllerin Polar–Apolar Sınıflandırılması',
      source: 'MEB 1. Dönem 2. Yazılı Örnek Senaryo',
      badges: [['HCl · NH₃ · CCl₄ · H₂', '₁H · ₆C · ₇N · ₁₇Cl']],
      q: 'HCl, NH₃, CCl₄ ve H₂ moleküllerinin polar ve apolar olarak doğru sınıflandırılması hangisidir?',
      options: [
        'Polar: HCl, NH₃ · Apolar: CCl₄, H₂',
        'Polar: HCl, CCl₄ · Apolar: NH₃, H₂',
        'Polar: NH₃, H₂ · Apolar: HCl, CCl₄',
        'Polar: HCl, NH₃, CCl₄ · Apolar: H₂'
      ],
      correct: 0,
      hint: 'CCl₄ (dört aynı Cl ile simetrik) ve H₂ (aynı iki atom) apolardır.',
      why: 'HCl (iki farklı atom) ve NH₃ (merkez N’de 1 ortaklanmamış çift) polardır. CCl₄ simetrik yapılı, H₂ aynı iki atomlu olduğu için apolardır.'
    },

    // --- 7. BİLEŞİKLERİN ADLANDIRILMASI (19–20) ---
    {
      cat: 'adlandirma',
      topic: 'İyonik Bileşiklerin Adlandırılması',
      source: 'MEB Kontrol Noktası Tarzı (KİM.9.2.6)',
      badges: [['Al₂O₃', 'Sabit değerlikli'], ['FeCl₂', 'Değişken değerlikli']],
      q: 'Al₂O₃ ve FeCl₂ iyonik bileşiklerinin sistematik adları sırasıyla aşağıdakilerden hangisidir? (₁₃Al, ₈O, ₂₆Fe, ₁₇Cl)',
      options: [
        'Dialüminyum trioksit — Demir diklorür',
        'Alüminyum oksit — Demir klorür',
        'Alüminyum oksit — Demir(II) klorür',
        'Alüminyum(III) oksit — Demir(I) klorür'
      ],
      correct: 2,
      hint: 'İyonik bileşiklerde Latince sayı ön eki kullanılmaz; değişken değerlikli geçiş metallerinde (Fe, Cu) yük Romen rakamıyla yazılır.',
      why: 'Al sabit +3 değerlikli olduğundan Al₂O₃ “Alüminyum oksit”tir. Fe değişken değerliklidir ve FeCl₂’de +2 yüklü olduğu için “Demir(II) klorür” olarak adlandırılır.'
    },
    {
      cat: 'adlandirma',
      topic: 'Kovalent Bileşiklerin Adlandırılması',
      source: 'MEB Tema Sonu Tarzı (KİM.9.2.6)',
      badges: [['P₂O₅', 'CO₂'], ['mono · di · tri · tetra · penta', '']],
      q: 'P₂O₅ ve CO₂ kovalent bileşiklerinin sistematik adları sırasıyla hangisidir?',
      options: [
        'Fosfor oksit — Karbon oksit',
        'Difosfor oksit — Monokarbon dioksit',
        'Fosfor pentaoksit — Karbon dioksit',
        'Difosfor pentaoksit — Karbon dioksit'
      ],
      correct: 3,
      hint: 'Kovalent bileşiklerde ilk ametal 1 tane ise “mono-” okunmaz; 2 veya daha fazla ise ön ek yazılır.',
      why: 'P₂O₅: Difosfor pentaoksit (2 P, 5 O). CO₂: İlk element C tek olduğu için mono yazılmaz → Karbon dioksit.'
    }
  ];

  let root = null;
  let filter = 'all';
  let view = 'menu';
  let qIdx = 0;
  let choice = -1;
  let wrong = false;
  let showHint = false;
  const solved = new Set();

  const filtered = () => QUESTIONS
    .map((q, i) => ({ q, i }))
    .filter((x) => filter === 'all' || x.q.cat === filter)
    .map((x) => x.i);

  function renderMenu() {
    view = 'menu';
    const list = filtered();
    const pct = Math.round((solved.size / QUESTIONS.length) * 100);

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen">
        <nav class="topic-back">
          <a class="btn btn-sm btn-ghost" href="#/menu">← 9. Sınıf menüsüne dön</a>
          <a class="btn btn-sm btn-ghost" href="#/mebkimya9">📘 9. Sınıf MEB Kitabı</a>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(21px,2.5vw,27px)!important">📝 9. Sınıf · 1. Dönem 2. Yazılı Hazırlık (20 Soru)</h1>
        <p class="sub" style="margin:4px 0 8px">Bağ enerjisinden itibaren <b>2. Tema (Çeşitlilik)</b> · MEB Kontrol Noktası, Tema Sonu ve Örnek Senaryo tarzı 20 çoktan seçmeli soru.</p>
        <div class="panel" style="padding:10px 14px;margin:0 0 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;background:#edf4fb;border-left:5px solid #002395">
          <span style="font-size:14px;color:#002395"><b>İlerleme:</b> ${solved.size} / ${QUESTIONS.length} soru tamamlandı · <b>Hazırlık Puanı: ${pct} / 100</b></span>
          <button type="button" class="btn btn-sm btn-primary" id="ex9-start">▶ ${solved.size ? 'Kaldığın yerden devam et' : '1. Sorudan Başla'}</button>
        </div>

        <nav class="topic-back" aria-label="Konu filtresi">
          ${CATS.map(([k, lbl]) => `<button type="button" class="btn btn-sm ${filter === k ? 'btn-primary' : 'btn-ghost'}" data-ex9-filter="${k}">${lbl}</button>`).join('')}
        </nav>

        <div class="pp-question-grid">
          ${list.map((idx) => {
            const q = QUESTIONS[idx];
            const done = solved.has(idx);
            return `<button type="button" class="pp-question-tile ${done ? 'pp-solved' : ''}" data-ex9-open="${idx}">
              <b>${idx + 1}</b>
              <span>${q.topic.split(' · ')[0]}</span>
              <small>${done ? '✓ Tamamlandı' : '4 şıklı soru'}</small>
            </button>`;
          }).join('')}
        </div>
      </section>`;

    root.querySelector('#ex9-start').onclick = () => {
      if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
      const firstUnsolved = list.find((i) => !solved.has(i));
      qIdx = firstUnsolved !== undefined ? firstUnsolved : (list[0] || 0);
      choice = -1;
      wrong = false;
      showHint = false;
      renderQuestion();
    };
    root.querySelectorAll('[data-ex9-filter]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        filter = b.dataset.ex9Filter;
        renderMenu();
      };
    });
    root.querySelectorAll('[data-ex9-open]').forEach((b) => {
      b.onclick = () => {
        if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.click();
        qIdx = +b.dataset.ex9Open;
        choice = -1;
        wrong = false;
        showHint = false;
        renderQuestion();
      };
    });
  }

  function renderQuestion() {
    view = 'question';
    const list = filtered();
    const pos = Math.max(0, list.indexOf(qIdx));
    const q = QUESTIONS[qIdx];
    const ok = choice === q.correct;

    root.innerHTML = `
      <section class="screen lesson-handout periodic-foy ab-screen" data-handout-key="exam9d1y2:${qIdx}">
        <nav class="topic-back">
          <button type="button" class="btn btn-sm btn-ghost" id="ex9-list">← 20 soruluk listeye dön</button>
          <span class="tag">${q.source}</span>
        </nav>
        <h1 class="screen-title" style="font-size:clamp(19px,2.2vw,23px)!important">Soru ${qIdx + 1} / ${QUESTIONS.length} · ${q.topic}</h1>
        <p style="margin:2px 0 8px;font-size:13px">Tamamlanan: <b>${solved.size} / ${QUESTIONS.length}</b> (${Math.round((solved.size / QUESTIONS.length) * 100)} / 100 puan)</p>
        <div class="pp-atom-labels">${q.badges.map(([a, b]) => `<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>`).join('')}</div>
        <h2 style="font-size:clamp(15px,1.85vw,18px);line-height:1.45;margin:10px 0 12px">${q.q}</h2>
        <div class="pp-choice-grid">
          ${q.options.map((opt, i) => (ok && i !== q.correct)
            ? ''
            : `<button type="button" class="pp-choice ${ok ? 'pp-correct' : ''}" data-ex9-choice="${i}" ${ok ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${opt}</span></button>`
          ).join('')}
        </div>
        <div role="status" aria-live="polite">
          ${ok ? `<div class="pp-celebration"><h2>🎉 Tebrikler!</h2><p>${q.why}</p></div>` : wrong ? '<p class="pp-retry">Yanlış cevap. İpucuna bakıp tekrar deneyebilirsin.</p>' : ''}
        </div>
        ${!ok ? `<div style="margin:10px 0"><button type="button" class="btn btn-sm btn-ghost" id="ex9-hint">💡 İpucu</button>${showHint ? `<p style="margin:8px 0 0;font-size:14px;color:#002395">${q.hint}</p>` : ''}</div>` : ''}
        <nav class="topic-back" style="margin-top:14px">
          <button type="button" class="btn btn-ghost" id="ex9-prev" ${pos === 0 ? 'disabled' : ''}>← Önceki soru</button>
          <button type="button" class="btn btn-primary" id="ex9-next">${pos >= list.length - 1 ? 'Listeye dön' : 'Sonraki soru →'}</button>
        </nav>
      </section>`;

    root.querySelector('#ex9-list').onclick = renderMenu;
    root.querySelectorAll('[data-ex9-choice]').forEach((b) => {
      b.onclick = () => {
        choice = +b.dataset.ex9Choice;
        wrong = choice !== q.correct;
        if (wrong) {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.wrong();
        } else {
          if (typeof FX !== 'undefined' && FX.sfx) FX.sfx.correct();
          if (!solved.has(qIdx)) {
            solved.add(qIdx);
            if (typeof Game !== 'undefined' && Game.finishActivity) {
              const allDone = solved.size === QUESTIONS.length;
              if (allDone || solved.size % 5 === 0) {
                Game.finishActivity({
                  activityId: 'exam9d1y2',
                  mode: 'exam',
                  correct: solved.size,
                  total: QUESTIONS.length,
                  xp: allDone ? 100 : 30,
                  badge: allDone ? 'bondMaster' : null
                });
              }
            }
          }
        }
        renderQuestion();
      };
    });

    const hb = root.querySelector('#ex9-hint');
    if (hb) hb.onclick = () => { showHint = true; renderQuestion(); };
    root.querySelector('#ex9-prev').onclick = () => { if (pos > 0) { qIdx = list[pos - 1]; choice = -1; wrong = false; showHint = false; renderQuestion(); } };
    root.querySelector('#ex9-next').onclick = () => { if (pos >= list.length - 1) { renderMenu(); return; } qIdx = list[pos + 1]; choice = -1; wrong = false; showHint = false; renderQuestion(); };
  }

  function mount(app) {
    root = app;
    filter = 'all';
    view = 'menu';
    renderMenu();
  }

  function unmount() { root = null; }

  return { mount, unmount };
})();
