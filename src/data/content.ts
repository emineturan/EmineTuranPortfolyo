import { teknofestPhotoGroups } from './teknofest';
export interface ProjectImage {
  en?: Partial<ProjectImage>;
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
  srcSet?: string;
  layout?: {
    fit?: 'contain' | 'cover';
    position?: string;
    ratio?: number;
    cardRatio?: number;
  };
}
export interface PhotoGroup {
  en?: Partial<PhotoGroup>;
  id: string;
  title: string;
  photos: ProjectImage[];
  ratio?: number;
  cardRatio?: number;
}
export interface Project {
  en?: Partial<Project>;
  slug: string;
  title: string;
  label: string;
  category: string;
  year: string;
  summary: string;
  problem: string;
  contribution: string;
  approach: string;
  result: string;
  status: string;
  tech: string[];
  visual: 'orbit' | 'micro' | 'platform' | 'flight' | 'web' | 'nlp' | 'fog';
  steps: string[];
  group?: string;
  fullTitle?: string;
  image?: ProjectImage;
  gallery?: ProjectImage[];
  photos?: ProjectImage[];
  photoGroups?: PhotoGroup[];
  metrics?: { value: string; label: string }[];
  imageNote?: string;
}
export const profile = {
  bio: 'Samsun Üniversitesi Yazılım Mühendisliği mezunuyum. Güvenilirliği, sürdürülebilirliği ve mühendislik etiğini önemsiyorum.',
  name: 'Emine Turan',
  role: 'Yazılım Mühendisi',
  email: 'emineeturann06@gmail.com',
  intro:
    'Yapay zekâ, simülasyon ve kullanıcıya dokunan yazılım çözümleri üzerinde çalışıyorum. Karmaşık verileri anlaşılır deneyimlere dönüştürmeye odaklanıyorum.',
};
// Projeler: yeni kaydı bu diziye ekleyin. Ana sayfa seçimi aşağıdaki selectedSlugs listesindedir.
export const projects: Project[] = [
  {
    slug: 'sentimentai',
    title: 'SentimentAI',
    label: 'DOĞAL DİL İŞLEME',
    category: 'Film yorumu duygu analizi',
    group: 'Yapay zekâ',
    year: 'Proje raporu',
    summary:
      'İngilizce film yorumlarını pozitif veya negatif olarak sınıflandıran BiLSTM modeli ve Flask web uygulaması.',
    problem:
      'Film yorumlarında ifade edilen duyguyu otomatik olarak sınıflandırmak. Çalışma, İngilizce IMDB yorumları üzerinde pozitif/negatif ikili metin sınıflandırmasını ele alıyor.',
    contribution:
      'Projede metin ön işleme, BiLSTM modelinin eğitimi ve değerlendirilmesi ile modelin Flask tabanlı web arayüzüne aktarılmasını birlikte ele aldım. Proje raporu, bu uçtan uca NLP çalışmasını ve değerlendirme çıktılarımı belgeliyor.',
    approach:
      'IMDB veri kümesindeki 25.000 eğitim ve 25.000 test yorumu kullanıldı. HTML ve noktalama temizliği, küçük harfe dönüştürme, Keras Tokenizer ve 200 token uzunluğuna padding uygulandı. Embedding, SpatialDropout1D, çift yönlü LSTM, Dropout ve sigmoid çıkış katmanı bir araya getirildi; Flask arayüzü ile yorum analizi sunuldu.',
    result:
      'Raporda belirtilen IMDB test sonuçları: %84,38 test doğruluğu ve 0,8437 Macro F1. Her iki sınıfta 12.500 test örneği bulunuyor. Bu metrikler, rapordaki İngilizce IMDB test kümesine aittir; başka diller veya metin türleri için aynı başarıyı garanti etmez.',
    status:
      'Raporla belgelenmiş model ve web uygulaması. Güncel canlı demo veya kaynak kod bağlantısı sağlanmadı.',
    tech: ['Python', 'TensorFlow / Keras', 'BiLSTM', 'Flask'],
    visual: 'nlp',
    steps: ['Metin temizleme', 'Tokenizasyon', 'BiLSTM sınıflandırma', 'Flask arayüzü'],
    image: {
      src: '/projects/sentiment/interface.png',
      alt: 'SentimentAI Flask uygulamasının gerçek yorum analizi arayüzü',
      width: 1139,
      height: 575,
      caption:
        'Proje raporundan gerçek uygulama arayüzü. Ekrandaki örnek tahmin, test doğruluğu değildir.',
    },
    metrics: [
      { value: '%84,38', label: 'Test doğruluğu' },
      { value: '0,8437', label: 'Macro F1' },
      { value: '25.000', label: 'Eğitim yorumu' },
      { value: '25.000', label: 'Test yorumu' },
    ],
    gallery: [
      {
        src: '/projects/sentiment/training.png',
        alt: 'SentimentAI eğitim ve doğrulama accuracy/loss eğrileri',
        width: 871,
        height: 324,
        caption: 'Rapordaki epoch bazlı eğitim ve doğrulama eğrileri.',
      },
      {
        src: '/projects/sentiment/confusion.png',
        alt: 'IMDB test kümesi karmaşıklık matrisi',
        width: 781,
        height: 310,
        caption:
          'Raporda belirtilen IMDB test değerlendirmesi: sayısal ve yüzdesel karmaşıklık matrisi.',
      },
      {
        src: '/projects/sentiment/roc.png',
        alt: 'SentimentAI ROC ve Precision-Recall eğrileri',
        width: 945,
        height: 335,
        caption: 'Rapordaki ROC ve Precision-Recall değerlendirme çıktıları.',
      },
      {
        src: '/projects/sentiment/metrics.png',
        alt: 'SentimentAI sınıf bazlı ve genel metrik karşılaştırmaları',
        width: 953,
        height: 334,
        caption: 'Raporda belirtilen sınıf bazlı ve genel değerlendirme metrikleri.',
      },
    ],
  },
  {
    slug: 'sis-kosullarinda-algilama',
    title: 'Sis altında algılama',
    fullTitle:
      'Kara Araçları İçin Hava Koşullarına Duyarlı Tehdit Algılama ve Karar Destek Sistemi: GAN Tabanlı Sensör Körleşmesi Analizi ve MiDaS Destekli Derinlik Füzyonu',
    label: 'GÖRÜNTÜ İŞLEME & KARAR DESTEK',
    category: 'Hava koşullarına duyarlı algılama',
    group: 'Yapay zekâ',
    year: 'Proje raporu',
    summary:
      'Sentetik sis, nesne tespiti, açıklanabilir yapay zekâ ve göreceli derinlik kestirimini bir araya getiren karar destek prototipi.',
    problem:
      'Sis, kamera tabanlı araç tespitinde görünürlüğü ve model performansını azaltabiliyor. Proje, bu kaybı temiz ve sentetik sisli görüntüler üzerinden inceleyerek operatöre karar desteği sunmayı amaçlıyor.',
    contribution:
      'Raporda yapay zekâ model geliştiricisi ve sistem mühendisi olarak yer alıyorum. Sentetik sis üretimi, nesne tespiti, model davranışının açıklanması ve göreceli derinlik analizini birlikte ele alan sistem çalışmasında görev aldım.',
    approach:
      'RESIDE OTS alt kümesinden yaklaşık 1.000 temiz/sisli görüntü çiftiyle Pix2Pix GAN tabanlı WeatherNet çalışması; YOLOv8 ile nesne tespiti; ByteTrack ile takip; Grad-CAM ile dikkat analizi; MiDaS_small ile tek RGB görüntüden göreceli derinlik kestirimi. Python, PyTorch, OpenCV ve NumPy bileşenleri PyQt5 kontrol panelinde bir araya getirildi.',
    result:
      'Temiz ve sentetik sisli görüntüler için tespit karşılaştırmaları, Grad-CAM dikkat haritaları, MiDaS derinlik çıktıları ve PyQt5 kontrol paneli raporlandı. Rapordaki tek deneyde gözlenen tespit kaybı bütün hava koşullarına genellenmiyor. Gerçek radar veya LiDAR kullanılmadı; MiDaS fiziksel mesafe ölçen bir sensör değildir.',
    status:
      'Sis senaryolarıyla sınırlı araştırma ve karar destek prototipi. Fiziksel sensörlerle kalibrasyon ve saha güvenliği doğrulaması yapılmış bir sistem olarak sunulmuyor. Yağmur, kar, CARLA ve radar/LiDAR entegrasyonu raporda gelecek çalışmalar arasında.',
    tech: [
      'Python',
      'PyTorch',
      'OpenCV',
      'NumPy',
      'PyQt5',
      'Pix2Pix / WeatherNet',
      'YOLOv8',
      'Grad-CAM',
      'MiDaS',
      'ByteTrack',
    ],
    visual: 'fog',
    steps: [
      'Sentetik sis üretimi',
      'Tespit & takip',
      'Açıklanabilirlik',
      'Göreceli derinlik',
    ],
    image: {
      src: '/projects/fog/dashboard.png',
      alt: 'Sis koşullarına duyarlı algılama prototipinin gerçek PyQt5 kontrol paneli',
      width: 1920,
      height: 1030,
      caption:
        'Rapordan gerçek PyQt5 paneli: temiz ve sentetik sisli kamera akışı karşılaştırması.',
    },
    imageNote:
      'Ekrandaki radar/termal ifadeleri prototipin arayüz dilidir. Bu çalışmada gerçek radar veya LiDAR kullanılmadı; MiDaS tek RGB görüntüden göreceli derinlik kestirir.',
    gallery: [
      {
        src: '/projects/fog/gradcam.jpeg',
        alt: 'Temiz ve GAN ile sisli görüntülerde Grad-CAM araç dikkat haritaları',
        width: 1059,
        height: 529,
        caption:
          'Temiz görüntü ve GAN ile üretilmiş sisli görüntü için Grad-CAM karşılaştırması.',
      },
      {
        src: '/projects/fog/depth.jpeg',
        alt: 'RGB kamera görüntüsü ve MiDaS göreceli derinlik haritası',
        width: 1034,
        height: 388,
        caption:
          'MiDaS derinlik haritası ve ROI analizi. Çıktı, kalibre edilmiş fiziksel mesafe ölçümü değildir.',
      },
    ],
  },
  {
    slug: 'umut-kres',
    title: 'Umut Kreş',
    label: 'KURUMSAL WEB SİTESİ',
    category: 'Eğitim kurumu · Rize',
    group: 'Web',
    year: 'Tarih doğrulanacak',
    summary:
      'Rize’deki Umut Kreş’in kimliğini, eğitim ortamını ve olanaklarını dijital ortamda tanıtan web sitesi.',
    problem:
      'Kreşin eğitim ortamını ve sunduğu olanakları ailelere anlaşılır bir dijital deneyimle tanıtmak.',
    contribution:
      'Umut Kreş için web sitesini geliştirdim. Tasarım yaklaşımı, sayfa düzeni ve uygulanan özelliklerin ayrıntılarını gerçek site kaynakları ve ekran görüntüleriyle tamamlayacağım.',
    approach:
      'Kurumun kimliğini ve eğitim ortamını web üzerinden anlatmaya odaklanan geliştirme çalışması. Teknoloji yığını ve uygulanan sayfalar kaynak dosyaları paylaşılınca doğrulanacak; şu aşamada tamamlanmış özellikler tahmin edilmiyor.',
    result:
      'Kullanıcı tarafından geliştirildiği belirtilen kurumsal web sitesi. Gerçek masaüstü/mobil ekran görüntüleri ve canlı bağlantı henüz sağlanmadı.',
    status:
      'Web sitesi geliştirme çalışması. Tamamlanma ve canlı yayım durumu doğrulanacak.',
    tech: [],
    visual: 'web',
    steps: ['Kurum kimliği', 'İçerik anlatısı', 'Sayfa tasarımı', 'Web geliştirme'],
  },

  {
    slug: 'yorunge-kalkani',
    title: 'Yörünge Kalkanı',
    label: 'TUA HACKATHONU',
    category: 'Uzay · Karar destek',
    year: 'Tarih doğrulanacak',
    summary:
      'Fiziksel yörünge hesaplamaları ve makine öğrenmesiyle uydu çarpışma risklerini anlamlandıran takım projesi.',
    problem:
      'Uzay enkazı, aktif uyduların yörüngelerinde çarpışma riski oluşturuyor. Yörünge Kalkanı, bu riski analiz ederek operatörün manevra kararını desteklemeyi amaçlayan bir hackathon projesi.',
    contribution:
      'Bu çalışmada takım üyesi olarak yer aldım. Kişisel görev dağılımım belgelerde ayrıntılandırılmadığı için aşağıdaki teknik çıktıların tamamı takımın ortak çalışması olarak sunulmaktadır.',
    approach:
      'Space-Track.org verileriyle SGP4 tabanlı konum hesaplamaları, Random Forest ile risk değerlendirmesi ve Cesium.js ile üç boyutlu görselleştirme bir araya getirildi. Yaklaşım, fiziksel hesaplamaları makine öğrenmesiyle destekleyen hibrit bir karar destek akışı kuruyor.',
    result:
      'CV’de; uydu konumları, enkaz bulutu ve Kessler Sendromu simülasyonunu içeren bir 3D kontrol paneli ile yön, manevra ve zaman önerileri sunan Go/No-Go kararları tanımlanıyor. Bunlar takımın proje çıktılarıdır; operasyonel kullanım veya bağımsız doğrulama bilgisi sunulmamıştır.',
    status:
      'Hackathon çalışması. Güncel geliştirme durumu ve kişisel sorumluluklar doğrulanmayı bekliyor.',
    tech: ['SGP4', 'Random Forest', 'Cesium.js', 'Space-Track'],
    visual: 'orbit',
    steps: ['Yörünge verisi', 'Fiziksel hesaplama', 'Risk analizi', '3D karar desteği'],
  },
  {
    slug: 'mikroorganizma',
    title: 'Görüntüden sınıflandırmaya',
    label: 'TÜBİTAK 2209-A',
    category: 'Derin öğrenme · Araştırma',
    year: '2209-A araştırması',
    summary:
      'Mikroskobik görüntülerden mikroorganizma tespiti ve sınıflandırılmasına yönelik derin öğrenme çalışması.',
    problem:
      'Mikroskobik görüntülerin incelenmesi ve mikroorganizmaların sınıflandırılması için görüntü işleme ve derin öğrenme tabanlı bir araştırma yaklaşımı geliştirildi.',
    contribution:
      'TÜBİTAK 2209-A projesinde yer aldım. Model, API ve mobil uygulama bileşenlerindeki kişisel görev dağılımı mevcut belgelerde ayrıntılandırılmamıştır.',
    approach:
      'Portfolyoda ConvNeXT Large modelinin Flask API ve Flutter uygulamasıyla birlikte kullanıldığı bir yapı anlatılıyor. Modelin sınıflandırma çıktısının uygulama katmanlarına aktarılması hedefleniyor.',
    result:
      'Derin öğrenme, API ve mobil erişim bileşenlerini birleştiren proje çalışması. Eski portfolyodaki doğruluk oranı; veri kümesi, test ayrımı ve ölçüm koşulları doğrulanmadığı için burada performans iddiası olarak kullanılmıyor.',
    status:
      'Araştırma projesi. Güncel aşama ve değerlendirme yöntemi doğrulanmayı bekliyor; klinik kullanım iddiası bulunmuyor.',
    tech: ['ConvNeXT Large', 'Python', 'Flask', 'Flutter'],
    visual: 'micro',
    image: {
      src: '/projects/micro/interface.jpg',
      alt: 'Mikroorganizma sınıflandırma projesinin portfolyoda yer alan gerçek Flutter arayüzü',
      width: 709,
      height: 422,
      caption:
        'Eski portfolyodan uygulama ekranı. Görseldeki doğruluk ifadesi örnek arayüz çıktısıdır; doğrulanmış test performansı veya klinik güvenilirlik olarak sunulmaz.',
    },
    steps: ['Mikroskobik görüntü', 'Derin öğrenme', 'Flask API', 'Mobil erişim'],
  },
  {
    slug: 'mezuniyet-platformu',
    title: 'Mezuniyet Platformu',
    label: 'SAMSUN ÜNİVERSİTESİ',
    category: 'Web · Veri yönetimi',
    year: 'Mart — Temmuz 2025',
    summary:
      'Mühendislik Fakültesi için mezuniyet süreçlerinin yönetilmesine yönelik web tabanlı platform.',
    problem:
      'Mühendislik Fakültesi bünyesinde mezuniyet süreçlerinin web üzerinden yönetilmesine yönelik bir platform ihtiyacı ele alındı. Ürün kapsamı için güncel CV’deki tanım esas alındı.',
    contribution:
      'Python ve Flask ile backend uygulama mantığını oluşturdum. HTML/CSS ile kullanıcı arayüzünü geliştirdim; PostgreSQL kullanarak veri yönetimi ve entegrasyon süreçlerinde görev aldım.',
    approach:
      'Flask tabanlı uygulama katmanı, HTML/CSS arayüzleri ve PostgreSQL ile ilişkisel veri kalıcılığı. Backend, arayüz ve veri yönetimini birlikte ele alan web geliştirme çalışması.',
    result:
      'Mezuniyet süreçlerine yönelik web platformu geliştirildi. Kullanıcı sayısı, kullanım ölçümleri ve canlı erişim bilgisi belgelerde yer almıyor.',
    status:
      'Mart–Temmuz 2025 dönemindeki geliştirme çalışması. Platformun güncel canlı kullanım durumu doğrulanmayı bekliyor.',
    tech: ['Python', 'Flask', 'PostgreSQL', 'HTML / CSS'],
    visual: 'platform',
    steps: ['Arayüz', 'Uygulama mantığı', 'İlişkisel veri', 'Entegrasyon'],
  },
  {
    slug: 'teknofest',
    title: 'Veri, görüntü ve uçuş',
    label: 'TEKNOFEST 2024 — 2025',
    category: 'Görüntü işleme · Takım çalışmaları',
    year: '2024 — 2025',
    summary:
      'Ulaşımda Yapay Zekâ, Havacılıkta Yapay Zekâ ve Savaşan İHA kategorilerinde finalist takım çalışmaları.',
    problem:
      'Ulaşım ve havacılık senaryolarında nesne algılama; otonom hava araçlarında görüntü akışının hazırlanması ve işlenmesi üzerine takım çalışmaları.',
    contribution:
      '2024 Ulaşımda Yapay Zekâ: veri seti oluşturma, düzenleme ve doğrulama. 2025 Havacılıkta Yapay Zekâ: veri hazırlama, yönetim, raporlama ve dokümantasyon. 2025 Savaşan İHA: kameradan görüntü alma, veri akışı ve ön işleme süreçlerine katkı.',
    approach:
      'Takımların nesne tespiti ve sınıflandırma çalışmalarını destekleyen veri hazırlama, görüntü işleme ve dokümantasyon süreçleri. Model geliştirme çalışmalarının bütünü kişisel katkım olarak sunulmuyor.',
    result:
      'SAMUAV-AI ve İKARUS-S7 takımlarıyla finalist çalışmalar. Finalistlik takım sonucudur; yarışma birinciliği veya ödül kazanımı iddiası yoktur.',
    status:
      '2024 ve 2025 yarışma çalışmaları. Sonraki geliştirme ve açık kaynak paylaşım durumu belirtilmemiştir.',
    tech: ['Veri hazırlama', 'Görüntü ön işleme', 'Nesne tespiti', 'Dokümantasyon'],
    visual: 'flight',
    photoGroups: teknofestPhotoGroups,
    steps: ['Veri hazırlama', 'Görüntü akışı', 'Ön işleme', 'Takım geliştirmesi'],
  },
];
export interface ExperienceItem {
  date: string;
  company: string;
  role: string;
  kind: string;
  field: string;
  tech: string[];
  points: string[];
  note?: string;
  en?: Partial<ExperienceItem>;
}

// Yeni deneyimi bu listeye ekleyin. points: kişisel katkı maddeleri.
export const experience: ExperienceItem[] = [
  {
    date: 'Eylül 2025 — Ocak 2026',
    company: 'Simsoft',
    role: 'Uzun Dönem Stajyer',
    kind: 'Staj',
    field: 'Simülasyon & kullanıcı arayüzü',
    tech: ['C++', 'Qt'],
    points: [
      'Araç simülasyonlarının editör ortamlarında Qt tabanlı arayüzler geliştirdim.',
      'Simülasyon dashboard’ları ve kontrol panellerinin tasarım ve geliştirmesine katkı sağladım.',
      'Kullanılabilirlik ve performans iyileştirme çalışmalarında yer aldım.',
    ],
  },
  {
    date: '2025',
    company: 'Optima Mühendislik',
    role: 'Zorunlu Yaz Stajı',
    kind: 'Staj',
    field: 'Görüntü işleme & makine öğrenmesi',
    tech: ['Python', 'OpenCV', 'TensorFlow'],
    points: [
      'Görüntü işleme ve makine öğrenmesi tabanlı uygulamalar geliştirdim.',
      'Görüntü ön işleme, özellik çıkarımı ve model eğitimi süreçlerinde yer aldım.',
      'Çözümlerin doğruluk ve performans iyileştirmelerine katkı sağladım.',
    ],
  },
  {
    date: 'Mart — Temmuz 2025',
    company: 'Samsun Üniversitesi',
    role: 'Part Time Yazılım Geliştirici',
    kind: 'Part-time',
    field: 'Web geliştirme & veri yönetimi',
    tech: ['Python', 'Flask', 'PostgreSQL', 'HTML / CSS'],
    points: [
      'Mezuniyet süreçlerine yönelik platformun backend uygulama mantığını oluşturdum.',
      'HTML ve CSS ile kullanıcı arayüzünü geliştirdim.',
      'PostgreSQL ile veri yönetimi ve entegrasyon süreçlerinde görev aldım.',
    ],
  },
  {
    date: '2024',
    company: 'Samsun Üniversitesi',
    role: 'Zorunlu Yaz Stajı',
    kind: 'Staj',
    field: 'Gömülü sistemler',
    tech: ['MSP430G2553', 'Seri haberleşme'],
    points: [
      'Mikrodenetleyici üzerinde LED kontrolü ve seri haberleşme çalışmaları yaptım.',
      'Temel donanım sürücü yazılımları geliştirdim.',
      'Gömülü sistem geliştirme ve test süreçlerinde yer aldım.',
    ],
  },
  {
    date: '2 yıl',
    company: 'GDG on Campus SAMU',
    role: 'Core Team Üyesi',
    kind: 'Topluluk',
    field: 'Topluluk deneyimi',
    tech: [],
    points: [
      'GDG on Campus SAMU bünyesinde iki yıl boyunca Core Team üyesi olarak yer aldım.',
    ],
  },
  {
    date: '2026',
    company: 'T3 Vakfı',
    role: 'Eğitmen Mentor',
    kind: 'Mentorluk',
    field: 'Teknoloji eğitimi & rehberlik',
    tech: ['Teknoloji eğitimi', 'Yapay zekâ', 'Mentorluk'],
    points: [
      'Eğitmen ve mentor bursiyeri olarak seçildim.',
      'Teknoloji ve yapay zekâ odaklı eğitim ve mentorluk süreçlerinde yer aldım.',
    ],
    note: 'CV’de 2026–Günümüz olarak belirtiliyor; devam durumu teyit edilecek.',
  },
];
export const skills = [
  {
    title: 'Yapay zekâ & görüntü işleme',
    description:
      'Veriyi hazırlamak, görüntüyü işlemek ve model çıktısını uygulamaya taşımak.',
    items: ['Python', 'OpenCV', 'TensorFlow', 'PyTorch', 'ConvNeXT'],
  },
  {
    title: 'Simülasyon & arayüz',
    description: 'Teknik sistemleri anlaşılır kontrol yüzeylerine dönüştürmek.',
    items: ['C++', 'Qt', 'Cesium.js', 'SGP4'],
  },
  {
    title: 'Web & mobil',
    description: 'Uygulama mantığını erişilebilir kullanıcı deneyimleriyle birleştirmek.',
    items: ['Flask', 'HTML / CSS', 'React Native', 'Flutter'],
  },
  {
    title: 'Veri & geliştirme araçları',
    description: 'İlişkisel veri yönetimi ve düzenli geliştirme süreçleri.',
    items: ['PostgreSQL', 'MySQL', 'SQL', 'Git'],
  },
];

// Ana sayfada sırasıyla gösterilecek proje slug değerleri (URL kimlikleri).
export const selectedSlugs = [
  'sis-kosullarinda-algilama',
  'sentimentai',
  'yorunge-kalkani',
];
export const projectGroup = (p: Project) =>
  p.group ??
  (p.visual === 'platform'
    ? 'Web'
    : p.visual === 'orbit'
      ? 'Uzay & simülasyon'
      : 'Yapay zekâ');

export const navigation = [
  { id: 'hakkimda', label: 'Hakkımda' },
  { id: 'deneyim', label: 'Deneyimler' },
  { id: 'projeler', label: 'Projeler' },
  { id: 'sertifikalar', label: 'Sertifikalarım' },
  { id: 'egitim', label: 'Eğitim & Araştırma' },
  { id: 'iletisim', label: 'İletişim' },
];
