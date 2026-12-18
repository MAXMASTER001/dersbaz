/* js/data.js */
'use strict';
/* =========================================================
   Varsayılan içerik — öğretmen panelinden düzenlenebilir.
   Metinde {H2O} yazımı formülü biçimlendirir: H₂O
   {Na^+} → Na⁺ , {SO4^2-} → SO₄²⁻ , {^14_6C} → ¹⁴₆C
   ========================================================= */
const TOPICS = [
  'Atom ve Periyodik Sistem',
  'Elektron Dizilimi ve Orbitaller',
  'Madde ve Sınıflandırma',
  'Maddenin Halleri',
  'Kimyasal Türler Arası Etkileşimler',
  'Kimyasal Tepkimeler',
  'Mol Kavramı',
  'Kimyasal Hesaplamalar',
  'Asitler, Bazlar ve Tuzlar',
  'Laboratuvar Güvenliği',
  'Kimya ve Sürdürülebilirlik',
];

const T = (value,label)=>({type:'text',value,label:label||''});
const EM = (value,label)=>({type:'emoji',value,label});
const AT = (p,n,e,extra={})=>Object.assign({type:'atom',p,n,e,label:''},extra);
const PA = (spec,layout='gas',label='')=>({type:'particles',spec,layout,label});
const GH = (code,label='')=>({type:'ghs',code,label});
const OR = (spec,label='')=>({type:'orbital',spec,label});

const DEFAULT_QUESTIONS = [
{
  id:'q01',subtopic:'İyonlar',topic:'Atom ve Periyodik Sistem',grade:9,difficulty:2,
  text:'Aşağıdaki atom modellerinden hangisi {Na^+} iyonunu temsil eder? (Sodyumun atom numarası 11\'dir.)',
  options:[AT(11,12,11),AT(11,12,10),AT(10,10,10),AT(12,12,10),AT(11,12,12)],
  answer:1,
  hint:'Katyon, elektron vermiş atomdur. Proton sayısı asla değişmez!',
  explanation:'{Na^+} iyonunda proton sayısı 11, elektron sayısı 11 − 1 = 10\'dur. Elektron dizilimi 2, 8 olur ve soy gaz Ne\'nin düzenine benzer.'
},
{
  id:'q02',subtopic:'Element ve bileşik',topic:'Madde ve Sınıflandırma',grade:9,difficulty:1,
  text:'Aşağıdaki tanecik modellerinden hangisi bir **bileşiği** temsil eder? (Farklı renkler farklı atom türlerini göstermektedir.)',
  options:[PA('XX*4'),PA('X*6'),PA('XY*5'),PA('XX*3,YY*3'),PA('XY*3,X*3')],
  answer:2,
  hint:'Bileşik: tek tür tanecik, ama o taneciğin içinde farklı atomlar var.',
  explanation:'Bileşikler, iki ya da daha fazla farklı atomun belirli oranlarda kimyasal bağlarla birleşmesiyle oluşur. C seçeneğinde tüm tanecikler aynı XY molekülleridir.'
},
{
  id:'q03',subtopic:'Katı, sıvı ve gaz',topic:'Maddenin Halleri',grade:9,difficulty:1,
  text:'Aynı maddenin farklı hâllerine ait tanecik modelleri verilmiştir. Hangisi **gaz** hâlini temsil eder?',
  options:[PA('HOH*9','liquid','Model I'),PA('HOH*9','gas','Model II'),PA('HOH*9','solid','Model III')],
  answer:1,
  hint:'Hangi modelde tanecikler kabın her yerine dağılmış?',
  explanation:'Gaz hâlinde tanecikler arası boşluk çok fazladır; tanecikler düzensiz ve hızlı hareket eder ve kabın tamamını doldurur.'
},
{
  id:'q04',subtopic:'Güvenlik işaretleri',topic:'Laboratuvar Güvenliği',grade:9,difficulty:1,
  text:'Etiketinde yukarıdaki güvenlik işareti bulunan bir madde ile çalışırken alınması gereken **en öncelikli** önlem hangisidir?',
  stem:GH('flame'),
  options:[T('Madde ısı, kıvılcım ve açık alevden uzak tutulmalıdır.'),T('Madde mutlaka suyla seyreltilerek kullanılmalıdır.'),T('Madde yalnızca buzdolabında saklanmalıdır.'),T('Madde kokusu koklanarak tanınmalıdır.'),T('Kullanılmayan madde lavaboya dökülmelidir.')],
  answer:0,
  hint:'Bu işaret alev sembolüdür.',
  explanation:'Alev sembolü maddenin **yanıcı** olduğunu gösterir. Yanıcı maddeler ısı, kıvılcım ve açık alevden uzak tutulmalıdır.'
},
{
  id:'q05',subtopic:'Güvenlik işaretleri',topic:'Laboratuvar Güvenliği',grade:9,difficulty:2,
  text:'Aşağıdaki güvenlik işaretlerinden hangisi **aşındırıcı (korozif)** maddeleri belirtir?',
  options:[GH('flame'),GH('skull'),GH('environment'),GH('corrosive'),GH('exclamation')],
  answer:3,
  hint:'Aşındırıcı maddeler deriye ve metal yüzeylere zarar verir.',
  explanation:'Aşındırıcı işaretinde iki kaptan dökülen damlaların bir yüzeyi ve eli aşındırdığı görülür. Derişik asit ve bazlar bu gruptadır.'
},
{
  id:'q06',subtopic:'Tepkimelerde tanecik oranı',topic:'Kimyasal Tepkimeler',grade:9,difficulty:2,
  text:'{N2 + 3H2 -> 2NH3} tepkimesine göre 6 tane {H2} molekülü yeterince {N2} ile tamamen tepkimeye girerse kaç tane {NH3} molekülü oluşur?',
  options:[T('2'),T('3'),T('4'),T('6'),T('9')],
  answer:2,
  hint:'3 tane H₂ ile 2 tane NH₃ oluşuyor. 6 tane H₂ bunun kaç katı?',
  explanation:'Katsayı oranı {H2} : {NH3} = 3 : 2\'dir. 6 tane {H2} kullanılırsa 6 × 2 / 3 = 4 tane {NH3} oluşur.'
},
{
  id:'q07',subtopic:'Asit-baz ve indikatörler',topic:'Asitler, Bazlar ve Tuzlar',grade:9,difficulty:1,
  text:'Aşağıdaki maddelerden hangisinin sulu çözeltisi kırmızı turnusol kâğıdını **maviye** çevirir?',
  options:[EM('🍋','Limon suyu'),EM('🍶','Sirke'),EM('🥤','Gazoz'),EM('💧','Saf su'),EM('🧼','Sabunlu su')],
  answer:4,
  hint:'Kırmızı turnusolü maviye çeviren maddeler bazik özellik gösterir.',
  explanation:'Sabunlu su baziktir (pH > 7). Bazlar kırmızı turnusol kâğıdını maviye çevirir. Limon suyu, sirke ve gazoz asidik; saf su nötrdür.'
},
{
  id:'q08',subtopic:'pH karşılaştırması',topic:'Asitler, Bazlar ve Tuzlar',grade:9,difficulty:1,
  text:'Aşağıdakilerden hangisinin pH değeri **en küçüktür**?',
  options:[EM('🥛','Süt'),EM('🍋','Limon suyu'),EM('🍅','Domates suyu'),EM('🧁','Kabartma tozu çözeltisi'),EM('🧴','Çamaşır suyu')],
  answer:1,
  hint:'pH küçüldükçe asitlik artar. En ekşi olan hangisi?',
  explanation:'Limon suyunun pH değeri yaklaşık 2–2,5\'tir. Domates suyu ~4, süt ~6,5, kabartma tozu çözeltisi ~8,5, çamaşır suyu ~12,5\'tir.'
},
{
  id:'q09',subtopic:'İyonik bağ',topic:'Kimyasal Türler Arası Etkileşimler',grade:9,difficulty:2,
  text:'Aşağıdaki bileşiklerden hangisinde **iyonik bağ** bulunur?',
  options:[T('{HCl}'),T('{H2O}'),T('{CO2}'),T('{NaCl}'),T('{CH4}')],
  answer:3,
  hint:'İyonik bağ çoğunlukla bir metal ile bir ametal arasında oluşur.',
  explanation:'Na (metal) bir elektron verip {Na^+}, Cl (ametal) bir elektron alıp {Cl^-} olur. Zıt yüklü iyonlar arasındaki çekim **iyonik bağdır**. Diğerlerinde kovalent bağ vardır.'
},
{
  id:'q10',subtopic:'Periyot ve grup',topic:'Atom ve Periyodik Sistem',grade:9,difficulty:2,
  text:'Hangi atom modeli periyodik sistemin **3. periyot, 2A grubundaki** elementine aittir?',
  options:[AT(11,12,11,{hideNucleus:true}),AT(4,5,4,{hideNucleus:true}),AT(20,20,20,{hideNucleus:true}),AT(13,14,13,{hideNucleus:true}),AT(12,12,12,{hideNucleus:true})],
  answer:4,
  hint:'Periyot = katman sayısı, A grubu = son katmandaki elektron sayısı.',
  explanation:'3. periyot → 3 enerji katmanı; 2A grubu → değerlik katmanında 2 elektron. Dizilimi 2, 8, 2 olan atom magnezyumdur (Mg).'
},
{
  id:'q11',subtopic:'İzotoplar',topic:'Atom ve Periyodik Sistem',grade:9,difficulty:2,
  text:'Aşağıdakilerden hangisi karbon-12 ({^12_6C}) atomunun bir **izotopudur**?',
  options:[AT(7,6,7,{showLabel:true}),AT(5,7,5,{showLabel:true}),AT(6,8,6,{showLabel:true}),AT(8,6,8,{showLabel:true}),AT(7,7,7,{showLabel:true})],
  answer:2,
  hint:'İzotoplarda proton sayısı aynıdır.',
  explanation:'İzotop atomların proton sayıları aynı, nötron sayıları farklıdır. {^14_6C} atomunda 6 proton ve 8 nötron bulunur; {^12_6C} ile izotoptur.'
},
{
  id:'q12',subtopic:'Yeşil kimya',topic:'Kimya ve Sürdürülebilirlik',grade:10,difficulty:1,
  text:'Bir kimya fabrikası **yeşil kimya** ilkelerine uygun üretim yapmak istiyor. Aşağıdaki uygulamalardan hangisi bu amaca **en uygun** olandır?',
  options:[T('Atıkları arıtmadan nehre boşaltmak'),T('Zehirli organik çözücüler yerine su bazlı çözücüler kullanmak'),T('Enerji tasarrufu için güvenlik sistemlerini kapatmak'),T('Tek kullanımlık ambalaj miktarını artırmak'),T('Tepkimeleri gereğinden yüksek sıcaklıkta yürütmek')],
  answer:1,
  hint:'Yeşil kimya; tehlikeli madde ve atığı en aza indirmeyi hedefler.',
  explanation:'Yeşil kimya; daha güvenli çözücüler kullanmayı, atığı önlemeyi ve enerji verimliliğini hedefler. Su bazlı çözücüler insan sağlığı ve çevre için daha güvenlidir.'
},
{
  id:'q13',subtopic:'Fiziksel ve kimyasal değişim',topic:'Kimyasal Tepkimeler',grade:9,difficulty:1,
  text:'Aşağıdaki olaylardan hangisi **kimyasal değişimdir**?',
  options:[EM('🧊','Buzun erimesi'),EM('💨','Suyun buharlaşması'),EM('✂️','Kâğıdın kesilmesi'),EM('🔥','Odunun yanması'),EM('🧂','Tuzun suda çözünmesi')],
  answer:3,
  hint:'Kimyasal değişimde maddenin kimliği değişir; yeni maddeler oluşur.',
  explanation:'Odun yandığında {CO2}, su buharı ve kül gibi yeni maddeler oluşur; bu bir **kimyasal değişimdir**. Diğerlerinde maddenin kimliği değişmez.'
},
{
  id:'q14',subtopic:'Kütlenin korunumu',topic:'Kimyasal Tepkimeler',grade:9,difficulty:2,
  text:'Kapalı bir kapta 12 g karbon ile 32 g oksijen gazı artansız tepkimeye girerek {CO2} gazı oluşturuyor. Oluşan {CO2} kaç gramdır?',
  options:[T('12 g'),T('20 g'),T('32 g'),T('44 g'),T('64 g')],
  answer:3,
  hint:'Lavoisier: Kapalı kapta kütle korunur!',
  explanation:'Kütlenin korunumu yasasına göre girenlerin toplam kütlesi ürünlerin toplam kütlesine eşittir: 12 g + 32 g = 44 g {CO2}.'
},
{
  id:'q15',subtopic:'Hâl değişimleri',topic:'Maddenin Halleri',grade:9,difficulty:2,
  text:'Saf buz, normal basınçta erirken aşağıdakilerden hangisi **değişmez**?',
  options:[T('Sıcaklık'),T('Tanecikler arası uzaklık'),T('Maddenin hâli'),T('Taneciklerin hareketliliği'),T('Hacim')],
  answer:0,
  hint:'Hâl değişimi sırasında verilen ısı nereye harcanır?',
  explanation:'Saf maddeler hâl değiştirirken sıcaklık sabit kalır. Verilen ısı, tanecikler arası etkileşimleri zayıflatmak için kullanılır.'
},
{
  id:'q16',subtopic:'Hidrojen bağı',topic:'Kimyasal Türler Arası Etkileşimler',grade:10,difficulty:2,
  text:'Aşağıdaki maddelerin hangisinde molekülleri arasında **hidrojen bağı** bulunur?',
  options:[T('{CH4}'),T('{H2O}'),T('{H2S}'),T('{CO2}'),T('{HCl}')],
  answer:1,
  hint:'Hidrojen bağı için H atomu F, O veya N atomuna bağlı olmalıdır.',
  explanation:'{H2O} molekülünde H atomları çok elektronegatif O atomuna bağlıdır; moleküller arasında hidrojen bağı oluşur. Bu yüzden suyun kaynama noktası yüksektir.'
},
{
  id:'q17',subtopic:'Karışımlar',topic:'Madde ve Sınıflandırma',grade:9,difficulty:2,
  text:'Yukarıdaki kapta bulunan madde ile ilgili aşağıdakilerden hangisi doğrudur?',
  stem:PA('XX*3,XY*3','gas'),
  options:[T('Saf bir elementtir.'),T('Saf bir bileşiktir.'),T('Element ve bileşikten oluşan bir karışımdır.'),T('İki farklı elementten oluşan bir karışımdır.'),T('Yalnızca atomlardan oluşan bir elementtir.')],
  answer:2,
  hint:'Kaç tane farklı tanecik türü görüyorsun?',
  explanation:'Kapta iki tür tanecik var: XX (element molekülü) ve XY (bileşik molekülü). Birden fazla tür tanecik içerdiği için **karışımdır**.'
},
{
  id:'q18',subtopic:'Karışımlar',topic:'Madde ve Sınıflandırma',grade:9,difficulty:2,
  text:'Hangisi **iki farklı elementten oluşan bir karışımın** modelidir?',
  options:[PA('XY*5'),PA('XX*6'),PA('XY*3,XX*2'),PA('XX*3,YY*3'),PA('XXY*4')],
  answer:3,
  hint:'Her tanecik türü tek cins atomdan oluşmalı ama iki tür tanecik olmalı.',
  explanation:'D seçeneğinde XX ve YY olmak üzere iki farklı element molekülü vardır. Bunlar kimyasal bağla birleşmemiş, yalnızca karışmıştır.'
},
{
  id:'q19',subtopic:'Periyot ve grup',topic:'Atom ve Periyodik Sistem',grade:9,difficulty:1,
  text:'Elektron dizilimi **2, 8, 7** olan nötr bir atom periyodik sistemin hangi grubunda yer alır?',
  stem:AT(17,18,17,{hideNucleus:true}),
  options:[T('1A (1. grup)'),T('2A (2. grup)'),T('5A (15. grup)'),T('7A (17. grup)'),T('8A (18. grup)')],
  answer:3,
  hint:'Son katmandaki elektron sayısına bak.',
  explanation:'Son katmanda 7 elektron bulunduğu için atom 7A (17.) grubundadır. Bu atom klordur (Cl) ve halojenler ailesindendir.'
},
{
  id:'q20',subtopic:'Deney kuralları',topic:'Laboratuvar Güvenliği',grade:9,difficulty:1,
  text:'Deney tüpünde bir sıvı ısıtılırken aşağıdaki uygulamalardan hangisi **doğrudur**?',
  options:[T('Tüpün ağzı kendimize doğru tutulur.'),T('Tüp ağzına kadar doldurulur.'),T('Tüpün ağzı kimsenin bulunmadığı bir yöne çevrilir ve tüp hafifçe sallanır.'),T('Isıtma sırasında tüpün içine eğilip bakılır.'),T('Sıcak tüp çıplak elle tutulur.')],
  answer:2,
  hint:'Sıvı aniden sıçrayabilir!',
  explanation:'Isıtılan sıvı ani kaynamayla sıçrayabilir. Tüpün ağzı kimseye doğru tutulmaz, tüp maşa ile tutulur ve hafifçe sallanarak ısıtılır.'
},
{
  id:'q21',subtopic:'Asit-baz tanıma',topic:'Asitler, Bazlar ve Tuzlar',grade:10,difficulty:1,
  text:'Aşağıdaki maddelerden hangisi bir **bazdır**?',
  options:[T('{HNO3}'),T('{KOH}'),T('{CH3COOH}'),T('{H2SO4}'),T('{HCl}')],
  answer:1,
  hint:'Suda çözündüğünde {OH^-} iyonu veren madde hangisi?',
  explanation:'{KOH} suda çözündüğünde {K^+} ve {OH^-} iyonlarını oluşturur; kuvvetli bir bazdır. Diğerleri asittir.'
},
{
  id:'q22',subtopic:'Denklem denkleştirme',topic:'Kimyasal Tepkimeler',grade:9,difficulty:2,
  text:'Aşağıdaki denklemlerden hangisi **denkleştirilmiştir**?',
  options:[T('{H2 + O2 -> H2O}'),T('{2Na + Cl2 -> 2NaCl}'),T('{CH4 + O2 -> CO2 + 2H2O}'),T('{Fe + O2 -> Fe2O3}'),T('{N2 + H2 -> 2NH3}')],
  answer:1,
  hint:'Her element için girenlerdeki ve ürünlerdeki atom sayısını say.',
  explanation:'{2Na + Cl2 -> 2NaCl} denkleminde her iki tarafta 2 Na ve 2 Cl atomu vardır. Diğerlerinde atom sayıları eşit değildir.'
},
{
  id:'q23',subtopic:'Sera etkisi',topic:'Kimya ve Sürdürülebilirlik',grade:9,difficulty:1,
  text:'Aşağıdaki gazlardan hangisi **sera etkisine** en fazla katkı yapan gazlardandır?',
  options:[T('{CO2}'),T('{N2}'),T('{O2}'),T('{Ar}'),T('{He}')],
  answer:0,
  hint:'Fosil yakıtların yanmasıyla atmosferdeki miktarı artan gaz.',
  explanation:'{CO2}, yeryüzünden yayılan ısıyı (kızılötesi ışınları) soğurarak sera etkisine katkı yapar. Fosil yakıt kullanımı atmosferdeki {CO2} miktarını artırır.'
},
{
  id:'q24',subtopic:'Hund kuralı',topic:'Elektron Dizilimi ve Orbitaller',grade:9,difficulty:2,
  text:'Azot ({_7N}) atomunun 2p orbitallerindeki elektronlardan hangisi **Hund kuralına** uygun yerleştirilmiştir?',
  options:[OR('2p=ud.u.0'),OR('2p=u.d.u'),OR('2p=u.u.u'),OR('2p=ud.0.u'),OR('2p=d.u.u')],
  answer:2,
  hint:'Eş enerjili orbitallere elektronlar önce birer birer ve aynı yönlü spinle yerleşir.',
  explanation:'Hund kuralına göre 2p\'deki 3 elektron üç orbitale **birer birer** ve **paralel spinle** yerleşir: ↑ ↑ ↑. Eşleşme ancak tüm orbitaller yarı dolduktan sonra başlar.'
},
{
  id:'q25',subtopic:'Pauli ilkesi',topic:'Elektron Dizilimi ve Orbitaller',grade:9,difficulty:1,
  text:'Aşağıdaki orbital gösterimlerinden hangisi **Pauli ilkesine** aykırıdır?',
  options:[OR('1s=ud'),OR('2p=u.u.0'),OR('3s=u'),OR('2s=uu'),OR('2p=ud.u.u')],
  answer:3,
  hint:'Aynı orbitaldeki iki elektronun spinlerine bak.',
  explanation:'Pauli ilkesine göre bir orbitalde en fazla iki elektron bulunur ve bu elektronların spinleri **zıt** olmalıdır (↑↓). D seçeneğinde iki elektron aynı yönlüdür (↑↑).'
},
{
  id:'q26',subtopic:'Temel hâl dizilimi',topic:'Elektron Dizilimi ve Orbitaller',grade:9,difficulty:2,
  text:'Karbon ({_6C}) atomunun **temel hâl** orbital diyagramı hangisidir?',
  options:[OR('1s=ud 2s=u 2p=u.u.u'),OR('1s=ud 2s=ud 2p=ud.0.0'),OR('1s=ud 2s=ud 2p=u.u.0'),OR('1s=u 2s=ud 2p=u.u.u'),OR('1s=ud 2s=ud 2p=u.d.0')],
  answer:2,
  hint:'Aufbau, Pauli ve Hund kurallarının üçüne birden uymalı.',
  explanation:'Temel hâlde önce 1s, sonra 2s dolar (Aufbau). Kalan 2 elektron 2p orbitallerine birer birer ve aynı spinle yerleşir (Hund): 1s² 2s² 2p². A ve D uyarılmış hâldir; B ve E Hund kuralına aykırıdır.'
},
{
  id:'q27',subtopic:'Aufbau ilkesi',topic:'Elektron Dizilimi ve Orbitaller',grade:9,difficulty:1,
  text:'Aufbau ilkesine göre **3d** orbitallerinden hemen önce hangi orbital dolar?',
  options:[T('3p'),T('4s'),T('4p'),T('3s'),T('4d')],
  answer:1,
  hint:'Köşegen kuralını hatırla: n + ℓ değeri küçük olan önce dolar.',
  explanation:'4s orbitalinin enerjisi (n + ℓ = 4) 3d orbitalinden (n + ℓ = 5) düşüktür. Bu yüzden dolma sırası … 3p → **4s** → 3d → 4p şeklindedir.'
},
{
  id:'q28',subtopic:'Yarı dolu orbitaller',topic:'Elektron Dizilimi ve Orbitaller',grade:9,difficulty:2,
  text:'Temel hâldeki klor ({_17Cl}) atomunda kaç tane **yarı dolu** orbital vardır?',
  stem:OR('Z=17'),
  options:[T('0'),T('1'),T('2'),T('3'),T('5')],
  answer:1,
  hint:'Son orbital 3p⁵. Beş elektron üç orbitale nasıl dağılır?',
  explanation:'Klorun dizilimi 1s² 2s² 2p⁶ 3s² 3p⁵\'tir. 3p\'deki 5 elektron ↑↓ ↑↓ ↑ şeklinde yerleşir; yalnızca **1** orbital yarı doludur.'
},
{
  id:'q29',subtopic:'d orbitalleri',topic:'Elektron Dizilimi ve Orbitaller',grade:10,difficulty:3,
  text:'Demir ({_26Fe}) atomunun 3d orbitallerindeki elektronların temel hâldeki yerleşimi hangisidir?',
  options:[OR('3d=ud.ud.u.u.0'),OR('3d=u.u.u.u.u'),OR('3d=ud.ud.ud.0.0'),OR('3d=ud.u.u.u.d'),OR('3d=ud.u.u.u.u')],
  answer:4,
  hint:'Fe: [Ar] 4s² 3d⁶. Altı elektronu beş orbitale Hund kuralıyla dağıt.',
  explanation:'3d⁶: beş orbitale önce birer tane aynı yönlü elektron yerleşir (↑↑↑↑↑), altıncı elektron ilk orbitalde eşleşir (↑↓). Böylece 4 yarı dolu orbital kalır.'
},
{
  "id": "q30",subtopic:'Molün anlamı',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Bir düzine, 12 tane nesneyi ifade eder. Kimyada **mol** de belirli sayıda taneciği belirtmek için kullanılır. Buna göre mol hangi büyüklüğün birimidir?",
  "options": [
    {
      "type": "text",
      "value": "Sıcaklık",
      "label": ""
    },
    {
      "type": "text",
      "value": "Hacim",
      "label": ""
    },
    {
      "type": "text",
      "value": "Madde miktarı",
      "label": ""
    },
    {
      "type": "text",
      "value": "Uzunluk",
      "label": ""
    },
    {
      "type": "text",
      "value": "Zaman",
      "label": ""
    }
  ],
  "answer": 2,
  "hint": "Mol, maddenin miktarını belirtir.",
  "explanation": "Mol, madde miktarının birimidir. Düzine gibi bir sayma grubu olarak düşünülebilir; ancak içerdiği tanecik sayısı çok daha büyüktür."
},
{
  "id": "q31",subtopic:'Avogadro sayısı',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Bir mol demir atomu yaklaşık kaç tane **demir atomu** içerir?",
  "options": [
    {
      "type": "text",
      "value": "12",
      "label": ""
    },
    {
      "type": "text",
      "value": "100",
      "label": ""
    },
    {
      "type": "text",
      "value": "1000",
      "label": ""
    },
    {
      "type": "text",
      "value": "6,02 × 10²³",
      "label": ""
    },
    {
      "type": "text",
      "value": "6,02",
      "label": ""
    }
  ],
  "answer": 3,
  "hint": "Bir mol, Avogadro sayısı kadar tanecik içerir.",
  "explanation": "Bir mol demir, yaklaşık 6,02 × 10²³ demir atomu içerir. Bu sayı hesaplamalarda kullanılan yaklaşık Avogadro sayısıdır."
},
{
  "id": "q32",subtopic:'Eşit mol ve tanecik sayısı',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Bir kapta **1 mol He atomu**, diğer kapta **1 mol Fe atomu** vardır. Bu örnekler için hangisi kesinlikle aynıdır?",
  "options": [
    {
      "type": "text",
      "value": "Atom sayıları",
      "label": ""
    },
    {
      "type": "text",
      "value": "Kütleleri",
      "label": ""
    },
    {
      "type": "text",
      "value": "Hacimleri",
      "label": ""
    },
    {
      "type": "text",
      "value": "Renkleri",
      "label": ""
    },
    {
      "type": "text",
      "value": "Yoğunlukları",
      "label": ""
    }
  ],
  "answer": 0,
  "hint": "Her iki örneğin de madde miktarı 1 moldür.",
  "explanation": "Birer mol He ve Fe, aynı sayıda atom içerir. Atom türleri farklı olsa da her bir örnekte yaklaşık 6,02 × 10²³ atom vardır."
},
{
  "id": "q33",subtopic:'Mol-tanecik ilişkisi',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Bir kapta 1 mol, diğer kapta 2 mol su molekülü vardır. **2 mol suyun molekül sayısı**, 1 mol suyun molekül sayısının kaç katıdır?",
  "options": [
    {
      "type": "text",
      "value": "Yarısı",
      "label": ""
    },
    {
      "type": "text",
      "value": "1",
      "label": ""
    },
    {
      "type": "text",
      "value": "3",
      "label": ""
    },
    {
      "type": "text",
      "value": "4",
      "label": ""
    },
    {
      "type": "text",
      "value": "2",
      "label": ""
    }
  ],
  "answer": 4,
  "hint": "Mol sayısı iki katına çıkarsa molekül sayısı da iki katına çıkar.",
  "explanation": "Aynı maddenin mol sayısı ile molekül sayısı doğru orantılıdır. 2 mol su, 1 mol suyun 2 katı kadar molekül içerir."
},
{
  "id": "q34",subtopic:'Moleküldeki atom miktarı',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Bir su molekülünde 2 hidrojen ve 1 oksijen atomu vardır. Buna göre **1 mol su molekülü kaç mol hidrojen atomu** içerir?",
  "options": [
    {
      "type": "text",
      "value": "1",
      "label": ""
    },
    {
      "type": "text",
      "value": "2",
      "label": ""
    },
    {
      "type": "text",
      "value": "3",
      "label": ""
    },
    {
      "type": "text",
      "value": "4",
      "label": ""
    },
    {
      "type": "text",
      "value": "6",
      "label": ""
    }
  ],
  "answer": 1,
  "hint": "Her su molekülündeki 2 hidrojen atomunu düşün.",
  "explanation": "Her H₂O molekülünde 2 H atomu vardır. Bu yüzden 1 mol H₂O molekülünde 2 mol H atomu bulunur."
},
{
  "id": "q35",subtopic:'Moleküldeki atom miktarı',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Bir oksijen molekülü ({O2}) 2 oksijen atomundan oluşur. **1 mol oksijen molekülünde toplam kaç mol atom** vardır?",
  "options": [
    {
      "type": "text",
      "value": "2",
      "label": ""
    },
    {
      "type": "text",
      "value": "1",
      "label": ""
    },
    {
      "type": "text",
      "value": "3",
      "label": ""
    },
    {
      "type": "text",
      "value": "4",
      "label": ""
    },
    {
      "type": "text",
      "value": "6",
      "label": ""
    }
  ],
  "answer": 0,
  "hint": "O₂ formülündeki 2 sayısı, bir moleküldeki atom sayısını gösterir.",
  "explanation": "Bir O₂ molekülü 2 oksijen atomu içerir. Dolayısıyla 1 mol O₂ molekülünde 2 mol oksijen atomu vardır."
},
{
  "id": "q36",subtopic:'Mol-kütle ilişkisi',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Karbonun mol kütlesi **12 g/mol**dür. Buna göre **1 mol karbon atomu kaç gramdır**?",
  "options": [
    {
      "type": "text",
      "value": "1",
      "label": ""
    },
    {
      "type": "text",
      "value": "6",
      "label": ""
    },
    {
      "type": "text",
      "value": "24",
      "label": ""
    },
    {
      "type": "text",
      "value": "12",
      "label": ""
    },
    {
      "type": "text",
      "value": "36",
      "label": ""
    }
  ],
  "answer": 3,
  "hint": "12 g/mol, bir mol karbonun 12 gram olduğu anlamına gelir.",
  "explanation": "Mol kütlesi, bir mol maddenin kütlesidir. Karbonun mol kütlesi 12 g/mol verildiğine göre 1 mol karbon 12 gramdır."
},
{
  "id": "q37",subtopic:'Mol-kütle ilişkisi',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Bir mol suyun kütlesi **18 gramdır**. Buna göre **2 mol su kaç gramdır**?",
  "options": [
    {
      "type": "text",
      "value": "9",
      "label": ""
    },
    {
      "type": "text",
      "value": "18",
      "label": ""
    },
    {
      "type": "text",
      "value": "36",
      "label": ""
    },
    {
      "type": "text",
      "value": "20",
      "label": ""
    },
    {
      "type": "text",
      "value": "54",
      "label": ""
    }
  ],
  "answer": 2,
  "hint": "İki mol için bir molün kütlesini iki ile çarp.",
  "explanation": "1 mol su 18 gram ise 2 mol su 2 × 18 = 36 gramdır."
},
{
  "id": "q38",subtopic:'Mol-kütle ilişkisi',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Bir mol magnezyum atomunun kütlesi **24 gramdır**. Buna göre **12 gram magnezyum kaç moldür**?",
  "options": [
    {
      "type": "text",
      "value": "2",
      "label": ""
    },
    {
      "type": "text",
      "value": "1",
      "label": ""
    },
    {
      "type": "text",
      "value": "4",
      "label": ""
    },
    {
      "type": "text",
      "value": "3",
      "label": ""
    },
    {
      "type": "text",
      "value": "0,5",
      "label": ""
    }
  ],
  "answer": 4,
  "hint": "12 gram, 24 gramın yarısıdır.",
  "explanation": "12 gram, bir molün kütlesi olan 24 gramın yarısıdır. Bu nedenle madde miktarı 0,5 moldür."
},
{
  "id": "q39",subtopic:'Mol ve kütle karşılaştırması',
  "topic": "Mol Kavramı",
  "grade": 10,
  "difficulty": 1,
  "text": "Bir mol karbon atomu **12 gram**, bir mol demir atomu **56 gramdır**. Bu bilgiye göre hangisi doğrudur?",
  "options": [
    {
      "type": "text",
      "value": "Atom sayıları farklıdır.",
      "label": ""
    },
    {
      "type": "text",
      "value": "Atom sayıları aynı, kütleleri farklıdır.",
      "label": ""
    },
    {
      "type": "text",
      "value": "Kütleleri aynıdır.",
      "label": ""
    },
    {
      "type": "text",
      "value": "Demir örneğinde daha fazla atom vardır.",
      "label": ""
    },
    {
      "type": "text",
      "value": "Karbon örneğinde daha fazla atom vardır.",
      "label": ""
    }
  ],
  "answer": 1,
  "hint": "Birer mol örnek aynı sayıda tanecik içerir; taneciklerin türleri farklı olabilir.",
  "explanation": "Her iki örnek de 1 mol olduğu için atom sayıları aynıdır. Farklı tür atomların kütleleri farklı olduğundan örneklerin kütleleri 12 gram ve 56 gramdır."
},
{
  "id": "q40",subtopic:'Eşit kütle',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Eşit kütle:** İki kapta 12 gram C ve 12 gram Mg vardır. Mol kütleleri C = 12 g/mol, Mg = 24 g/mol olduğuna göre hangi örnekte daha fazla atom vardır?",
  "options": [
    {
      "type": "text",
      "value": "12 g Mg",
      "label": ""
    },
    {
      "type": "text",
      "value": "İkisinde de eşit",
      "label": ""
    },
    {
      "type": "text",
      "value": "12 g C",
      "label": ""
    },
    {
      "type": "text",
      "value": "Kütleleri bilinmeden bulunamaz",
      "label": ""
    },
    {
      "type": "text",
      "value": "İkisinde de atom yoktur",
      "label": ""
    }
  ],
  "answer": 2,
  "hint": "Aynı kütlede, mol kütlesi küçük olan örneğin mol sayısı daha fazladır.",
  "explanation": "C: 12/12 = 1 mol; Mg: 12/24 = 0,5 mol. Karbonun mol sayısı daha büyük olduğu için atom sayısı daha fazladır."
},
{
  "id": "q41",subtopic:'Eşit kütle',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Eşit kütle:** Birer kapta 16 gram {CH4} ve 16 gram {O2} vardır. Mol kütleleri CH₄ = 16 g/mol, O₂ = 32 g/mol olduğuna göre CH₄ örneğinin molekül sayısı O₂ örneğinin kaç katıdır?",
  "options": [
    {
      "type": "text",
      "value": "0,5",
      "label": ""
    },
    {
      "type": "text",
      "value": "1",
      "label": ""
    },
    {
      "type": "text",
      "value": "3",
      "label": ""
    },
    {
      "type": "text",
      "value": "4",
      "label": ""
    },
    {
      "type": "text",
      "value": "2",
      "label": ""
    }
  ],
  "answer": 4,
  "hint": "Önce her örneğin mol sayısını bul: n = m / M.",
  "explanation": "CH₄: 16/16 = 1 mol; O₂: 16/32 = 0,5 mol. Molekül sayılarının oranı 1/0,5 = 2 olur."
},
{
  "id": "q42",subtopic:'Eşit kütle',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Eşit kütle:** 24 gram C ve 24 gram Mg örneklerinin madde miktarları sırasıyla kaç moldür? (Mol kütleleri: C = 12 g/mol, Mg = 24 g/mol.)",
  "options": [
    {
      "type": "text",
      "value": "1 mol ve 2 mol",
      "label": ""
    },
    {
      "type": "text",
      "value": "2 mol ve 1 mol",
      "label": ""
    },
    {
      "type": "text",
      "value": "1 mol ve 1 mol",
      "label": ""
    },
    {
      "type": "text",
      "value": "2 mol ve 2 mol",
      "label": ""
    },
    {
      "type": "text",
      "value": "0,5 mol ve 1 mol",
      "label": ""
    }
  ],
  "answer": 1,
  "hint": "Her örneğin kütlesini kendi mol kütlesine böl.",
  "explanation": "C için 24/12 = 2 mol; Mg için 24/24 = 1 mol bulunur. Eşit kütle, her zaman eşit mol anlamına gelmez."
},
{
  "id": "q43",subtopic:'Eşit mol',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Eşit mol:** Bir kapta 1 mol {H2}, diğer kapta 1 mol {O2} vardır. Bu iki örnekte aşağıdakilerden hangisi kesinlikle eşittir?",
  "options": [
    {
      "type": "text",
      "value": "Kütle",
      "label": ""
    },
    {
      "type": "text",
      "value": "Yoğunluk",
      "label": ""
    },
    {
      "type": "text",
      "value": "Kaynama sıcaklığı",
      "label": ""
    },
    {
      "type": "text",
      "value": "Molekül sayısı",
      "label": ""
    },
    {
      "type": "text",
      "value": "Mol kütlesi",
      "label": ""
    }
  ],
  "answer": 3,
  "hint": "Birer mol molekül, aynı sayıda molekül demektir.",
  "explanation": "Her iki örnek de 1 mol molekül içerdiğinden molekül sayıları eşittir. Farklı maddelerin mol kütleleri farklı olabilir."
},
{
  "id": "q44",subtopic:'Eşit mol',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Eşit mol:** 1 mol C atomu ve 1 mol Mg atomunun kütleleri sırasıyla kaç gramdır? (Mol kütleleri: C = 12 g/mol, Mg = 24 g/mol.)",
  "options": [
    {
      "type": "text",
      "value": "12 g ve 24 g",
      "label": ""
    },
    {
      "type": "text",
      "value": "24 g ve 12 g",
      "label": ""
    },
    {
      "type": "text",
      "value": "12 g ve 12 g",
      "label": ""
    },
    {
      "type": "text",
      "value": "24 g ve 24 g",
      "label": ""
    },
    {
      "type": "text",
      "value": "1 g ve 1 g",
      "label": ""
    }
  ],
  "answer": 0,
  "hint": "Bir molün kütlesi, verilen mol kütlesinden okunur.",
  "explanation": "1 mol C, 12 gram; 1 mol Mg, 24 gramdır. Mol sayıları eşit olsa da kütleleri farklıdır."
},
{
  "id": "q45",subtopic:'Eşit mol',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Eşit mol:** {H2 + Cl2 -> 2HCl} tepkimesinde 1 mol H₂ ile 1 mol Cl₂, tepkime tamamlanıncaya kadar tepkimeye sokuluyor. Kaç mol HCl oluşur?",
  "options": [
    {
      "type": "text",
      "value": "0,5",
      "label": ""
    },
    {
      "type": "text",
      "value": "1",
      "label": ""
    },
    {
      "type": "text",
      "value": "2",
      "label": ""
    },
    {
      "type": "text",
      "value": "3",
      "label": ""
    },
    {
      "type": "text",
      "value": "4",
      "label": ""
    }
  ],
  "answer": 2,
  "hint": "Denklemde 1 mol H₂ ile 1 mol Cl₂, 2 mol HCl oluşturur.",
  "explanation": "Tepkime katsayıları 1 : 1 : 2 oranını gösterir. Verilen maddeler artansız tepkimeye girer ve 2 mol HCl oluşur."
},
{
  "id": "q46",subtopic:'Artan madde',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Artan madde:** {2H2 + O2 -> 2H2O} tepkimesine göre 2 mol H₂ ile 2 mol O₂, tepkime tamamlanıncaya kadar tepkimeye sokuluyor. Hangi maddeden kaç mol artar?",
  "options": [
    {
      "type": "text",
      "value": "1 mol H₂",
      "label": ""
    },
    {
      "type": "text",
      "value": "2 mol H₂",
      "label": ""
    },
    {
      "type": "text",
      "value": "Hiçbir madde artmaz",
      "label": ""
    },
    {
      "type": "text",
      "value": "2 mol O₂",
      "label": ""
    },
    {
      "type": "text",
      "value": "1 mol O₂",
      "label": ""
    }
  ],
  "answer": 4,
  "hint": "2 mol H₂ için yalnızca 1 mol O₂ gerekir.",
  "explanation": "2 mol H₂ tamamen tüketilirken 1 mol O₂ kullanılır. Başlangıçtaki 2 mol O₂ gazından 2 − 1 = 1 mol O₂ artar."
},
{
  "id": "q47",subtopic:'Artan madde',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Artan madde:** {2H2 + O2 -> 2H2O} tepkimesine göre 4 mol H₂ ile 1 mol O₂, tepkime tamamlanıncaya kadar tepkimeye sokuluyor. Hangi maddeden kaç mol artar?",
  "options": [
    {
      "type": "text",
      "value": "1 mol H₂",
      "label": ""
    },
    {
      "type": "text",
      "value": "2 mol H₂",
      "label": ""
    },
    {
      "type": "text",
      "value": "1 mol O₂",
      "label": ""
    },
    {
      "type": "text",
      "value": "2 mol O₂",
      "label": ""
    },
    {
      "type": "text",
      "value": "Hiçbir madde artmaz",
      "label": ""
    }
  ],
  "answer": 1,
  "hint": "1 mol O₂, 2 mol H₂ ile tepkimeye girer.",
  "explanation": "1 mol O₂ tamamen tüketilir ve 2 mol H₂ kullanılır. Başlangıçtaki 4 mol H₂ gazından 4 − 2 = 2 mol H₂ artar."
},
{
  "id": "q48",subtopic:'Artan madde',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Artan madde:** {C + O2 -> CO2} tepkimesinde 12 gram C ile 64 gram O₂, tepkime tamamlanıncaya kadar tepkimeye sokuluyor. Kaç gram O₂ artar? (Mol kütleleri: C = 12 g/mol, O₂ = 32 g/mol.)",
  "options": [
    {
      "type": "text",
      "value": "12",
      "label": ""
    },
    {
      "type": "text",
      "value": "16",
      "label": ""
    },
    {
      "type": "text",
      "value": "64",
      "label": ""
    },
    {
      "type": "text",
      "value": "32",
      "label": ""
    },
    {
      "type": "text",
      "value": "0",
      "label": ""
    }
  ],
  "answer": 3,
  "hint": "12 gram C, 1 moldür ve 1 mol yani 32 gram O₂ ile tepkimeye girer.",
  "explanation": "12 g C = 1 mol C; 64 g O₂ = 2 mol O₂. 1 mol C için 1 mol O₂ tüketilir. Geriye 1 mol, yani 32 gram O₂ kalır."
},
{
  "id": "q49",subtopic:'Artan madde ve ürün',
  "topic": "Kimyasal Hesaplamalar",
  "grade": 10,
  "difficulty": 1,
  "text": "**Artan madde ve ürün:** {2H2 + O2 -> 2H2O} tepkimesinde 2 mol H₂ ile 3 mol O₂, tepkime tamamlanıncaya kadar tepkimeye sokuluyor. Kaç mol H₂O oluşur?",
  "options": [
    {
      "type": "text",
      "value": "2",
      "label": ""
    },
    {
      "type": "text",
      "value": "1",
      "label": ""
    },
    {
      "type": "text",
      "value": "3",
      "label": ""
    },
    {
      "type": "text",
      "value": "4",
      "label": ""
    },
    {
      "type": "text",
      "value": "6",
      "label": ""
    }
  ],
  "answer": 0,
  "hint": "H₂ tamamen biter. 2 mol H₂, 2 mol H₂O oluşturur.",
  "explanation": "2 mol H₂ ile 1 mol O₂ tepkimeye girerek 2 mol H₂O oluşturur. H₂ tamamen bittiği için tepkime durur; 2 mol O₂ artar."
},
];

// Sürüm 1'de dağıtılan örnek soru kimlikleri (sonradan eklenen örnekleri mevcut kullanıcılara aktarmak için)
const DEFAULT_V1_IDS = Array.from({length:23},(_,i)=>'q'+String(i+1).padStart(2,'0'));

const DEFAULT_EQUATIONS = [
  {id:'e01',eq:'H2 + O2 -> H2O',title:'Roket yakıtı',context:'Hidrojenin yanmasıyla su oluşur. Uzay mekiklerinde yakıt olarak kullanılır.',icon:'🚀',grade:9},
  {id:'e02',eq:'Na + Cl2 -> NaCl',title:'Sofra tuzu',context:'Sodyum metali ile klor gazı tepkimeye girerek sofra tuzunu oluşturur.',icon:'🧂',grade:9},
  {id:'e03',eq:'N2 + H2 -> NH3',title:'Gübre üretimi',context:'Haber-Bosch yöntemiyle amonyak üretilir; amonyak gübre yapımında kullanılır.',icon:'🌾',grade:9},
  {id:'e04',eq:'CH4 + O2 -> CO2 + H2O',title:'Doğal gazın yanması',context:'Evlerimizde ısınmak için yaktığımız doğal gazın (metan) yanma tepkimesi.',icon:'🔥',grade:9},
  {id:'e05',eq:'Mg + O2 -> MgO',title:'Parlak ışık',context:'Magnezyum şerit yandığında göz kamaştırıcı beyaz bir ışık yayar.',icon:'✨',grade:9},
  {id:'e06',eq:'Fe + O2 -> Fe2O3',title:'Paslanma',context:'Demirin nemli havada oksijenle tepkimeye girmesi sonucu pas oluşur.',icon:'🔩',grade:9},
  {id:'e07',eq:'Al + O2 -> Al2O3',title:'Koruyucu tabaka',context:'Alüminyum yüzeyinde oluşan ince oksit tabakası metali korozyondan korur.',icon:'🛡️',grade:10},
  {id:'e08',eq:'Ca(OH)2 + HCl -> CaCl2 + H2O',title:'Nötralleşme',context:'Bir baz ile bir asit tepkimeye girerek tuz ve su oluşturur.',icon:'🧪',grade:10},
  {id:'e09',eq:'NaHCO3 -> Na2CO3 + CO2 + H2O',title:'Kekin kabarması',context:'Kabartma tozu (sodyum bikarbonat) ısıtılınca CO₂ gazı açığa çıkar ve hamur kabarır.',icon:'🧁',grade:10},
  {id:'e10',eq:'KClO3 -> KCl + O2',title:'Oksijen eldesi',context:'Potasyum klorat ısıtıldığında oksijen gazı açığa çıkar.',icon:'💨',grade:10},
  {id:'e11',eq:'C3H8 + O2 -> CO2 + H2O',title:'Tüp gaz (propan)',context:'Mangal ve ocak tüplerindeki propanın yanma tepkimesi.',icon:'🍳',grade:10},
  {id:'e12',eq:'Fe2O3 + CO -> Fe + CO2',title:'Yüksek fırın',context:'Demir cevheri yüksek fırında karbon monoksit ile indirgenerek demir elde edilir.',icon:'🏭',grade:10},
  {id:'e13',eq:'Al + HCl -> AlCl3 + H2',title:'Metal ve asit',context:'Alüminyum hidroklorik asitle tepkimeye girerek hidrojen gazı açığa çıkarır.',icon:'🫧',grade:10},
  {id:'e14',eq:'C6H12O6 + O2 -> CO2 + H2O',title:'Hücresel solunum',context:'Hücrelerimiz glikozu oksijenle tepkimeye sokarak enerji elde eder.',icon:'🫀',grade:10},
  {id:'e15',eq:'C2H6 + O2 -> CO2 + H2O',title:'Etanın yanması',context:'Zorlu seviye! Etan gazının tam yanma tepkimesi.',icon:'🏆',grade:11},
];

const FACTS = [
  'Bir bardak sudaki molekül sayısı, Dünya\'daki tüm okyanuslardaki bardak sayısından fazladır.',
  'Elmas ve grafit aynı elementten, karbondan oluşur. Farkları atomların diziliş biçimidir.',
  'Helyum, Dünya\'dan önce Güneş\'te keşfedildi (1868, Güneş ışığının tayf çizgileriyle).',
  'Mendeleyev 1869\'da periyodik tabloyu düzenlerken henüz keşfedilmemiş elementler için boşluk bıraktı.',
  'Mide öz suyunun pH değeri yaklaşık 1,5–3,5 arasındadır.',
  'Antoine Lavoisier, kapalı kaplarda yaptığı deneylerle kütlenin korunumu yasasını ortaya koydu.',
  'Soluduğumuz hava yaklaşık %78 azot ve %21 oksijenden oluşur.',
  'Buz suyun üzerinde yüzer çünkü katı su, sıvı sudan daha az yoğundur.',
  'Vücudumuzdaki atomların yaklaşık üçte ikisi hidrojen atomudur.',
  'Altın o kadar kolay işlenir ki 1 gramı yaklaşık 1 m²\'lik bir yaprak hâline getirilebilir.',
];

