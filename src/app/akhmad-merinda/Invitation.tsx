'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import s from './akhmad-merinda.module.css';
import { COUPLE, COUNTDOWN_ISO, EVENTS, GALLERY, MUSIC_PARTS, MUSIC_TITLE, TEXT, calendarUrl, gImg, img, srcSet } from './data';
import Wishes from './Wishes';

function useReveal(open: boolean) {
  useEffect(() => {
    if (!open) return;
    const els = document.querySelectorAll('[data-rv]');
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.setAttribute('data-in', '')),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [open]);
}

function useCountdown() {
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, sec: 0, done: false });
  useEffect(() => {
    const target = new Date(COUNTDOWN_ISO).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) return setLeft({ d: 0, h: 0, m: 0, sec: 0, done: true });
      setLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor(diff / 3600000) % 24,
        m: Math.floor(diff / 60000) % 60,
        sec: Math.floor(diff / 1000) % 60,
        done: false,
      });
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return left;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Parallax ringan: elemen [data-px] bergeser proporsional posisi scroll-nya. */
function useParallax(open: boolean) {
  useEffect(() => {
    if (!open || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-px]'));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.parentElement?.getBoundingClientRect();
        if (!r || r.bottom < 0 || r.top > vh) continue;
        const speed = parseFloat(el.dataset.px || '0.12');
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.transform = `translateY(${offset.toFixed(1)}px) scale(1.15)`;
      }
      const bar = document.getElementById('am-progress');
      if (bar) {
        const max = document.documentElement.scrollHeight - vh;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [open]);
}

export default function Invitation({ guest }: { guest: string }) {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cd = useCountdown();
  useReveal(open);
  useParallax(open);

  useEffect(() => {
    document.body.style.overflow = open && lightbox === null ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, lightbox]);

  const musicReady = useRef<Promise<string> | null>(null);

  // Unduh 4 bagian base64, gabung jadi blob audio (sekali saja).
  const loadMusic = () => {
    if (!musicReady.current) {
      musicReady.current = Promise.all(MUSIC_PARTS.map((u) => fetch(u).then((r) => r.text()))).then((parts) => {
        const bin = atob(parts.join('').replace(/\s/g, ''));
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type: 'audio/mp4' }));
      });
    }
    return musicReady.current;
  };

  const startMusic = () => {
    if (!audioRef.current) {
      const a = new Audio();
      a.loop = true;
      a.preload = 'auto';
      audioRef.current = a;
    }
    const a = audioRef.current;
    // Kunci putar dibuka dari gestur klik (penting di iOS) selagi file diunduh.
    if (!a.src) {
      a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
      a.play().catch(() => {});
    }
    loadMusic()
      .then((url) => {
        if (a.src !== url) a.src = url;
        return a.play();
      })
      .then(() => setPlaying(true))
      .catch(() => {});
  };

  const openInvitation = () => {
    setLeaving(true);
    startMusic();
    setTimeout(() => {
      setOpen(true);
      window.scrollTo(0, 0);
    }, 750);
  };

  const toggleMusic = () => {
    const a = audioRef.current;
    if (playing && a) {
      a.pause();
      setPlaying(false);
    } else {
      startMusic();
    }
  };

  const step = useCallback(
    (dir: 1 | -1) => setLightbox((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length)),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, step]);

  return (
    <main className={s.page}>
      {!open && (
        <section className={`${s.cover} ${leaving ? s.coverOut : ''}`} aria-label="Sampul undangan resepsi Akhmad dan Merinda">
          <img className={s.coverImg} src={img('cover')} srcSet={srcSet('cover')} sizes="100vw" alt="Akhmad dan Merinda dengan buket mawar merah di hutan pinus" />
          <div className={s.coverShade} />
          <div className={s.coverInner}>
            <p className={s.coverEyebrow}>
              The
              <span>Wedding Reception</span>
            </p>
            <h1 className={s.coverDate} aria-label="29 Desember 2026">
              <span>29</span>
              <span>12</span>
              <span>26</span>
            </h1>
            <p className={s.coverNames}>Akhmad &amp; Merinda</p>
            <div className={s.coverGuest}>
              <p>{TEXT.kepada}</p>
              <strong>{guest || 'Tamu Undangan'}</strong>
              <small>*Mohon maaf apabila ada kesalahan penulisan nama &amp; gelar</small>
            </div>
            <button type="button" className={s.openBtn} onClick={openInvitation}>
              Let&apos;s Open
            </button>
          </div>
        </section>
      )}

      {open && (
        <>
          <div id="am-progress" className={s.progress} aria-hidden />
          <div className={s.grain} aria-hidden />
          <button type="button" className={`${s.musicBtn} ${playing ? s.spin : ''}`} onClick={toggleMusic} aria-label={playing ? 'Matikan musik' : 'Putar musik'} title={MUSIC_TITLE}>
            ♪
          </button>

          {/* Hero */}
          <section className={s.hero}>
            <img className={s.fullImg} data-px="0.1" src={img('hero')} srcSet={srcSet('hero')} sizes="100vw" alt="Akhmad dan Merinda saling memandang dengan buket mawar merah" />
            <div className={s.heroShade} />
            <div className={s.heroInner}>
              <p className={s.eyebrow} data-rv="up">The Wedding Of</p>
              <h2 className={s.heroNames} data-rv="up">
                Akhmad <span className={s.amp}>&amp;</span> Merinda
              </h2>
              <p className={s.heroDate} data-rv="up">29 . 12 . 2026</p>
            </div>
            <span className={s.scrollHint} aria-hidden>⌄</span>
          </section>

          <div className={s.marquee} aria-hidden>
            <div className={s.marqueeTrack}>
              {Array.from({ length: 2 }).map((_, k) => (
                <span key={k}>Akhmad <i>&amp;</i> Merinda — 29.12.2026 — Akhmad <i>&amp;</i> Merinda — 29.12.2026 —&nbsp;</span>
              ))}
            </div>
          </div>

          {/* Quote */}
          <section className={s.section}>
            <p className={s.salam} data-rv="up">{TEXT.salam}</p>
            <blockquote className={s.quote} data-rv="zoom">
              <p>“{TEXT.arRuum}”</p>
              <cite>{TEXT.arRuumSrc}</cite>
            </blockquote>
            <p className={s.body} data-rv="up">{TEXT.pembuka}</p>
          </section>

          {/* Mempelai wanita */}
          <section className={s.person}>
            <img className={s.fullImg} data-px="0.12" src={img('bride')} srcSet={srcSet('bride')} sizes="100vw" alt="Merinda Safa Altafania memegang buket mawar merah" loading="lazy" />
            <div className={s.personShade} />
            <div className={s.personInner}>
              <p className={s.eyebrow} data-rv="left">01 — Mempelai Wanita</p>
              <h3 className={s.personNick} data-rv="left">{COUPLE.bride.nick}</h3>
              <p className={s.personFull} data-rv="up">{COUPLE.bride.full}</p>
              <p className={s.personParents} data-rv="up">{COUPLE.bride.parents}</p>
            </div>
          </section>

          <div className={s.ampDivider} aria-hidden>&amp;</div>

          {/* Mempelai pria */}
          <section className={s.person}>
            <img className={s.fullImg} data-px="0.12" src={img('groom')} srcSet={srcSet('groom')} sizes="100vw" alt="Akhmad Nur Rochman di bawah langit senja" loading="lazy" />
            <div className={s.personShade} />
            <div className={s.personInner}>
              <p className={s.eyebrow} data-rv="right">02 — Mempelai Pria</p>
              <h3 className={s.personNick} data-rv="right">{COUPLE.groom.nick}</h3>
              <p className={s.personFull} data-rv="up">{COUPLE.groom.full}</p>
              <p className={s.personParents} data-rv="up">{COUPLE.groom.parents}</p>
            </div>
          </section>

          {/* Foto jeda */}
          <section className={s.breakPhoto}>
            <img className={s.fullImg} data-px="0.14" src={img('break1')} srcSet={srcSet('break1')} sizes="100vw" alt="Merinda menyentuh pipi Akhmad di hutan pinus" loading="lazy" />
          </section>

          {/* Save the date */}
          <section className={s.section}>
            <p className={s.eyebrowDark} data-rv="up">Save The Date</p>
            <h3 className={s.secTitle} data-rv="up">Menghitung Hari</h3>
            <p className={s.body} data-rv="up">Selasa, 29 Desember 2026 — resepsi kami.</p>
            {cd.done ? (
              <p className={s.body} data-rv="up">Hari bahagia itu telah tiba.</p>
            ) : (
              <div className={s.countdown} data-rv="zoom" role="timer" aria-label="Hitung mundur ke resepsi">
                {[
                  [cd.d, 'Hari'],
                  [cd.h, 'Jam'],
                  [cd.m, 'Menit'],
                  [cd.sec, 'Detik'],
                ].map(([v, label]) => (
                  <div key={label as string} className={s.cdBox}>
                    <strong>{pad(v as number)}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Acara */}
          {EVENTS.map((e) => (
            <section key={e.id} className={s.event}>
              <img className={s.fullImg} data-px="0.1" src={img(e.photo)} srcSet={srcSet(e.photo)} sizes="100vw" alt="" loading="lazy" />
              <div className={s.eventShade} />
              <div className={s.eventInner}>
                <p className={s.eyebrow} data-rv="up">{e.name}</p>
                <div className={s.eventDate} data-rv="up">
                  <span>{e.day}</span>
                  <strong>{e.dateNum}</strong>
                  <span>{e.monthYear}</span>
                </div>
                <p className={s.eventTime} data-rv="up">Pukul {e.time}</p>
                <p className={s.eventVenue} data-rv="up">{e.venue}</p>
                <p className={s.eventAddr} data-rv="up">{e.address}</p>
                <div className={s.eventBtns} data-rv="up">
                  <a className={s.btnSolid} href={e.mapsUrl} target="_blank" rel="noreferrer">Lihat Lokasi</a>
                  <a className={s.btnGhost} href={calendarUrl(e)} target="_blank" rel="noreferrer">Simpan Tanggal</a>
                </div>
              </div>
            </section>
          ))}

          {/* Foto jeda 2 */}
          <section className={s.breakPhoto}>
            <img className={s.fullImg} data-px="0.14" src={img('break2')} srcSet={srcSet('break2')} sizes="100vw" alt="Akhmad menutup wajah dengan buket mawar, Merinda memandangnya" loading="lazy" />
          </section>

          {/* Galeri */}
          <section className={s.section}>
            <p className={s.eyebrowDark} data-rv="up">Our Moments</p>
            <h3 className={s.secTitle} data-rv="up">Galeri</h3>
            <div className={s.gallery}>
              {GALLERY.map((g, i) => (
                <button key={g.id} type="button" className={s.gItem} onClick={() => setLightbox(i)} aria-label={`Perbesar foto: ${g.alt}`}>
                  <img src={gImg(g.id)} alt={g.alt} loading="lazy" />
                </button>
              ))}
            </div>
          </section>

          {/* RSVP */}
          <section className={s.section}>
            <p className={s.eyebrowDark} data-rv="up">RSVP</p>
            <h3 className={s.secTitle} data-rv="up">Konfirmasi Kehadiran</h3>
            <p className={s.body} data-rv="up">Mohon kabari kami kehadiran Anda, dan titipkan doa untuk kedua mempelai.</p>
            <Wishes guest={guest} />
          </section>

          {/* Penutup */}
          <section className={s.closing}>
            <img className={s.fullImg} data-px="0.08" src={img('closing')} srcSet={srcSet('closing')} sizes="100vw" alt="Akhmad dan Merinda berjalan bergandengan di jalan setapak hutan" loading="lazy" />
            <div className={s.closingShade} />
            <div className={s.closingInner}>
              <p className={s.bodyLight} data-rv="up">{TEXT.kehormatan}</p>
              <p className={s.salamLight} data-rv="up">{TEXT.penutup}</p>
              <p className={s.bodyLight} data-rv="up">{TEXT.berbahagia}</p>
              <h3 className={s.heroNames} data-rv="up">
                Akhmad <span className={s.amp}>&amp;</span> Merinda
              </h3>
              <div className={s.families} data-rv="up">
                {TEXT.keluarga.map((k) => (
                  <p key={k}>{k}</p>
                ))}
              </div>
              <div className={s.ring} data-rv="zoom" aria-hidden>
                <svg viewBox="0 0 120 120">
                  <defs><path id="am-ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
                  <text><textPath href="#am-ring">AKHMAD &amp; MERINDA • 29 . 12 . 2026 • </textPath></text>
                </svg>
                <span>{COUPLE.monogram[0]}&amp;{COUPLE.monogram[1]}</span>
              </div>
            </div>
          </section>

          <footer className={s.footer}>
            <p>Dibuat dengan ♥ oleh <a href="https://www.ruanghadir.net" target="_blank" rel="noreferrer">RuangHadir</a></p>
          </footer>
        </>
      )}

      {lightbox !== null && (
        <div className={s.lightbox} role="dialog" aria-modal="true" aria-label="Foto galeri" onClick={() => setLightbox(null)}>
          <img src={gImg(GALLERY[lightbox].id, true)} alt={GALLERY[lightbox].alt} onClick={(e) => e.stopPropagation()} />
          <button type="button" className={s.lbClose} aria-label="Tutup">×</button>
          <button type="button" className={`${s.lbNav} ${s.lbPrev}`} aria-label="Foto sebelumnya" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <button type="button" className={`${s.lbNav} ${s.lbNext}`} aria-label="Foto berikutnya" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
          <span className={s.lbCount}>{lightbox + 1} / {GALLERY.length}</span>
        </div>
      )}
    </main>
  );
}
