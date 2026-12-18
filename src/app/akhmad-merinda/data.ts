/**
 * Data undangan Akhmad & Merinda — dari data pemilik 18 Desember 2026.
 * Cover: The Wedding Reception, tanggal resepsi besar (29.12.26) — permintaan
 * pemilik 18 Des 2026, menggantikan cover tanpa tanggal. Nama tamu via ?to=.
 * Tanpa amplop digital, tanpa daftar turut mengundang.
 * Musik: The Way You Look At Me — Nyoman Paul & Andi Rianto.
 */

export const PAGE_KEY = 'akhmad-merinda';

export const COUPLE = {
  groom: {
    full: 'Akhmad Nur Rochman',
    nick: 'Akhmad',
    parents: 'Putra dari Alm. Bapak Sugianto & Ibu Purniati',
  },
  bride: {
    full: 'Merinda Safa Altafania',
    nick: 'Merinda',
    parents: 'Putri dari Bapak M. Adi Susetyo & Almh. Ibu Sri Liswati',
  },
  monogram: ['A', 'M'] as const,
  title: 'The Wedding of Akhmad & Merinda',
};

/** Target hitung mundur: resepsi, Selasa 29 Desember 2026 (jam bebas, ke awal hari) */
export const COUNTDOWN_ISO = '2026-12-29T00:00:00+07:00';

export interface EventInfo {
  id: 'akad' | 'resepsi';
  name: string;
  day: string;
  dateNum: string;
  monthYear: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
  calStart: string;
  calEnd: string;
  photo: string;
}

export const EVENTS: EventInfo[] = [
  {
    id: 'akad',
    name: 'Akad Nikah',
    day: 'Senin',
    dateNum: '28',
    monthYear: 'Desember 2026',
    time: '09.00 WIB',
    venue: 'Kediaman Mempelai Putri',
    address: 'Jl. Bukit Berbunga No. 197, RT/RW 01/07, Sidomulyo, Batu',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jl.+Bukit+Berbunga+No.+197+RT+01+RW+07+Sidomulyo+Batu',
    calStart: '20261228T090000',
    calEnd: '20261228T110000',
    photo: 'akad',
  },
  {
    id: 'resepsi',
    name: 'Resepsi',
    day: 'Selasa',
    dateNum: '29',
    monthYear: 'Desember 2026',
    time: 'Bebas',
    venue: 'Kediaman Mempelai Pria',
    address: 'Jl. Sudimoro No. 07, RT 01/RW 06, Lowokwaru, Malang',
    // Link pin asli dari pemilik — lokasi resepsi, wajib akurat.
    mapsUrl: 'https://maps.app.goo.gl/9r4oj3DqiTNDu2DA8',
    calStart: '20261229T090000',
    calEnd: '20261229T150000',
    photo: 'resepsi',
  },
];

export function calendarUrl(e: EventInfo) {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${e.name} Akhmad & Merinda`,
    dates: `${e.calStart}/${e.calEnd}`,
    ctz: 'Asia/Jakarta',
    details: `${e.name} — ${e.day}, ${e.dateNum} ${e.monthYear}, pukul ${e.time}.\nThe Wedding of Akhmad & Merinda`,
    location: `${e.venue}, ${e.address}`,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

export const TEXT = {
  salam: 'Assalamualaikum Warahmatullahi Wabarakatuh',
  pembuka:
    'Maha Suci Allah SWT yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah, semoga ridho-Mu tercurah mengiringi pernikahan kami:',
  arRuum:
    'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.',
  arRuumSrc: 'QS. Ar-Rum : 21',
  kehormatan:
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.',
  penutup: 'Wassalamu’alaikum Warahmatullahi Wabarakatuh',
  berbahagia: 'Kami yang berbahagia,',
  keluarga: [
    'Kel. Alm. Bapak Sugianto & Ibu Purniati',
    'Kel. Bapak M. Adi Susetyo & Almh. Ibu Sri Liswati',
  ],
  maafNama: 'Mohon maaf apabila ada kesalahan dalam penulisan nama & gelar',
  kepada: 'Kepada Yth. Bapak/Ibu/Saudara/i',
};

/** Musik latar undangan. */
export const MUSIC_TITLE = 'The Way You Look At Me — Nyoman Paul & Andi Rianto';
/** Audio AAC dibungkus base64 teks 4 bagian (jalur push hanya menerima teks). */
export const MUSIC_PARTS = [0, 1, 2, 3].map((i) => `/assets/akhmad-merinda/music-${i}.b64.txt`);

// Foto dibungkus SVG (data URI WebP di dalamnya) karena jalur push yang tersedia
// hanya menerima file teks. Ganti ke .webp asli bila akses push biner sudah ada.
const A = '/assets/akhmad-merinda';
export const img = (id: string, big = false) => `${A}/${id}-${big ? 1200 : 720}.svg`;
export const srcSet = (id: string) => `${A}/${id}-720.svg 720w, ${A}/${id}-1200.svg 1200w`;
export const gImg = (id: string, big = false) => `${A}/${id}-${big ? 760 : 400}.svg`;

export const GALLERY: { id: string; alt: string }[] = [
  { id: 'g01', alt: 'Merinda bersandar di pohon pinus' },
  { id: 'g02', alt: 'Akhmad dan Merinda berhadapan saat matahari terbenam' },
  { id: 'g03', alt: 'Akhmad dan Merinda berdiri membelakangi satu sama lain' },
  { id: 'g04', alt: 'Akhmad melempar buket mawar merah ke Merinda' },
  { id: 'g05', alt: 'Akhmad dan Merinda berbaring di rumput' },
  { id: 'g06', alt: 'Akhmad dan Merinda berjalan di bawah payung malam hari' },
  { id: 'g07', alt: 'Akhmad dan Merinda menari di jalan malam' },
  { id: 'g08', alt: 'Potret hitam putih Akhmad dan Merinda' },
  { id: 'g09', alt: 'Akhmad dan Merinda di kafe' },
  { id: 'g10', alt: 'Tangan Akhmad dan Merinda saling meraih di jalan malam' },
  { id: 'g11', alt: 'Akhmad dan Merinda bersandar di sofa kafe' },
  { id: 'g12', alt: 'Merinda mengintip dari balik dinding, Akhmad tersenyum' },
];
