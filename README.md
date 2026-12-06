# KOÜ Pizza

Kocaeli Üniversitesi Umuttepe Kampüsü'nde hizmet veren kurgusal bir pizzacı için hazırlanmış, hazır şablon tabanlı responsive web sitesi.

**TBL303 Web Tasarımı Dersi, 2026–2027 Güz Dönemi, Kocaeli Üniversitesi Teknoloji Fakültesi**

## Bağlantılar

- 🌐 **Canlı site:** https://ecenurirmak.github.io/KouPizza/
- 📁 **Proje dosyaları (Drive):** https://drive.google.com/file/d/1OX0KkqIc8hU36u0eo_mLAnjOfle_PPQs/view?usp=sharing

## Özellikler

- Masaüstü, tablet ve mobilde uyumlu (responsive) tasarım
- Ana sayfada otomatik ilerleyen, tıklanabilir 3 ürünlük slider
- 10 ürün için ayrı detay sayfaları (görsel, açıklama, fiyat, özellikler)
- Pizza, makarna ve içecek kategorilerine göre filtrelenen ürün listesi
- 6 duyuru, modal pencerede ayrıntı ve ek dosyalar (PDF, Word, resim)
- "Daha Fazla" ile erişilen, yeniden eskiye sıralı duyuru arşivi
- "Ürünlerimiz" ve "Birimlerimiz" altında açılır alt menüler
- Hakkımızda, Misyon-Vizyon ve İletişim sayfaları
- Google Haritalar ve şikayet/öneri formu (mailto ile e-posta hazırlama)
- Chart.js ile hazırlanan "Sayılarla KOÜ Pizza" istatistik sayfası
- Sunucu kodu gerektirmeyen yönetim paneli taslağı (ürün, duyuru, sayfa içerikleri)
- Erişilebilirlik: "içeriğe geç" bağlantısı, odak çerçeveleri, form etiketleri, alternatif metinler

## Sayfa yapısı

```
index.html              Ana sayfa
urunler.html            Ürün listesi
urun-*.html             Ürün detay sayfaları (10 adet)
birim-*.html            Şubeler, mutfak ekibi, teslimat birimi
duyurular.html          Duyuru arşivi
hakkimizda.html         Hakkımızda
misyon-vizyon.html      Misyon-Vizyon
sayilarla.html          Grafikli istatistik sayfası
iletisim.html           Harita ve şikayet/öneri formu
admin/                  Yönetim paneli sayfaları
```

## Kullanılan teknolojiler

HTML5, CSS3, JavaScript, Bootstrap 4, jQuery, Owl Carousel, Chart.js

## Yönetim paneli hakkında

`admin/` klasöründeki sayfalar, ödev gereği yalnızca içerik yönetimi mantığını göstermek için tasarlanmıştır. Sunucu tarafı kod yoktur, girilen veriler kaydedilmez.

## Şablon

Bu proje, Colorlib tarafından hazırlanan ücretsiz **Pizza** şablonunu temel almaktadır (CC BY 3.0).
Kaynak: https://preview.themewagon.com/pizza/

## Hazırlayan

Ecenur Irmak, 241307089
Bilişim Sistemleri Mühendisliği, Kocaeli Üniversitesi
