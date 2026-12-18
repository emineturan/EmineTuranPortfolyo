# İçerik ve materyal değerlendirmesi — sürüm geçmişi

> Güncel durum: v6 ile özgün ET SVG monogramı eklendi; eski logo bekleme notları tarihsel kayıttır. LinkedIn adresi kullanıcı tarafından doğrulandı ve sosyal veri dosyasındadır. Instagram adresi ve gerçek sertifika belgeleri bekleniyor. Güncel düzenleme yolları için DUZENLEME_REHBERI.md esas alınmalıdır.

## İlk değerlendirme — v2

## Uygulanan içerik kararları

Güncel CV, eski portfolyo, SentimentAI raporu, sis koşullarında karar destek raporu ve kullanıcının revizyon briefi okundu. Güncel CV tarihler, roller ve mezuniyet platformunun kapsamı için esas alındı. SentimentAI ve sis projesinin rapor metinleri, tabloları ve gömülü görselleri incelendi. Referans kişilerin iletişimleri, telefon, açık adres ve öğrenci numarası yayımlanmadı. Orijinal belge dosyaları kaynak ağacına dahil edilmedi.

SentimentAI: %84,38 test doğruluğu ve 0,8437 Macro F1, rapordaki İngilizce IMDB test sonuçları bağlamında verilir. 25.000 eğitim/25.000 test örneği; başka dile veya metin türüne genelleme yapılmaz. Gerçek uygulama ekranı ve dört değerlendirme grafiği rapordan alındı.

Sis projesi: uzun akademik başlık detay sayfasında korunur. Model geliştirme ve sistem mühendisliği görevi rapordan alınır. Gerçek radar/LiDAR yoktur. MiDaS göreceli RGB derinliği kestirir; fiziksel mesafe ölçmez. Tek deneydeki tespit kaybı genel performans sonucu olarak verilmez. PyQt5 ekranındaki radar/termal ifadelerinin fiziksel sensör entegrasyonu olmadığı, görselin yanında açıklanır. Ekran, Grad-CAM ve MiDaS görselleri değiştirilmeden rapordan çıkarıldı.

Mikroorganizma: gerçek Flutter ekranı eski portfolyodan alındı. Görseldeki %100 ifadesinin örnek arayüz çıktısı olduğu, doğrulanmış test sonucu veya klinik güvenilirlik olmadığı belirtilir. %99,71 iddiası kullanılmaz.

TEKNOFEST: portfolyodaki üç gerçek takım fotoğrafı kullanıldı; kişisel görevler güncel CV’ye göre anlatılır. Finalistlik ödül/birincilik olarak sunulmaz.

Umut Kreş: kullanıcının Rize’deki kurum için site geliştirdiği bilgisi esas alınır. Kaynakları ve gerçek ekranları bulunmadığından teknoloji, sayfa özellikleri ve yayım durumu tahmin edilmez. Görsel alanı açıkça gerçek ekran beklediğini belirtir.

Yörünge Kalkanı ve Mezuniyet Platformu gerçek ekranları mevcut belgelerde yok. Açıkça etiketlenen kavramsal görseller korunur.

## Emine’den gereken materyaller

1. Kişisel logo: SVG veya yüksek çözünürlüklü şeffaf PNG. Şu an ekli değil; ET geçici olarak korunur. `src/data/content.ts` içindeki `brand.logo` ile değiştirilebilir.
2. Umut Kreş gerçek masaüstü ve mobil ekran görüntüleri; varsa kaynak ZIP’i veya canlı URL. Teknolojiler, tamamlanma ve yayımlanan özellikleri doğrulamak için gerekir.
3. Yörünge Kalkanı ve Mezuniyet Platformu gerçek ekranları; mikroorganizma ekranının daha yüksek çözünürlüklü ve güncel sürümü varsa o da eklenebilir.
4. İsteniyorsa doğrulanmış GitHub/demo/video bağlantıları. Hesap/URL tahmini yapılmadı.
5. Yörünge Kalkanı ve mikroorganizma projesinde kişisel görev dağılımı; T3 görevinin devam durumu; projelerin güncel aşamaları; LinkedIn adresi teyidi.
6. CV indirme için referans iletişimleri, telefon ve adres çıkarılmış ayrı bir herkese açık PDF gerekir. Orijinal CV yayımlanmadı.

## Teknik kontroller

TypeScript ve Vite üretim derlemesi; yedi detay URL’si ve proje arşivi; kategori filtreleme/render çıktıları; anchor/bağlantılar; görsel dosyaları; kaldırılan proje kalıntıları; kişisel veri dışlama; metrik bağlamı; deneyim sırası. Hareket azaltma, görünmeyen sekme/ekran dışı duraklatma ve WebGL alternatifi kaynak düzeyinde incelenir.

Desteklenen tarayıcı kontrolü bu ortamda yok. Masaüstü/mobil ekran görüntüsü, gerçek WebGL render, cihaz performansı ve canlı etkileşim testleri yapılmış gibi sunulmaz. Son görsel QA kullanıcı tarayıcısında gerekir.

## v3 güncellemesi

Kullanıcı Gmail alan adını doğruladı; yeni iletişim adresi `emineeturann06@gmail.com` olarak güncellendi. Bölümler 01 Hakkımda, 02 Deneyimler, 03 Projeler, 04 Eğitim & Araştırma, 05 İletişim olarak düzenlendi. Eğitim bölümündeki bağlantı başlığı TÜBİTAK 2209-A oldu; açıklama korundu.

TEKNOFEST’in üç farklı gerçek fotoğrafı kendi `photos` dizisine alındı. Karusel kartta ve detayda çalışır; kart bağlantıları galerinin etkileşimleriyle iç içe değildir. Oranları korunur, CLS için sabit yüksekliği vardır, görsel yüklenemediğinde aynı alanda açıklama görünür. Hafif responsive kaynaklar eklendi. Logo dosyası hâlâ eksik: ET geçici olarak korunur, hatalı resim yolu kırık görsel göstermez.

Mürekkep/akuamarin/şampanya paleti ve metin/etkileşim kontrastı kontrol edilir. 320,375,390,430,768 genişliklerindeki kaynak kuralları incelenir; browser erişimi yoktur. Tarayıcı tıklama, dokunmatik, gerçek taşma ölçümü ve hata simülasyonu yapılmış gibi sunulmaz.

## v4 görsel düzeltmesi

Asıl sorun: img üzerindeki piksel cinsinden inline maxWidth, kartın yüzde bazlı max-width kuralını geçersiz kılıyor; auto genişlik ve sabit max-height ile bazı ekranlar karttan geniş kalıyordu. Tekrarlanan eski sabit medya yüksekliği/padding kuralları da boşlukları artırıyordu. Bunlar temizlendi; MediaFrame bileşeni, kapsayıcıda min(100%, native-width) sınırı ve metadata oranı ile alan ayırır. Görsel absolute olarak yalnızca bu alanı doldurur; varsayılan contain korunur. Detay ekranları ve değerlendirme grafikleri de bu yapıyı kullanır.

TEKNOFEST’te toplam üç farklı gerçek fotoğraf vardır; bunlar ilgili üç yarışmanın ayrı photos dizilerine dağıtıldı. Bir üst sınır yoktur. Yeni fotoğraf dosyası ve veri girdisi dışında bileşen değişikliği gerekmez. Sekmelerde yarışma bağlamı ve fotoğraf sayısı görünür.

Antrasit/sıcak kırık beyaz ve safir-pervane mavisi paleti, önceki iris paletinin nötr-vurgu dengesi referans alınarak oluşturuldu. Gerçek fotoğraflara renk filtresi uygulanmadı. Kişisel logo dosyası hâlâ eksik.

Programatik kontroller 1/3/8/25 görsel sayısı, farklı oranlar, galeri sınırları, bağımsız gruplar, asset dosyaları, bölüm sırası ve iletişim bağlantılarını kapsar. Gerçek browser/mobile screenshot ve dokunma testi mümkün olmadı. Kaynak ve oran kontrolleri, tarayıcıda görsel doğrulama olarak sunulmaz.

## Açık tema alternatifi

Kullanıcı yayımlamama talimatı verdi. Koyu sürüm 4 korunur; yeni açık tema yalnızca kaydedilir. Yerleşim, içerik veri dosyaları, fotoğraf listeleri, galeri bileşenleri ve medya boyutlandırma CSS’i önceki commit ile byte düzeyinde aynı kaldı. Fotoğraf dosyaları değiştirilmedi. Gerçek logo olmadığı için görünürlük değerlendirmesi yapılamadı; logo yeniden renklendirilmedi veya üretilmedi.

Açık zemin/koyu metin, normal ve etkin kontroller için hesaplanan kontrastlar 4,5:1 üstündedir. Mevcut kaynak mobil kuralları korunur; gerçek browser screenshot/taşma ölçümü yoktur. Bağımsız HTML önizlemesi derlenen uygulamayı ve gerçek görselleri gömer, ancak tarayıcıda tarafımızdan çalıştırılmış gibi sunulmaz.
