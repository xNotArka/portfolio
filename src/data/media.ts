import type { ImageMetadata } from 'astro';
import cfdPortraitImg from '../assets/media/cfd-portrait.jpg';
import ferryCrossingImg from '../assets/media/ferry-crossing.jpg';
import turfCandidImg from '../assets/media/turf-candid.jpg';
import ungasanCliffImg from '../assets/media/ungasan-cliff.jpg';
import natyaSignageImg from '../assets/media/natya-signage.jpg';

export type PhotoWork = {
  id: string;
  index: string;
  image: ImageMetadata;
  orientation: 'portrait' | 'landscape';
  title: { en: string; id: string };
  caption: { en: string; id: string };
  location: { en: string; id: string };
  alt: { en: string; id: string };
  exif: {
    camera: string;
    lens: string;
    focalLength: string;
    aperture: string;
    shutter: string;
    iso: number;
    date: string;
    software?: string;
  };
};

export type VideoWork = {
  id: string;
  index: string;
  src: string;
  poster: string;
  aspect: '9/16' | '16/9';
  uploadDate: string;
  duration: string;
  title: { en: string; id: string };
  category: { en: string; id: string };
  summary: { en: string; id: string };
  specs: string;
  tools: string[];
};

export const photos: PhotoWork[] = [
  {
    id: 'cfd-portrait',
    index: '01',
    image: cfdPortraitImg,
    orientation: 'portrait',
    title: { en: 'Car Free Day Portrait', id: 'Potret Car Free Day' },
    caption: {
      en: 'Street portrait captured during morning Car Free Day and graded in Adobe Lightroom.',
      id: 'Potret jalanan saat Car Free Day pagi dengan color grading di Adobe Lightroom.',
    },
    location: { en: 'Car Free Day Street Session', id: 'Sesi Jalanan Car Free Day' },
    alt: {
      en: 'Portrait of a smiling young woman holding a clear floral umbrella during Car Free Day',
      id: 'Potret seorang wanita tersenyum memegang payung bening bermotif bunga saat Car Free Day',
    },
    exif: {
      camera: 'Canon EOS R50',
      lens: 'RF-S 18-45mm F4.5-6.3 IS STM',
      focalLength: '25mm',
      aperture: 'f/5.6',
      shutter: '1/100s',
      iso: 100,
      date: '2026-10-25',
      software: 'Adobe Lightroom',
    },
  },
  {
    id: 'ferry-crossing',
    index: '02',
    image: ferryCrossingImg,
    orientation: 'landscape',
    title: { en: 'Ferry Crossing - KMP Samudera Perkasa 1', id: 'Penyeberangan Feri - KMP Samudera Perkasa 1' },
    caption: {
      en: 'Open-water maritime study at 45mm balancing overcast sky tones and deep sea contrast.',
      id: 'Studi maritim perairan terbuka di 45mm yang menyeimbangkan langit mendung dan kontras laut.',
    },
    location: { en: 'Bali Strait Crossing', id: 'Selat Bali' },
    alt: {
      en: 'Passenger ferry KMP Samudera Perkasa 1 sailing across dark blue ocean under overcast clouds',
      id: 'Kapal feri KMP Samudera Perkasa 1 berlayar melintasi laut biru tua di bawah langit berawan',
    },
    exif: {
      camera: 'Canon EOS R50',
      lens: 'RF-S 18-45mm F4.5-6.3 IS STM',
      focalLength: '45mm',
      aperture: 'f/6.3',
      shutter: '1/160s',
      iso: 400,
      date: '2026-09-09',
    },
  },
  {
    id: 'ungasan-cliff',
    index: '03',
    image: ungasanCliffImg,
    orientation: 'portrait',
    title: { en: 'Ungasan Cliff & Coastal Statue', id: 'Tebing & Patung Pesisir Ungasan' },
    caption: {
      en: 'High-noon coastal framing contrasting limestone cliff texture against clear Bali skies.',
      id: 'Komposisi pesisir siang hari yang memadukan tekstur tebing kapur dan langit biru Bali.',
    },
    location: { en: 'Ungasan, Bali', id: 'Ungasan, Bali' },
    alt: {
      en: 'White coastal sculpture standing beneath rugged limestone cliffs and palm trees in Ungasan, Bali',
      id: 'Patung putih pesisir di bawah tebing kapur dan deretan pohon palem di Ungasan, Bali',
    },
    exif: {
      camera: 'Canon EOS R50',
      lens: 'RF-S 18-45mm F4.5-6.3 IS STM',
      focalLength: '35mm',
      aperture: 'f/9.0',
      shutter: '1/320s',
      iso: 100,
      date: '2026-09-10',
    },
  },
  {
    id: 'turf-candid',
    index: '04',
    image: turfCandidImg,
    orientation: 'portrait',
    title: { en: 'Turf High-Angle Candid', id: 'Candid Sudut Atas di Lapangan Hijau' },
    caption: {
      en: 'Elevated candid perspective using green turf as clean negative space around three subjects.',
      id: 'Perspektif candid dari sudut tinggi memanfaatkan hamparan hijau sebagai ruang negatif bersih.',
    },
    location: { en: 'Bali Trip Documentation', id: 'Dokumentasi Perjalanan Bali' },
    alt: {
      en: 'High-angle candid photograph of three friends standing together on vibrant green turf',
      id: 'Foto candid sudut atas tiga orang berdiri bersama di atas hamparan rumput hijau',
    },
    exif: {
      camera: 'Canon EOS R50',
      lens: 'RF-S 18-45mm F4.5-6.3 IS STM',
      focalLength: '38mm',
      aperture: 'f/6.3',
      shutter: '1/125s',
      iso: 250,
      date: '2026-09-09',
    },
  },
  {
    id: 'natya-signage',
    index: '05',
    image: natyaSignageImg,
    orientation: 'portrait',
    title: { en: 'Natya Hotel & Resort Signage', id: 'Detail Papan Kayu Natya Hotel & Resort' },
    caption: {
      en: 'Architectural detail study pairing natural timber grain, dappled sunlight, and tropical foliage.',
      id: 'Studi detail arsitektur yang memadukan tekstur kayu alami, cahaya matahari pagi, dan dedaunan tropis.',
    },
    location: { en: 'Natya Hotel & Resort, Bali', id: 'Natya Hotel & Resort, Bali' },
    alt: {
      en: 'Carved wooden Natya Hotel & Resort sign framed by tropical leaves and slatted wood facade',
      id: 'Papan kayu ukir Natya Hotel & Resort di antara dedaunan tropis dan fasad bilah kayu',
    },
    exif: {
      camera: 'Canon EOS R50',
      lens: 'RF-S 18-45mm F4.5-6.3 IS STM',
      focalLength: '39mm',
      aperture: 'f/6.3',
      shutter: '1/160s',
      iso: 125,
      date: '2026-09-11',
    },
  },
];

export const videos: VideoWork[] = [
  {
    id: 'tinzzstore-reel',
    index: '01',
    src: '/media/tinzzstore-reel.mp4',
    poster: '/media/tinzzstore-poster.webp',
    aspect: '9/16',
    uploadDate: '2026-11-19T11:37:25+07:00',
    duration: 'PT24S',
    title: { en: 'Tinzstore Promotional Reel', id: 'Reel Promosi Tinzstore' },
    category: { en: 'Short-Form Editing · 9:16 Vertical', id: 'Editing Short-Form · Vertikal 9:16' },
    summary: {
      en: 'Vertical 60fps promo cut blending gameplay footage, live web interface capture, and synchronized kinetic captions.',
      id: 'Editan promosi vertikal 60fps yang memadukan cuplikan gameplay, rekaman antarmuka web, dan takarir kinetik.',
    },
    specs: '9:16 · 60fps · 24s · Premiere Pro',
    tools: ['Adobe Premiere Pro', 'Kinetic Captions', 'UI Capture', '60fps Cut'],
  },
  {
    id: 'carnival-doc',
    index: '02',
    src: '/media/carnival-doc.mp4',
    poster: '/media/carnival-poster.webp',
    aspect: '16/9',
    uploadDate: '2026-08-20T16:52:35+07:00',
    duration: 'PT39S',
    title: {
      en: '81st Independence Carnival - SMK MUH 04 SKJ',
      id: 'Dokumentasi Karnaval Kemerdekaan ke-81 - SMK MUH 04 SKJ',
    },
    category: { en: 'Event Videography & Color · 16:9', id: 'Videografi Acara & Color · 16:9' },
    summary: {
      en: '50fps street parade documentation following marching band performers and carnival floats with cohesive color grading.',
      id: 'Dokumentasi pawai jalanan 50fps yang merekam aksi marching band dan parade karnaval dengan color grading terpadu.',
    },
    specs: '16:9 · 50fps · 39s · Premiere Pro',
    tools: ['Event Coverage', 'Adobe Premiere Pro', 'Color Grading', '50fps Timeline'],
  },
];
