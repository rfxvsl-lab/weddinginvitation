import type { Metadata, Viewport } from 'next';
import { Great_Vibes, Jost, Playfair_Display } from 'next/font/google';
import Invitation from './Invitation';

/**
 * Undangan khusus Akhmad & Merinda — akad 28 Desember 2026 (Batu),
 * resepsi 29 Desember 2026 (Lowokwaru, Malang). Route statis.
 * Cover The Wedding Reception + tanggal resepsi besar (permintaan pemilik 18 Des 2026).
 * Nama tamu: /akhmad-merinda?to=Nama+Tamu — diedit sendiri oleh pengundang.
 * RSVP & ucapan lewat /api/custom-pages/akhmad-merinda/rsvp.
 */

const display = Playfair_Display({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--am-display', display: 'swap' });
const script = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--am-script', display: 'swap' });
const sans = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--am-sans', display: 'swap' });

const TITLE = 'The Wedding Reception of Akhmad & Merinda';
const DESC = 'Undangan resepsi pernikahan Akhmad Nur Rochman & Merinda Safa Altafania — Selasa, 29 Desember 2026, Lowokwaru, Malang.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: 'website',
    images: [{ url: '/assets/akhmad-merinda/og.svg', width: 1200, height: 630, alt: 'Akhmad dan Merinda dengan buket mawar merah' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['/assets/akhmad-merinda/og.svg'] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  minimumScale: 1,
  userScalable: false,
  themeColor: '#12241a',
};

function guestFrom(raw: string | string[] | undefined) {
  const v = Array.isArray(raw) ? raw[0] : raw;
  if (!v) return '';
  return v
    .replace(/\+/g, ' ')
    .replace(/[<>{}\u0000-\u001F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);
}

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const guest = guestFrom(sp.to);
  return (
    <div className={`${display.variable} ${script.variable} ${sans.variable}`}>
      <link rel="preload" as="image" href="/assets/akhmad-merinda/frame-720.svg" media="(max-width: 899px)" />
      <Invitation guest={guest} />
    </div>
  );
}
