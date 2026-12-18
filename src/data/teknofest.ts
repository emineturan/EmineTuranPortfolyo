import type { PhotoGroup } from './content';

// İlgili yarışmanın photos dizisine yeni kayıt ekleyin; fotoğraf sayısında üst sınır yoktur.
// Dosyalar public/projects/teknofest/ klasöründe; yollarda public/ yazılmaz.
export const teknofestPhotoGroups: PhotoGroup[] = [
  {
    id: 'havacilik-2025',
    title: 'Havacılıkta Yapay Zekâ · 2025',
    photos: [
      {
        src: '/projects/teknofest/havacilik.jpg',
        srcSet:
          '/projects/teknofest/havacilik-360.webp 360w, /projects/teknofest/havacilik-640.webp 640w, /projects/teknofest/havacilik.jpg 960w',
        alt: 'TEKNOFEST 2025 Havacılıkta Yapay Zekâ takım fotoğrafı',
        width: 960,
        height: 720,
        caption:
          'Portfolyoda 2025 Havacılıkta Yapay Zekâ bölümünde yer alan takım fotoğrafı.',
      },
    ],
  },
  {
    id: 'iha-2025',
    title: 'Savaşan İHA · 2025',
    photos: [
      {
        src: '/projects/teknofest/iha.jpg',
        srcSet:
          '/projects/teknofest/iha-360.webp 360w, /projects/teknofest/iha-640.webp 640w, /projects/teknofest/iha.jpg 960w',
        alt: 'Portfolyodaki TEKNOFEST 2025 Savaşan İHA takım fotoğrafı',
        width: 960,
        height: 720,
        caption: 'Eski portfolyodan TEKNOFEST 2025 Savaşan İHA takım fotoğrafı.',
      },
    ],
  },
  {
    id: 'ulasim-2024',
    title: 'Ulaşımda Yapay Zekâ · 2024',
    photos: [
      {
        src: '/projects/teknofest/ulasim.jpg',
        srcSet:
          '/projects/teknofest/ulasim-360.webp 360w, /projects/teknofest/ulasim-640.webp 640w, /projects/teknofest/ulasim.jpg 720w',
        alt: 'TEKNOFEST 2024 Ulaşımda Yapay Zekâ takım fotoğrafı',
        width: 720,
        height: 960,
        caption:
          'Portfolyoda 2024 Ulaşımda Yapay Zekâ bölümünde yer alan takım fotoğrafı.',
      },
    ],
  },
];
