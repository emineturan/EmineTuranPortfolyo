# Emine Turan — siteyi kendin düzenleme rehberi

Bu rehber bu projenin gerçek kaynak yapısına göre hazırlanmıştır. Örnek isimler ve dosyalar yalnızca kullanım örneğidir; siteye eklenmiş sertifika veya başarı değildir.

İlk üç cevap:

1. Sertifika eklemek için **`src/data/certificates.ts`** dosyasını aç.
2. Türkçe açıklamayı **`description`**, İngilizce açıklamayı **`en.description`** alanına yaz.
3. Sertifika dosyasını **`public/certificates/`**, proje fotoğrafını **`public/projects/`** altına koy. TEKNOFEST fotoğrafını **`public/projects/teknofest/`** içine koyup **`src/data/teknofest.ts`** içindeki ilgili yarışmanın **`photos`** listesine ekle.

## 1. Kaynak ile derleme dosyası farklıdır

| Klasör / dosya      | Görevi                                                            | Sen düzenleyecek misin?                                |
| ------------------- | ----------------------------------------------------------------- | ------------------------------------------------------ |
| `src/data/`         | Proje, sertifika, deneyim, iletişim, çeviri ve fotoğraf listeleri | Evet, içerik için öncelikle burası                     |
| `src/components/`   | Kart, menü, galeri gibi arayüz parçaları                          | İçerik eklemek için gerekmez; tasarımı değiştireceksen |
| `src/main.tsx`      | Uygulamayı başlatır; URL’ye göre sayfayı seçer                    | Genellikle hayır                                       |
| `src/i18n.tsx`      | Dil/tema tercihi ve çeviri mantığı                                | Genellikle hayır                                       |
| `src/*.css`         | Görünüm, renk ve mobil kurallar                                   | Tasarım düzenlemek için                                |
| `public/`           | Gerçek görsel, belge, logo, favicon dosyaları                     | Evet, yeni dosyayı buraya koy                          |
| `index.html`        | Vite giriş sayfası; temel SEO ve ilk tema/dil uygulaması          | Yalnızca temel sayfa ayarları için                     |
| `scripts/`          | Derleme sonrası URL oluşturma, önizleme ve kontroller             | Genellikle hayır                                       |
| `dist/`             | `npm run build` ile otomatik üretilen yayın çıktısı               | **Hayır. Yeniden derlemede üzerine yazılır**           |
| `node_modules/`     | `npm install` ile gelen bağımlılıklar                             | Hayır                                                  |
| `.sites-runtime/`   | Yerel, geçici araç çıktıları                                      | Hayır                                                  |
| `package.json`      | Çalıştırma komutları ve bağımlılıklar                             | Gerekirse                                              |
| `package-lock.json` | Kurulacak paket sürümlerini sabitler                              | Elle düzenleme                                         |

TSX, TypeScript ve arayüz işaretlemesini birlikte içeren kaynak dosyadır. CSS görünümü tanımlar. “Bileşen” tekrar kullanılan arayüz parçası; “veri dizisi” ise `[ ... ]` içinde sıralanan kayıtlardır.

`dist/assets/` içindeki sıkıştırılmış, uzun yatay kod normaldir; tarayıcıya hızlı gönderilmesi için üretilir. Öğrenmek ve düzenlemek için **`src/`** dosyalarını aç. Bağımsız `ONIZLEME.html` varsa o da üretilmiş çıktı sayılır; içeriği oradan değiştirme. Kaynak değişince önizleme yeniden üretilir.

## 2. Başlatma, kaydetme ve biçimlendirme

1. ZIP’i tamamen yeni bir klasöre çıkart.
2. `package.json` bulunan ana klasörü VS Code’da aç.
3. VS Code → Terminal → Yeni Terminal aç. Node.js 22.12+ veya 24 LTS gerekir.
4. İlk kurulumda:

```sh
npm install
npm run dev
```

Terminalde yazan `http://localhost:4173` adresini aç. Port doluysa Vite başka port seçebilir; terminaldeki adresi kullan. Eski projenin terminalini `Ctrl+C` ile durdur; eski klasörün sunucusu eski siteyi gösterir.

Dosyayı `Ctrl+S` ile kaydedince geliştirme önizlemesi çoğunlukla hemen yenilenir. Yeni proje URL’lerini üretim çıktısında görmek için yeniden derle:

```sh
npm run build
npm run preview
```

Kaynakları düzenli biçimlendirmek için:

```sh
npm run format
npm run format:check
```

Prettier, kodun girinti ve satır düzenini otomatik yapan geliştirme aracıdır; sitenin görünümünü tasarlamaz. Ayarlar `.prettierrc.json`, hariç tutulan çıktılar `.prettierignore` dosyasında. VS Code için önerilen **Prettier – Code formatter** eklentisini kurarsan kaydederken biçimlendirme çalışır. `.vscode/settings.json` kelime kaydırmayı da açar. Uzun doğal dil metinleri veya URL’ler bozulmaması için bazen tek kaynak satırında kalır; VS Code bunları ekranda alt satıra sarar. Tırnak içindeki uzun metni rastgele Enter ile bölme.

Kontroller:

```sh
npm run build
node scripts/check-content.mjs
node scripts/check-preferences.mjs
```

## 3. Hangi işlem için hangi dosya?

| Yapmak istediğin                                   | Açacağın gerçek dosya / alan                                                |
| -------------------------------------------------- | --------------------------------------------------------------------------- |
| Hakkımda ana metni                                 | `src/data/content.ts` → `profile.intro` ve `profile.bio`                    |
| Deneyim ekleme                                     | `src/data/content.ts` → `experience`                                        |
| Proje ekleme / düzenleme                           | `src/data/content.ts` → `projects`                                          |
| Ana sayfada seçilmiş projeler ve sırası            | `src/data/content.ts` → `selectedSlugs`                                     |
| Proje ana görseli                                  | Aynı projenin `image` alanı                                                 |
| Proje detayındaki ek görseller                     | Aynı projenin `gallery` listesi                                             |
| Genel kaydırmalı fotoğraf galerisi                 | Aynı projenin `photos` listesi                                              |
| TEKNOFEST fotoğrafları                             | `src/data/teknofest.ts` → ilgili grubun `photos` listesi                    |
| Sertifika ve açıklama                              | `src/data/certificates.ts` → `certificates`                                 |
| LinkedIn / Instagram                               | `src/data/socials.ts` → `socials`                                           |
| E-posta                                            | `src/data/content.ts` → `profile.email`                                     |
| Header / footer logosu                             | `src/components/Brand.tsx` → `Monogram` içindeki SVG çizimi                 |
| Ayrı logo dosyaları                                | `public/brand/et-monogram.svg`, `public/brand/et-monogram-dark.svg`         |
| Favicon (sekme simgesi)                            | `public/favicon.svg`, `public/favicon-light.svg`, `public/favicon-dark.svg` |
| Türkçe proje / deneyim metinleri                   | `src/data/content.ts` içindeki ilgili kayıt                                 |
| İngilizce kayıt metinleri                          | İlgili kaydın `en` alanı veya `src/data/en.json`                            |
| Menü / buton gibi genel İngilizce arayüz metinleri | `src/data/en.json`                                                          |
| Bölüm bağlantıları                                 | `src/data/content.ts` → `navigation`                                        |
| Ana sayfa bölüm sırası                             | `src/components/Home.tsx`                                                   |
| Eğitim bölümündeki sabit metinler                  | `src/components/Education.tsx`; İngilizcesi `src/data/en.json`              |
| Açık tema renkleri                                 | `src/theme.css`                                                             |
| Koyu tema renkleri                                 | `src/theme-dark.css`                                                        |
| Büyütülmüş yazılar / header / sertifika düzeni     | `src/enhancements.css`                                                      |
| Görsel oranları / galeri düzeni                    | `src/media.css`; içerikte görselin `layout` alanı                           |
| Genel sayfa ve mobil düzen                         | `src/style.css`                                                             |
| 3D malzemeler / ışıklar                            | `src/components/Scene.tsx`                                                  |
| 3D statik alternatifleri                           | `src/components/CodeArt.tsx`, `CodeArtDark.tsx`                             |

Logo header ve footer’da aynı SVG bileşenidir; sadece `public/brand/` dosyasını değiştirmek header çizimini değiştirmez. `Brand.tsx` çizimi ile ayrı SVG/favicon sürümlerini birlikte güncelle. Mevcut monogram `currentColor` kullanır; rengini tema belirler. Fotoğraf veya belge renklerine tema filtresi uygulanmaz.

## 4. Sertifika ekleme — tam adımlar

### A. PDF ekleme

1. Belge dosyanı örneğin `belgem.pdf` diye adlandır. `public/certificates/belgem.pdf` konumuna koy.
2. İstersen PDF’nin ilk sayfasının görselini `public/certificates/belgem-kapak.jpg` olarak koy. **Ayrı kapak zorunlu değil.** Olmazsa PDF adıyla sade bir alan gösterilir. PDF’den otomatik kapak çıkarma bu uygulamada yok.
3. `src/data/certificates.ts` dosyasını aç. Üstteki `Certificate` tipini silme; o, hangi alanların desteklendiğini anlatır.
4. En alttaki `export const certificates: Certificate[] = [];` satırını aşağıdaki gibi aç. Liste boşsa `[` ile `]` arasına kaydı yapıştır. Liste doluysa önceki kaydın kapanan `},` satırından sonra, son `];` satırından önce yeni kayıt ekle.
5. Aşağıdaki örneği **kendi gerçek bilgilerin ve mevcut dosya adlarınla değiştir**. Bu örnek rehberdedir; siteye eklenmemiştir:

```ts
export const certificates: Certificate[] = [
  {
    id: 'belgem-2026',
    name: 'Gerçek sertifika adını buraya yaz',
    issuer: 'Veren kurumun adı',
    date: 'Ekim 2026',
    description: 'Bu eğitimin içeriğini ve öğrendiklerini bir veya iki cümleyle yaz.',
    file: {
      src: '/certificates/belgem.pdf',
      type: 'pdf',
      preview: {
        src: '/certificates/belgem-kapak.jpg',
        alt: 'Sertifika belgesinin kapak önizlemesi',
        width: 1200,
        height: 850,
        en: {
          alt: 'Certificate cover preview',
        },
      },
    },
    verifyUrl: 'https://example.org/verify/belge-kodu',
    en: {
      name: 'Actual certificate title',
      issuer: 'Issuing institution',
      date: 'October 2026',
      description: 'Describe the course and what you learned in one or two sentences.',
    },
  },
];
```

`verifyUrl` örneğindeki adresi gerçek kurum bağlantınla değiştir; doğrulama bağlantın yoksa **satırın tamamını kaldır**. Kurumun resmî adı İngilizcede de aynıysa `en.issuer` değerini aynı bırakabilir veya alanı kaldırabilirsin. Tarih istemiyorsan hem `date` hem `en.date` satırını kaldır. Kapak kullanmıyorsan `preview: { ... },` bloğunun tamamını kaldır. `width` ve `height` sayıları kapak dosyanın gerçek piksel boyutları olmalı; örnekteki sayıları kopyalamak zorunlu değil.

### B. JPG / PNG belge ekleme

1. Görseli `public/certificates/belgem.jpg` içine koy. PNG için uzantıyı `.png` kullan.
2. Aynı `certificates` listesine şu kaydı ekle. `file.type` JPG ve PNG için **`'image'`** olmalı; `'jpg'` veya `'png'` değil.

```ts
{
  id: 'gorsel-belgem',
  name: 'Gerçek belge adı',
  issuer: 'Gerçek kurum adı',
  description: 'Türkçe kısa açıklaman.',
  file: {
    src: '/certificates/belgem.jpg',
    type: 'image',
    preview: {
      src: '/certificates/belgem.jpg',
      alt: 'Belgenin okunabilir önizlemesi',
      width: 1200,
      height: 850,
      en: { alt: 'Readable certificate preview' },
    },
  },
  en: {
    name: 'Actual document title',
    description: 'Your short English description.',
  },
},
```

Görsel belgede `preview` yine isteğe bağlıdır. Aynı dosyayı `preview` içinde boyutlarıyla tanımlamak kartın belge oranına göre alan ayırmasını sağlar; tanımlamazsan 4/3 çerçeve içinde belgenin tamamı gösterilir. Gerçek belgeye tıklanınca büyük görsel açılır. PDF’de belge görüntüleyicisi ve ayrı sekmede açma bağlantısı bulunur; cihazın PDF desteği sınırlıysa ayrı açma bağlantısını kullan.

### C. Sıralama ve silme

- Liste başındaki kayıt sayfada önce görünür. Bir kaydın **tüm `{ ... },` bloğunu** yukarı veya aşağı taşı.
- Kaldırmak için sadece ilgili kayıt bloğunu sil. Diğer kayıtların virgüllerini koru.
- `id` her sertifikada farklı olmalı. Başlığı değiştirmek `id` değiştirmeyi gerektirmez.
- Listede hiç kayıt yoksa `[]` kalsın; ziyaretçiye sahte kart gösterilmez.
- Dosyayı klasöre koymak tek başına kart oluşturmaz; veri kaydı da gerekir. Bu site bir yönetim paneli veya kalıcı dosya yükleme sistemi içermez.

## 5. TR ve EN metinlerini doldurma

Türkçe ana içerik, kayıtların normal alanlarındadır. Yeni kayıt için en kolay yöntem, aynı kaydın içindeki `en` alanına İngilizce karşılıkları yazmaktır. Örnek proje parçası:

```ts
summary: 'Projenin Türkçe kısa açıklaması.',
contribution: 'Benim kişisel katkım.',
en: {
  title: 'English project title',
  summary: 'A short description of the project.',
  contribution: 'My individual contribution.',
  // Gerekirse problem, approach, result, status, steps ve diğer metin alanları.
},
```

Yeni deneyimde de `en: { role: 'Core Team Member', points: ['My individual contribution.'] }` kullanılabilir. `points` ve `steps` gibi listelere `en` karşılığı verirsen **bütün listeyi** çevir: liste öğeleri tek tek birleştirilmez, İngilizce liste Türkçe listenin yerini alır. `en` içinde slug, id, src, file gibi kimlik veya dosya yollarını değiştirme. İç içe proje görselinin alt yazısını o görselin kendi `en` alanında çevir.

Mevcut içeriklerin çoğunun İngilizcesi `src/data/en.json` sözlüğündedir:

```json
{
  "Türkçe metin": "English text"
}
```

Bu yalnızca sözlüğün yapısını gösterir. Mevcut JSON dosyasını bununla değiştirme; mevcut son kayıtla yeni kayıt arasına virgül koyarak ekle. JSON’da yorum ve son elemandan sonra virgül olmaz. Türkçe anahtar harf harfine eşleşmeli. Türkçe bir cümleyi değiştirirsen eski sözlük anahtarı artık eşleşmez; yeni metnin çevirisini ekle. Aynı anahtarı iki kez yazma.

Yeni projede/sertifikada `en` kullanırsan kayıt metinlerini ayrıca sözlüğe eklemen gerekmez. Menü/buton gibi genel arayüz metinlerinde sözlük kullanılır. Hakkımda için `profile.intro` / `profile.bio` metnini değiştirip sözlükte aynı metne İngilizce karşılık ekle. Eksik veya boş çeviri alanında Türkçe geri dönüş vardır; site boş kalmaz ama tam İngilizce görünüm için bu alanı doldurmalısın.

## 6. Mevcut görseller nereden geliyor?

Proje görselleri yerel `public/` dosyalarıdır; mevcut fotoğraflar haricî bir görsel sunucusuna bağlı değildir. Kaynak belgelerin kendileri özel bilgiler içerdiği için projeye konulmadı. Köken notları `CONTENT_REVIEW.md` içindedir.

| Tür                                      | Mevcut gerçek örnek                                                                       | Sayfaya nasıl bağlanıyor?                                                                |
| ---------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Rapor içinden çıkarılmış uygulama ekranı | `public/projects/sentiment/interface.png`                                                 | `content.ts` → `sentimentai` → `image.src`; `ProjectMedia` ve `MediaFrame` gösterir      |
| Rapor içinden çıkarılmış grafik          | `public/projects/sentiment/training.png`                                                  | `sentimentai.gallery` → detay sayfasının ek görselleri                                   |
| Sis raporundaki ekran                    | `public/projects/fog/dashboard.png`                                                       | `sis-kosullarinda-algilama.image`; sensör/sonuç sınırlaması yanındaki açıklamada korunur |
| Eski portfolyodan gerçek mobil arayüz    | `public/projects/micro/interface.jpg`                                                     | `mikroorganizma.image`; örnek arayüz tahmini gerçek test sonucu sayılmaz                 |
| Eski portfolyodan takım fotoğrafı        | `public/projects/teknofest/havacilik.jpg`                                                 | `teknofest.ts` → `havacilik-2025.photos`                                                 |
| Aynı fotoğrafın küçük responsive sürümü  | `public/projects/teknofest/havacilik-360.webp` ve `havacilik-640.webp`                    | Aynı kaydın `srcSet` alanı; tarayıcı ekrana uygun dosyayı seçer                          |
| Kodla çizilmiş kavramsal görsel          | `src/components/Visuals.tsx` → `ProjectVisual` ve `OrbitArt` içindeki SVG / CSS çizimleri | Projenin `visual` alanı ve `ProjectMedia`; gerçek ürün ekranı olarak sunulmaz            |
| Kodla oluşturulmuş 3D                    | `src/components/Scene.tsx`                                                                | `AboutHero` tarafından sonradan yüklenir; ağır model dosyası yok                         |
| Statik kod sahnesi                       | `src/components/CodeArt.tsx`, `CodeArtDark.tsx`                                           | Mobil / azaltılmış hareket / WebGL alternatifi, SVG olarak çizilir                       |
| Logo ve ikonlar                          | `Brand.tsx`, `Socials.tsx`, `Controls.tsx`                                                | JSX içinde SVG çizgileri; dosyadan fotoğraf yüklenmez                                    |
| Haricî bağlantı                          | `src/data/socials.ts` içindeki LinkedIn URL’si                                            | Profil bağlantısıdır, görsel kaynağı değildir                                            |

`public/social.png` paylaşım kapağı; favicon ve `public/brand/*.svg` ayrı marka dosyalarıdır. Bunlar gerçek proje ekran görüntüsü değildir. SVG çizimin kodunu düzenlemek vektörü değiştirir; gerçek fotoğrafların renkleri filtrelenmez.

**`public` ile `src` farkı:** `public/projects/ornek.jpg` dosyası kodda **`'/projects/ornek.jpg'`** olarak yazılır. Yolun başında `public` bulunmaz. `src` içine alınan bir görselde ise `import imageUrl from '../assets/ornek.jpg'` gerekir; Vite dosyayı işler ve çıktı adını değiştirir. Bu projede proje/sertifika görselleri için kullanılan yöntem **public + veri dosyasında yol** yöntemidir; yeni dosyaların için bunu sürdür. `src/components/CodeArt.tsx` import edilmesi bir fotoğraf import’u değil, SVG çizen bileşenin içeri alınmasıdır.

## 7. Mevcut proje görselini değiştirme

1. Yeni ekran görüntüsünü örneğin `public/projects/sentiment/yeni-arayuz.png` içine koy.
2. `src/data/content.ts` içinde `slug: 'sentimentai'` kaydını bul (`Ctrl+F`).
3. Bu kaydın `image` alanındaki `src`, `alt`, `width`, `height`, `caption` değerlerini değiştir. Diğer projelerin görsellerine dokunma.
4. `alt`, görseli göremeyen ziyaretçiye içeriği anlatan kısa metindir; `caption`, sayfada görünen açıklamadır. İngilizcelerini görselin `en` alanına ekle.
5. Varsa eski `srcSet` satırını güncelle veya kaldır; aksi hâlde tarayıcı eski dosyayı gösterebilir.
6. Kaydet, kartı ve `/projeler/sentimentai/` sayfasını önizle.

```ts
image: {
  src: '/projects/sentiment/yeni-arayuz.png',
  alt: 'SentimentAI uygulamasının yeni analiz ekranı',
  width: 1440,
  height: 900,
  caption: 'Güncel uygulama ekranı.',
  layout: { fit: 'contain' },
  en: {
    alt: 'The updated SentimentAI analysis screen',
    caption: 'Current application screenshot.',
  },
},
```

Boyutlar örnektir; kendi dosyanın gerçek piksel boyutlarını yaz. Dosya adını değiştirmeden üzerine yazarsan tarayıcı önbelleği eski görseli tutabilir; `Ctrl+F5` ile yenile veya yeni dosya adı kullan.

## 8. Proje detayına ek görsel koyma

1. Fotoğrafı/ekranı örneğin `public/projects/sentiment/ekran-2.jpg` içine koy.
2. `content.ts` → `sentimentai` → `gallery: [ ... ]` listesini bul.
3. Son görselin `},` satırından sonra aşağıdaki kaydı ekle. **Sadece bu nesneyi ekle; ikinci bir `gallery` alanı oluşturma.**
4. Kaydet ve proje detayını aç. `gallery` ek görselleri detayda alt alta gösterir; ana kartın ana görseli değişmez.

```ts
{
  src: '/projects/sentiment/ekran-2.jpg',
  alt: 'Analiz sonucunun ayrıntılı görünümü',
  width: 1200,
  height: 800,
  caption: 'Bu ekranın neyi gösterdiğini yaz.',
  en: {
    alt: 'Detailed analysis result',
    caption: 'Explain what this screen shows.',
  },
},
```

Kaydırmalı bir fotoğraf alanı istiyorsan projenin **`photos: [ ... ]`** alanını aynı görsel kayıtlarıyla kullanabilirsin. `ProjectMedia` öncelikle `photoGroups`, sonra `photos`, sonra `image`, sonra kavramsal görseli seçer. Dolayısıyla `photos` eklemek ana kartta ve detayın üst kısmında galeriyi gösterir; `gallery` ise detayın alt kısmındaki ayrı ek görsellerdir. Aynı amaç için iki alanı birden doldurmak gereksiz tekrar oluşturabilir.

## 9. TEKNOFEST galerisine fotoğraf ekleme

1. Dosyayı `public/projects/teknofest/havacilik-2.jpg` içine koy.
2. `src/data/teknofest.ts` dosyasını aç.
3. Doğru grubu seç: `havacilik-2025`, `iha-2025` veya `ulasim-2024`.
4. Bu grubun mevcut `photos: [ ... ]` listesinde son fotoğrafın kapanan `},` satırından sonra şu nesneyi ekle:

```ts
{
  src: '/projects/teknofest/havacilik-2.jpg',
  alt: 'Havacılıkta Yapay Zekâ takımının proje çalışması',
  width: 1200,
  height: 800,
  caption: 'Fotoğrafın gerçek bağlamını buraya yaz.',
  layout: { fit: 'contain', position: 'center' },
  en: {
    alt: 'The AI in Aviation team working on the project',
    caption: 'Describe the actual context of the photograph.',
  },
},
```

5. Kaydet. Proje sekmesindeki fotoğraf sayısı, oklar ve sayaç otomatik güncellenir; bileşene müdahale etme. Bir fotoğrafta ok/sayaç görünmez, iki ve üzerinde görünür. Üst sınır üç değildir.
6. Çok fotoğrafta iki ok ve sayaç kullanılır; gösterge sayısı yüzünden yatay alan büyümez. Otomatik oynatma yok. Klavyede sağ/sol ok, Home/End; telefonda doğal parmakla kaydırma desteklenir.

İstersen aynı fotoğrafın küçük kopyalarını oluşturup ekle:

```ts
srcSet: '/projects/teknofest/havacilik-2-640.webp 640w, /projects/teknofest/havacilik-2.jpg 1200w',
```

`640w` ve `1200w` gerçek dosya genişlikleridir. Küçük dosyaları henüz oluşturmadıysan bu satırı ekleme. `srcSet` otomatik resim üretmez. Gerçek görselleri çoğaltarak farklı fotoğraf varmış gibi göstermemelisin.

## 10. Yeni proje ve deneyim ekleme

Projeler için `src/data/content.ts` → `projects` listesinde mevcut bir kaydın **tamamını** kopyalayıp listenin içine ekle. `Project` arayüzü dosyanın üstünde zorunlu alanları gösterir. `slug` benzersiz ve sade olmalı; örneğin `yeni-projem`. Başlık, etiket/kategori, yıl/bağlam, özet, problem, kişisel katkı, yaklaşım, sonuç, mevcut durum, teknoloji listesi, adımlar ve `visual` alanlarını gerçek bilgilerinle doldur. Mevcut `visual` değerleri: `orbit`, `micro`, `platform`, `flight`, `web`, `nlp`, `fog`. Gerçek ekranın varsa `image` ekle. İçerik bulunmayan bir ekranı gerçekmiş gibi üretme.

`group` filtre grubu; mevcut uygun grubu kullan veya yeni bir grup adı ve İngilizce sözlük karşılığını ekle. Filtre listesi veriden üretilir. `selectedSlugs` ana sayfadaki seçimdir: ilk kayıt büyük, sonraki kayıtlar daha küçük kartlarda görünür. Projeyi silersen bu listeden de slug’ını kaldır. Yeni proje arşivde otomatik görünür; doğrudan URL’yi yayın çıktısında oluşturmak için `npm run build` gerekir.

Deneyimde `experience` listesine aşağıdaki biçimde kayıt ekleyebilirsin. Örnek bilgileri gerçek deneyiminle değiştir; `en` listeyi yerinde çevirebilir:

```ts
{
  date: '2 yıl',
  company: 'GDG on Campus SAMU',
  role: 'Core Team Üyesi',
  kind: 'Topluluk',
  field: 'Topluluk deneyimi',
  tech: [],
  points: ['GDG on Campus SAMU bünyesinde iki yıl boyunca Core Team üyesi olarak yer aldım.'],
  en: {
    date: '2 years',
    role: 'Core Team Member',
    kind: 'Community',
    field: 'Community experience',
    points: ['I was a Core Team member at GDG on Campus SAMU for two years.'],
  },
},
```

Bu GDG kaydı **zaten sitede var**; ikinci kez ekleme. Kendi görevlerini doldurmak için mevcut kaydın `points` alanına gerçek katkı maddeleri ekle. Kesin tarih bilinmiyorsa tarih tahmini yapma.

Sosyal hesaplarda `src/data/socials.ts` içindeki tam `https://...` adresini değiştir. `null` hesap gösterilmez; `'#'` yazma. E-posta `profile.email` üzerinden görünür metin ve `mailto:` bağlantılarında kullanılır; gerçek gönderim cihazın e-posta uygulamasına bağlıdır.

## 11. Dosya adları, oran ve performans

- `yeni-sertifika.jpg`, `havacilik-2.jpg` gibi küçük harf, kısa çizgi ve ASCII kullan. Boşluk, `İ`, `ş`, `ğ`, `ç`, `ö`, `ü` kullanmamak dosya yolu hatalarını azaltır.
- Dizin ve uzantı birebir aynı olmalı: `foto.JPG` ile `foto.jpg` yayın sunucusunda farklı olabilir.
- Ekran görüntülerini varsayılan `contain` ile tamamını göster; metni kesmek için `cover` kullanma. `contain` boşluk bırakabilir ama resmi bozmaz.
- Takım fotoğraflarında yüzleri koru. `cover` yalnızca kırpılmaya uygun fotoğrafta ve odak noktası kontrol edilerek kullanılmalı.
- Kart ana görüntüleri için yaklaşık 1200–1600 px genişlik çoğunlukla yeterlidir. Belgelerde yazının okunması için yaklaşık 1400–2000 px uzun kenar düşünülebilir; kaynak küçükse yapay büyütme ayrıntı kazandırmaz.
- Fotoğrafta çoğu kez 150–400 KB, ekran/belgede okunabilirliğe göre 300–800 KB hedeflenebilir. Bunlar zorunlu limit değil; netliği bozma. PDF’yi mümkünse birkaç MB altında tut ve belge üzerindeki özel bilgileri kontrol et.
- JPEG fotoğraf, PNG keskin metin/şeffaflık, WebP daha küçük alternatifler için uygundur. Bu proje sertifika kayıtlarında JPG/PNG/PDF’yi destekler.
- Gerçek `width` / `height` alanları yüklenmeden doğru oranla alan ayırmaya yardım eder. Galeri tüm fotoğraflar için tek, sabit bir çerçeve oranı kullanır; farklı oranlı fotoğraf `contain` ile sığar.
- İstersen görselde `layout: {fit:'contain', ratio:1.5, cardRatio:1.3333, position:'center'}` kullan. `ratio` detay, `cardRatio` kart oranıdır. Dosyayı esnetmek yerine çerçeveyi düzenler. Galeride `PhotoGroup.ratio` / `cardRatio` koleksiyonun ortak çerçevesini belirler.

## 12. Canlı site ne zaman güncellenir?

`Ctrl+S`, `npm run dev`, `npm run build` ve `npm run preview` **canlı siteyi otomatik güncellemez**. Bunlar bilgisayarındaki kaynak/önizleme/çıktıyı günceller. Bu sürüm de yayımlanmadan kaydedilir.

Bu projenin mevcut yayını **Sites** ile yönetilir. Yerel bilgisayardaki `dist` klasörü kendiliğinden Sites’a yüklenmez. Güncel kaynakları ZIP ile paylaşarak aynı site üzerinde güncellemeyi ve yayımlamayı isteyebilirsin. Yayın adımları: güncel kaynak Sites deposuna aktarılır, derlenip paketlenir, yeni sürüm kaydedilir, ardından o sürüm aynı siteye yayımlanır. Yalnızca sürüm kaydetmek yayın değildir. Yeni bir site açmaya veya site kimliğini değiştirmeye gerek yok. Yetkilendirme bilgileri projeye gömülmez.

Başka bir barındırma servisine taşımayı seçersen `dist/` çıktısının o servise yüklenmesi ayrıca gerekir; bu, mevcut Sites yayınından farklı bir işlemdir.

## 13. Sık hatalar

| Belirti                                     | Kontrol ve çözüm                                                                                                                                                            |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Görsel görünmüyor                           | Dosya gerçekten var mı? `public/certificates/a.jpg` için kodda `/certificates/a.jpg` yaz. Büyük/küçük harfi ve uzantıyı kontrol et. Yerel sunucuda bu URL’yi doğrudan aç.   |
| `public/...` yazdım, açılmıyor              | Veri yolundan `public` kelimesini çıkar; yol `/` ile başlasın. Windows `C:\...` yolu veya ters eğik çizgi kullanma.                                                         |
| Sertifika klasörde ama kart yok             | Dosyayı koyduktan sonra `certificates` listesine veri kaydı da eklenmeli.                                                                                                   |
| Yeni fotoğraf yerine eski fotoğraf          | Eski `srcSet` satırını güncelle/kaldır; `Ctrl+F5` ile yenile; doğru klasörün sunucusunu aç.                                                                                 |
| Kırmızı hata / eksik virgül                 | Her alan arasında virgül, her kayıt sonunda `},` olmalı. `{}` ve `[]` eşleşmeli. `npm run build` hata dosyasını ve satırını gösterir. Prettier bozuk sözdizimini düzeltmez. |
| Tırnak yüzünden hata                        | Tek tırnaklı metinde `Türkiye'nin` yazmak tırnağı kapatır; çift tırnak kullan: `"Türkiye'nin"`.                                                                             |
| İngilizce açıklama Türkçe görünüyor         | `en.description` eksik/boş olabilir veya sözlük anahtarı yeni Türkçe metinle eşleşmiyordur. Çeviriyi ekle. Bu güvenli Türkçe geri dönüştür.                                 |
| İngilizce liste öğeleri eksik               | `en.points` / `en.steps` tüm listeyi değiştirir; bütün maddeleri çevir.                                                                                                     |
| PDF önizlemesi kartta resim değil           | `preview` verilmediyse sade PDF alanı beklenen davranıştır. Gerçek JPG/PNG kapağı ekle veya bu görünümü koru.                                                               |
| PDF açılmıyor                               | `type:'pdf'`, gerçek `.pdf` dosyası ve doğru yol kullan. Cihazın PDF görüntüleme desteği için ayrı açma bağlantısını dene.                                                  |
| `vite is not recognized` / paket bulunamadı | `package.json` olan klasörde `npm install` çalıştır, sonra `npm run dev`.                                                                                                   |
| Yeni proje URL’si yayında bulunmuyor        | Yeniden `npm run build` ve ardından yeni sürümün yayınlanması gerekir. Eski yayın yeni dosyayı içermez.                                                                     |
| Açtığım site eski sürüm                     | Eski terminali durdur; yeni klasörde başlat; terminaldeki doğru portu aç. Bağımsız HTML eskiyse yeniden üretilmesi gerekir.                                                 |
| Format on save çalışmıyor                   | VS Code Prettier eklentisini kur; proje klasörünü aç. Terminalden `npm run format` her zaman kullanılabilir.                                                                |

## 14. Güvenli düzenleme alışkanlığı ve kontrol sınırı

Her büyük değişiklikten önce klasörün bir kopyasını al veya Git commit oluştur. Bu düzenleme öncesindeki çalışan sürüm Sites **v6**, commit `aed5bc606715499f9ff56b28dbade12a18e41bb2` olarak korunur. Yerel Git etiketi: `before-readability-v7`. ZIP yedeği de ayrı teslim edilir.

Her değişiklikte önce tek bir kayıt düzenle; iki dil ve iki temada bak. Dar ekranlarda 320, 375, 390, 430 ve 768 px genişlikleri, menü, galeri, sertifika açma/kapatma, klavye odağı ve yakınlaştırmayı tarayıcı geliştirici araçlarıyla dene. Metin ve kontrol sınırlarını görmek için hem yatay hem dikey kullanımda incele.

Bu ortamda desteklenen tarayıcı otomasyonu bulunmadığından gerçek cihaz dokunması, ekran görüntüsü, piksel taşması, PDF görüntüleyicisi ve WebGL görsel sonucu otomatik doğrulanmış gibi sunulmaz. Üretim derlemesi ve içerik/galeri/dil/tema render kontrolleri ayrı yapılır; görsel kabul için kendi tarayıcında kontrol etmelisin.

### Bu düzenlemede yapılan doğrulama

TypeScript/Vite üretim derlemesi; yedi proje URL’si; 0/1/3/8/25 görselli galeri render durumları; bağımsız TEKNOFEST grupları; belge görseli/PDF test kayıtları; dört dil/tema içerik kontrolü ve biçimlendirme denetimi çalıştırıldı. Beş CSS dosyasının önceki sürümle derlenmiş kuralları eşdeğer; gerçek fotoğraflar ve çeviri sözlüğü aynı kaldı. 3D, galeri, görsel çerçevesi ve dil/tema kontrol kaynakları biçimlendirme dışında değişmedi. Bu kontroller gerçek tarayıcı/ekran görüntüsü doğrulamasının yerine geçmez.
