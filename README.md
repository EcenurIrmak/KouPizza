# Responsive Hazır Şablon Tabanlı Web Sitesi Tasarımı: KOÜ Pizza Örneği

**Ecenur Irmak (241307089)**
Bilişim Sistemleri Mühendisliği Bölümü, Teknoloji Fakültesi, Kocaeli Üniversitesi
Web Tasarımı Dersi, 2026–2027 Güz Dönemi


## Özet

Bu çalışmada, Web Tasarımı dersi kapsamında, Bootstrap tabanlı responsive bir hazır şablon kullanılarak pizza sektörüne yönelik "KOÜ Pizza" web sitesi tasarlanmıştır. Ortaya çıkan site; otomatik slider, modal duyurular, alt menüler, ürün detay sayfaları, harita ve şikayet/öneri formu ile yönetim paneli taslaklarını içermektedir. İstatistik sayfası Chart.js ile hazırlanmıştır.

**Anahtar kelimeler:** responsive tasarım, hazır şablon, Bootstrap, içerik yönetimi, Chart.js, erişilebilirlik

## I. Giriş

Proje konusu olarak ödev yönergesinde önerilen iş alanlarından Restoran/Kafe seçilmiş ve Kocaeli Üniversitesi Umuttepe Kampüsü'nde hizmet veren kurgusal bir pizzacı olan "KOÜ Pizza" tasarlanmıştır. Sıfırdan kod yazmak yerine hazır bir responsive şablon iskelet olarak kullanılmış, özgün içerik ve işlevlerle zenginleştirilmiştir.

## II. Konu seçimi ve ön araştırma

- **Hedef kitle:** Kampüsteki öğrenciler ve çevredeki çalışanlar. Hızlı sipariş, uygun fiyat ve kampanya takibi beklenmektedir.
- **Rakip siteler ve trendler:** Ürünü öne çıkaran büyük görsel alan, kategorilere ayrılmış menü, kampanya duyuruları, görünür iletişim bilgisi, mobil öncelikli yerleşim ve koyu veya sıcak tonlu renk paletleri.

### Özellik listesi

- Masaüstü, tablet ve mobilde uyumlu (responsive) yerleşim
- Tüm sayfalarda aynı menü ve alt bilgi; "Ürünlerimiz" ve "Birimlerimiz" için açılır alt menüler
- En az üç ürünlük, otomatik ilerleyen ve tıklanabilir slider; ürün detay sayfaları
- En az beş duyuru, modal pencerede ayrıntı, "Daha Fazla" ile arşiv sayfası
- Google Haritalar ve şikayet/öneri formu içeren iletişim sayfası
- Chart tabanlı "Sayılarla KOÜ Pizza" sayfası
- Sunucu kodu gerektirmeyen yönetim (admin) arayüzleri
- Temel erişilebilirlik ilkeleri (kontrast, klavye desteği)

## III. Şablon seçimi

Bootstrap 4 üzerine kurulu **Pizza** isimli responsive şablon seçilmiştir.
Şablon: https://preview.themewagon.com/pizza/ (Colorlib, CC BY 3.0)

Şablon; jQuery, Owl Carousel ve Magnific Popup gibi kütüphaneler kullanmakta olup tamamen statik HTML, CSS ve JavaScript dosyalarından oluşmaktadır.

| İster | Şablonda | Eklenen / Yapılan |
|---|---|---|
| Responsive | Bootstrap ızgara sistemi hazır | Tüm yeni sayfalarda aynı yapı kullanıldı |
| Slider | Owl Carousel hazır | Ürüne bağlandı, otomatik ve tıklanabilir yapıldı |
| Alt menü | Yok | Ürünlerimiz ve Birimlerimiz açılır menüleri eklendi |
| Duyuru modalı | Blog kartları var | Modal pencere ve arşiv sayfası eklendi |
| Grafik | Hazır grafik/sayaç | Chart.js ile 4 grafik eklendi |
| İçerik yönetimi | Düzenlenebilir demo içerik | Statik admin arayüzleri tasarlandı |
| Harita / form | Form ve harita alanı var | Google Haritalar iframe ve e-posta mantığı eklendi |

## IV. Özelleştirme süreci

**Sayfa yapısı ve menü.** Şablonun orijinal sayfaları projenin yapısına göre yeniden düzenlenmiş ve Türkçeleştirilmiştir. Site; Ana Sayfa, Ürünlerimiz, Birimlerimiz, Duyurular, Hakkımızda, Misyon-Vizyon, Sayılarla KOÜ Pizza ve İletişim sayfalarından oluşur. Menü ve alt bilgi tüm sayfalarda aynıdır.

**Ana sayfa.** Slider üç ürünü (Margarita, Sucuklu Pizza, Dört Peynirli Pizza) tanıtır, kendiliğinden ilerler ve her slayt ilgili ürünün detay sayfasına yönlendirir. Altında altı duyuru listelenir; duyuruya tıklayınca içerik ve ek dosyalar (PDF, Word, resim) modal pencerede açılır. "Daha Fazla" düğmesi duyuruları yeniden eskiye sıralayan arşiv sayfasına gider.

**Ürün ve birim sayfaları.** Ürünler sayfası pizza, makarna ve içecek kategorilerine göre filtrelenir. On ürünün her biri için ayrı detay sayfası (görsel, açıklama, fiyat, özellikler) hazırlanmıştır. "Birimlerimiz" altında şubeler, mutfak ekibi ve teslimat birimi sayfaları vardır.

**İletişim sayfası.** Konum, API anahtarı gerektirmeyen gömülü Google Haritalar çerçevesiyle gösterilir. Şikayet ve öneri formunda ad, e-posta, başlık ve içerik alanları vardır; alanlar doğrulanır ve bilgiler mailto bağlantısıyla müşteri ilişkileri temsilcisine gidecek biçimde hazırlanır. Sunucu kodu yazılmamıştır.

**Sayılarla KOÜ Pizza.** Kocaeli Üniversitesi'nin "Sayılarla KOÜ" sayfası örnek alınarak sayaçlar ve dört grafik (aylık sipariş çizgi grafiği, kategori dağılımı halka grafiği, şubelere göre sipariş çubuk grafiği, memnuniyet radar grafiği) Chart.js ile hazırlanmıştır. Üniversite sayfasındaki veriler kopyalanmamış, projeye uygun örnek veriler kullanılmıştır.

**Yönetim paneli.** Dört sayfalık panel: özet, ürün yönetimi, duyuru yönetimi (başlık, tarih, içerik, PDF/Word/resim ekleme alanı) ve sayfa içerikleri. Formlar zorunlu alanları denetler ve kaydı tabloya ekler. Ödev gereği sunucuya veri gönderilmez, kalıcı kayıt tutulmaz.

**Tasarım kimliği ve erişilebilirlik.** Şablonun koyu zemin ve altın sarısı (`#FAC564`) vurgu paleti korunmuş; başlıklarda Josefin Sans, metinlerde Poppins kullanılmıştır. Geçiş ve beliren (fade-in) animasyonları vardır. Erişilebilirlik için "içeriğe geç" bağlantısı, belirgin odak çerçeveleri, form etiketleri, görsellerde alternatif metinler ve açılır menüde klavye desteği eklenmiştir.

## V. Responsive tasarım testi

Site Chrome tarayıcısında masaüstü ve mobil genişliklerinde denenmiştir. Mobil görünümde menü "Menü" düğmesinin arkasında açılır, sayfalarda yatay kaydırma oluşmaz. Sayfalar arası ve ek dosya bağlantıları kontrol edilmiş, kırık bağlantı bulunmamıştır.

## VI. Karşılaşılan zorluklar ve çözümler

| Zorluk | Çözüm |
|---|---|
| Alt menüler beyaz zeminde beyaz yazıyla görünüyordu | Şablonun daha yüksek özgüllüklü kuralı aşılarak menü koyu zemin ve açık yazıya çevrildi |
| Kategori filtresi çalışmıyordu | Kartlardaki `d-flex` sınıfı `!important` kullandığı için gizleme kuralı da `!important` yapıldı |
| Alt menüler telefonda açılmıyordu | Şablonun fare üzerine gelince açan ve `#` bağlantılarına bağlanan kodları dokunmatik cihazlarda devre dışı bırakıldı, açma ve kapama Bootstrap'e bırakıldı |
| Bilgisayarda "Ürünlerimiz" ve "Birimlerimiz" başlıklarına tıklayınca bir şey olmuyordu | Başlıklara tıklayınca ürünler ve şubeler sayfaları açılacak şekilde düzenlendi, alt menü üzerine gelince görünmeye devam etti |
| Sunucu kodu olmadan form ve yönetim | Form `mailto` ile, yönetim paneli yalnızca tarayıcıda çalışan JavaScript ile tasarlandı |
| Şablondaki harita kodu API anahtarı istiyordu | Gömülü Google Haritalar çerçevesine geçildi |
| Şablon İngilizce ve farklı amaçlı sayfalar içeriyordu | Sayfalar yeniden eşlendi, kullanılmayan bölümler kaldırıldı, üst ve alt bilgi tutarlı bırakıldı |

## VII. Yenilikçi özellikler

- Kategoriye göre filtrelenen ürün listesi
- Doğrulamalı şikayet/öneri formu ve e-posta hazırlama
- Duyurularda ek dosya (PDF, Word, resim) gösterimi
- Tabloya kayıt ekleyip silebilen yönetim paneli taslağı
- Projeye özgü, koyu temalı dört grafik
- Erişilebilirlik odaklı düzenlemeler

## VIII. Sonuç

Hazır bir responsive şablon iskelet olarak kullanılarak ödev isterlerini karşılayan çok sayfalı bir pizzacı sitesi hazırlanmıştır. İleride site; gerçek bir içerik yönetim sistemi (örneğin WordPress), veritabanı ve çevrimiçi sipariş altyapısıyla genişletilebilir.

## Kaynaklar

1. ThemeWagon, "Pizza – Free Restaurant Website Template": https://preview.themewagon.com/pizza/
2. Colorlib, "Pizza Template": https://colorlib.com
3. Bootstrap, "Bootstrap 4 Documentation": https://getbootstrap.com
4. Chart.js, "Chart.js Documentation": https://www.chartjs.org
5. Owl Carousel 2, "Documentation": https://owlcarousel2.github.io/OwlCarousel2/
6. Kocaeli Üniversitesi, "Sayılarla KOÜ": https://www.kocaeli.edu.tr/rakamlarlakou
7. W3C, "Web Content Accessibility Guidelines (WCAG) 2.1": https://www.w3.org/TR/WCAG21/
