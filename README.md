# Dersbaz

Modüler kaynak yapısıyla geliştirilip tek bir internetsiz HTML dosyası olarak dağıtılabilen etkileşimli Kimya & Matematik etkinlik uygulaması.

## Klasör Yapısı

- `src/index.html` — Ana HTML şablonu (modüllerin yüklenme sırası)
- `src/css/` — Stil dosyaları (`fonts.css`, `main.css`, `mobile.css` ve konu stilleri)
- `src/assets/` — Gömülü varlıklar (`periodic-pdf.js`)
- `src/js/` — Tüm uygulama ve etkinlik modülleri (`app.js`, `group-finding.js`, `mol-workshop.js`, ...)
- `build.js` — `src/` içeriğini sözdizimi kontrolünden geçirip tek HTML dosyasına paketleyen betik (ek paket gerektirmez)
- `dev.js` — `src/` klasörünü canlı sunan yerel geliştirme sunucusu
- `dist/dersbaz.html` — Derlenen tek dosya (çift tıkla, internetsiz çalışır)

## Komutlar

```bash
# Geliştirme sunucusunu başlat (http://127.0.0.1:4173/)
npm run dev

# Tüm JS/CSS dosyalarını sözdizimi ve eksik dosya açısından kontrol et
npm run check

# Tek HTML çıktısını dist/dersbaz.html olarak üret
npm run build

# Kök dizinde dersbaz.html olarak da üret
npm run build:root
```
