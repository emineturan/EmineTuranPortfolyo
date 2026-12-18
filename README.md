# Emine Turan portfolyosu

**İlk kez düzenliyorsanız [DUZENLEME_REHBERI.md](DUZENLEME_REHBERI.md) ile başlayın.** Sertifika, fotoğraf, TR/EN ve yayın adımları gerçek dosya yolları ve örneklerle orada anlatılır. Kaynaklar `src/`, dosyalar `public/`; `dist/` otomatik çıktıdır.

Kod biçimlendirme: `npm run format`. Biçim kontrolü: `npm run format:check`.

React, TypeScript, Vite ve Three.js. Statik barındırmaya uygun Türkçe / İngilizce kişisel portfolyo.

## Çalıştırma

Node.js 22.12+ veya 24 LTS. VS Code’da bu klasörü açın:

```sh
npm install
npm run dev
```

Üretim: `npm run build`. Çıktı `dist/`. Yerel üretim önizlemesi: `npm run preview`. Kontroller: derleme sonrasında `node scripts/check-content.mjs`.

## İçerik ve tasarım

- `src/data/content.ts`: profil, iletişim, projeler, deneyimler, beceriler, bölüm bağlantıları ve seçilmiş projeler.
- `src/data/teknofest.ts`: üç TEKNOFEST çalışmasının birbirinden bağımsız fotoğraf listeleri.
- `src/style.css`: temel sayfa, bölüm ve mobil düzenler.
- `src/media.css`: görsel çerçeveleri, galeri ve TEKNOFEST sekmeleri.
- `src/theme.css`: açık taş / sıcak beyaz / safir paleti; `src/theme-dark.css`: koyu antrasit / pervane mavisi paleti.
- `src/components/MediaFrame.tsx`: doğal oranı koruyan, yüklenirken alan ayıran ve hatalı görselde açıklama gösteren çerçeve.
- `src/components/PhotoGallery.tsx`: fotoğraf sayısından bağımsız kaydırma, ok, sayaç ve klavye davranışı.
- `src/components/TeknofestGallery.tsx`: bağımsız proje fotoğrafları arasında erişilebilir sekmeler.
- `src/components/Scene.tsx` ve `CodeArt.tsx`: 3D kod sahnesi ve statik alternatif.
- `scripts/routes.mjs`: proje verisinden üretilen doğrudan detay URL’leri, proje arşivi ve SEO. Alan adı değişirse origin’i güncelleyin; `index.html` paylaşım metadatasını da güncelleyin.

## Yeni TEKNOFEST fotoğrafı eklemek

1. Fotoğrafı `public/projects/teknofest/` içine koyun.
2. `src/data/teknofest.ts` içinde ilgili grubun (`ulasim-2024`, `havacilik-2025` veya `iha-2025`) `photos` dizisine ekleyin:

```ts
{
  src: '/projects/teknofest/yeni-fotograf.jpg',
  alt: 'Savaşan İHA ekibinin proje çalışması',
  caption: 'İsteğe bağlı, fotoğrafın bağlamı.',
  width: 1200,
  height: 800,
  layout: { fit: 'contain', position: 'center' }
}
```

Dizide üst sınır yoktur. Fotoğraf eklemek için bileşeni değiştirmeyin. Tek fotoğrafta oklar ve sayaç yoktur; 2 ve üzeri fotoğrafta otomatik görünür. Fotoğraf sayacı büyük listelerde de aynı iki kontrolü kullanır, gösterge satırı büyümez. Üç mevcut fotoğraf birbirinden farklı yarışma fotoğraflarıdır; her biri kendi grubunda korunur.

`caption`, `width`, `height`, `srcSet` ve `layout` isteğe bağlıdır. Boyutları belirtmek doğru oranla sabit yer ayrılmasını sağlar; boyut yoksa 4/3 çerçeve ve contain kullanılır. Mobil performans için büyük görsellerin uygun boyutlu sürümlerini hazırlayın; `srcSet` ile ekleyebilirsiniz. Mevcut fotoğrafların 360/640 piksel lossless WebP kaynakları ve orijinal JPG’si korunur.

## Görsel yerleşimini ayarlamak

Ekran görüntüleri varsayılan olarak kendi oranında, `contain` ile tamamı görünür. Doğal piksel sınırı görsele değil, `min(100%, doğal genişlik)` ile kapsayıcıya uygulanır. Kartı aşan inline maxWidth ve eski sabit fotoğraf yükseklikleri temizlenmiştir. Yükleme ve hata durumlarında çerçeve oranı değişmez.

Görsel başına `layout` seçenekleri:

```ts
layout: {
  fit: 'contain',       // 'cover' yalnızca kırpılması uygun gerçek fotoğrafta seçilebilir
  position: '50% 40%',  // odak noktası
  ratio: 1.5,          // detay çerçevesi: 3/2
  cardRatio: 1.3333    // kart çerçevesi: 4/3
}
```

Her fotoğraf grubunda `ratio` ve `cardRatio` ayrıca ayarlanabilir. Bir galerinin yüksekliği, koleksiyonun çerçeve oranıyla fotoğraflar yüklenmeden belirlenir. Farklı oranlı fotoğraflar bu alanın içinde, esnemeden gösterilir. İnsanların yüzleri varsayılan olarak kırpılmaz. Galeri otomatik oynatılmaz; parmakla native kaydırma ve sağ/sol ok, Home/End tuşları desteklenir. Dikey kaydırma ve pinch zoom engellenmez. Sekmeler klavyeyle de seçilir.

## Logo ve iletişim

Özgün ET monogramı `src/components/Brand.tsx` içinde düzenlenebilir SVG olarak çizilir. Paylaşılabilir tek renk dosyaları `public/brand/et-monogram.svg` ve `et-monogram-dark.svg`; favicon sürümleri `public/favicon-light.svg` ve `favicon-dark.svg`. Header ve footer rengi tema ile değişir. Her sayfadan `/#top` hedefine gider; azaltılmış harekette animasyonlu kaydırma kapalıdır.

LinkedIn ve Instagram adresleri `src/data/socials.ts` içindedir. LinkedIn kullanıcı tarafından sağlandı; Instagram null olduğundan gösterilmez.

Yeni doğrulanmış adres `emineeturann06@gmail.com`. Mailto bağlantısı cihazın ayarlı e-posta uygulamasına bağlıdır.

## Mobil ve 3D

320/375/390/430 genişliklerinde tek sütun; 768’de dar ekrana uygun menü. Gridlerde minmax(0,1fr), görsellerde kapsayıcı sınırları, 44+ piksel galeri kontrolleri, doğal kaydırma. Sayfa taşması global overflow-x:hidden ile örtülmez.

900 piksel ve altında, hareket azaltma, veri tasarrufu ve düşük çekirdekli cihazlarda statik kod alternatifi kullanılır. Masaüstü 3D ekran dışında/görünmeyen sekmede durur; piksel oranı 1,6 ile sınırlıdır. WebGL başarısızsa statik sahne korunur. `/?static=1` alternatifi zorlar. Ağır model veya video indirilmez.

## Kontrol sınırı

TypeScript/Vite derlemesi, rota/bağlantılar, kategori filtreleri, 0/1/3/8/25 fotoğraf render durumları ve sınır mantığı, bağımsız fotoğraf grupları, farklı oranlar, veri/dosya bütünlüğü ve renk kontrastı kontrol edilir. 320/375/390/430/768 için boyut kuralları kaynak düzeyinde incelenir.

Bu ortamda desteklenen browser kontrolü yoktur. Gerçek piksel taşması, dokunmatik kaydırma, görsel yükleme/hata davranışı ve WebGL render tarayıcıda doğrulanmış gibi sunulmaz. Son görsel kabul kontrolü gerçek tarayıcı/cihazda gerekir.

Orijinal CV/raporlar kişisel veri içerdiğinden site kaynaklarına eklenmedi. İçerik değerlendirmesi ve eksik materyaller `CONTENT_REVIEW.md` içindedir.

## Dil ve tema

Varsayılan dil Türkçe. TR / EN seçimi `emine.language`, tema `emine.theme` anahtarıyla tarayıcıda saklanır. İlk tema sistem tercihiyle belirlenir; `index.html` ilk boyamadan önce tercihi uygular. Dil değişimi aynı rotayı ve kaydırma konumunu korur; HTML lang, başlık ve açıklama güncellenir.

`src/data/en.json` mevcut Türkçe metinlerin İngilizce karşılıklarıdır. Sonradan eklenecek proje, görsel ve sertifikada `en: {title: 'English title', description: 'English description'}` gibi alanlara göre İngilizce metin verilebilir (sertifika adı için `name`). Eksik veya boş çeviri Türkçe metne döner. Dosya yollarını ve özel isimleri çevirmeyin. TEKNOFEST görsellerinde örnek: `en: {alt:'Team at the competition', caption:'Competition photograph'}`.

Açık tema `src/theme.css`, koyu tema `src/theme-dark.css`, ortak tipografi/kontroller `src/enhancements.css` içindedir. 3D ve statik alternatif iki temaya uyar; gerçek fotoğraf ve belgelerin renkleri değiştirilmez.

## Sertifika eklemek

Belgeleri `public/certificates/` klasörüne koyun, `src/data/certificates.ts` içindeki `certificates` dizisine gerçek bilgilerle ekleyin. PNG/JPG için `type:'image'`, PDF için `type:'pdf'`. PDF kapak görseli isteğe bağlıdır; yoksa belgenin adıyla sade bir PDF önizlemesi görünür. Aşağıdaki şema örneği siteye eklenmiş bir sertifika değildir:

```ts
{
  id: 'benzersiz-belge',
  name: 'Gerçek sertifika adı',
  issuer: 'Veren kurum',
  date: '2026', // isteğe bağlı
  description: 'Belgenin kısa açıklaması.',
  file: {
    src: '/certificates/belgem.pdf',
    type: 'pdf',
    preview: {src:'/certificates/belgem-kapak.jpg',alt:'Belge önizlemesi',width:1200,height:850}
  },
  // verifyUrl: 'kurumun gerçek doğrulama bağlantısı',
  en: {name:'Actual certificate title',description:'A short description.'}
}
```

Yeni sertifika için bileşen kodu değişmez. Yönetim veya kalıcı yükleme arayüzü yoktur. Belge henüz verilmediği için liste boştur. Görüntüleyici native dialog, Escape, kapatma, odak geri dönüşü ve PDF’yi ayrı açma bağlantısı kullanır.

GDG on Campus SAMU deneyimi kullanıcı tarafından verilen Core Team üyeliği ve 2 yıl bilgisiyle eklendi. Görev/katkı maddelerini `src/data/content.ts` deneyim kaydına ekleyebilirsiniz; İngilizce karşılıklarını sözlüğe ekleyin.

## Önizleme ve doğrulama

Bu sürüm yalnızca kaydedilir; canlıya yayımlanmaz. Koyu v4 ve açık v5 kaynak geçmişinde korunur; ayrıntı `THEME_HISTORY.md`.

`npm run build`, `node scripts/check-content.mjs` ve `node scripts/check-preferences.mjs` kontrollerini çalıştırın. İkinci kontrol dört dil/tema render durumunu ve geçici test verileriyle PNG/PDF sertifikaları denetler; test belgeleri yayınlanmaz.

Yerel inceleme: `npm run dev`. Üretim önizlemesi: `npm run build` ve `npm run preview`. Bağımsız HTML:

```sh
node scripts/export-preview.mjs /tam/yol/emine-turan-onizleme.html
```

Kod ve mevcut görseller gömülüdür; proje detayları yerel hash yönlendirmesiyle açılır. Üretim Three.js’i sonradan yüklenen ayrı parçada tutar. Bu ortamda desteklenen tarayıcı kontrolü yoktur; gerçek mobil dokunma, piksel taşması, zoom, dialog odak döngüsü ve WebGL görsel kontrolü gerçek tarayıcıda tamamlanmalıdır.
