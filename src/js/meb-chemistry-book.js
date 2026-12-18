/* js/meb-chemistry-book.js */
'use strict';
const MEBChemistryBook=(()=>{
  const pdf='https://tymm.meb.gov.tr/assets/pdf/kimya-9sinif-ders-kitabi_20260908_105401_982.pdf';
  function mount(root){
    root.innerHTML=`<section class="screen"><h1 class="screen-title">📘 9. Sınıf MEB Kimya Ders Kitabı</h1><p class="sub">Türkiye Yüzyılı Maarif Modeli · MEB güncellemesi: 08.09.2026</p><nav class="topic-back"><a class="btn btn-primary" href="${pdf}" target="_blank" rel="noopener">PDF’yi aç / indir</a><a class="btn btn-ghost" href="https://tymm.meb.gov.tr/kitap/39/kimya-9.sinif-ders-kitabi" target="_blank" rel="noopener">MEB kitap sayfası</a></nav><p class="help">Kitabı görüntülemek için internet bağlantısı gerekir. PDF açılmazsa “PDF’yi aç / indir” düğmesini kullanabilirsiniz.</p><iframe src="${pdf}" title="9. sınıf MEB Kimya ders kitabı PDF" style="width:100%;height:78vh;min-height:500px;border:1px solid #b9cbdf;border-radius:10px;background:white"></iframe></section>`;
  }
  return {mount,unmount(){}};
})();

'use strict';
const MEBChemistryBook10=(()=>{
  const pdf='https://tymm.meb.gov.tr/assets/pdf/kimya-10sinif-ders-kitabi_20261004_173619_390.pdf';
  function mount(root){
    root.innerHTML=`<section class="screen"><h1 class="screen-title">📘 10. Sınıf MEB Kimya Ders Kitabı</h1><p class="sub">Türkiye Yüzyılı Maarif Modeli · MEB güncellemesi: 04.10.2026</p><nav class="topic-back"><a class="btn btn-primary" href="${pdf}" target="_blank" rel="noopener">PDF’yi aç / indir</a><a class="btn btn-ghost" href="https://tymm.meb.gov.tr/kitap/75/kimya-10sinif-ders-kitabi" target="_blank" rel="noopener">MEB kitap sayfası</a></nav><p class="help">Kitabı görüntülemek için internet bağlantısı gerekir. PDF açılmazsa “PDF’yi aç / indir” düğmesini kullanabilirsiniz.</p><iframe src="${pdf}" title="10. sınıf MEB Kimya ders kitabı PDF" style="width:100%;height:78vh;min-height:500px;border:1px solid #b9cbdf;border-radius:10px;background:white"></iframe></section>`;
  }
  return {mount,unmount(){}};
})();

