'use client';

import { useState, useEffect, useRef } from 'react';
import { IconChevL, IconChevR } from './Icons';
import type { Translations } from '@/data/translations';

const SLIDES = [
  {
    key: 'h1',
    bgA: 'linear-gradient(135deg, #1A0A05 0%, #6B1A0A 50%, #E8410C 100%)',
    bgB: 'linear-gradient(135deg, #0A2015 0%, #0E4A2A 50%, #2A9D5C 100%)',
    accent: '#E8410C', accentB: '#2A9D5C',
    pattern: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.05) 0%, transparent 60%)',
  },
  {
    key: 'h2',
    bgA: 'linear-gradient(135deg, #2A9D5C 0%, #1E7A45 60%, #0A2015 100%)',
    bgB: 'linear-gradient(135deg, #E8410C 0%, #A83008 60%, #1A0A05 100%)',
    accent: '#C9962A', accentB: '#C9962A',
    pattern: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.06) 0%, transparent 60%)',
  },
  {
    key: 'h3',
    bgA: 'linear-gradient(135deg, #C9962A 0%, #8B5E0A 50%, #1A1108 100%)',
    bgB: 'linear-gradient(135deg, #C9962A 0%, #8B5E0A 50%, #0A2015 100%)',
    accent: '#E8410C', accentB: '#E8410C',
    pattern: 'radial-gradient(circle at 60% 30%, rgba(255,255,255,0.07) 0%, transparent 50%)',
  },
];

export function HeroCarousel({ t, theme }: { t: Translations; theme: string }) {
  const [cur, setCur] = useState(0);
  const [animDir, setAnimDir] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (idx: number, dir = 'next') => {
    setAnimDir(dir);
    setCur((idx + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => goTo(cur + 1, 'next'), 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [cur]);

  const slideData = [
    { title: t.h1t, sub: t.h1s, cta: t.h1c, floats: ['\u{1F3EE}', '\u2728', '\u{1F38B}', '\u{1F338}'] },
    { title: t.h2t, sub: t.h2s, cta: t.h2c, floats: ['\u{1F35C}', '\u{1F361}', '\u{1F95F}', '\u{1F375}'] },
    { title: t.h3t, sub: t.h3s, cta: t.h3c, floats: ['\u{1F525}', '\u{1F4AB}', '\u{1F389}', '\u26A1'] },
  ];

  const s = SLIDES[cur];
  const bg = theme === 'jade' ? s.bgB : s.bgA;
  const accent = theme === 'jade' ? s.accentB : s.accent;
  const d = slideData[cur];

  return (
    <div className="hero" style={{ background: bg }}>
      <div className="hero-pattern" style={{ background: s.pattern }} />

      {d.floats.map((em, i) => (
        <span key={i} className={`hero-float hero-float-${i}`}>{em}</span>
      ))}

      <div className={`hero-content hero-anim-${animDir}`} key={cur}>
        <div className="hero-badge" style={{ background: accent }}>
          {cur === 0 ? '\u{1F3EE} CHOO REWARDS' : cur === 1 ? '\u2728 JUST ARRIVED' : '\u{1F525} LIMITED TIME'}
        </div>
        <h2 className="hero-title">{d.title}</h2>
        <p className="hero-sub">{d.sub}</p>
        <button className="hero-cta" style={{ background: accent }}>
          {d.cta} &rarr;
        </button>
      </div>

      <button className="hero-arrow hero-arrow-l" onClick={() => { if (timerRef.current) clearInterval(timerRef.current); goTo(cur - 1, 'prev'); }}>
        <IconChevL s={20} />
      </button>
      <button className="hero-arrow hero-arrow-r" onClick={() => { if (timerRef.current) clearInterval(timerRef.current); goTo(cur + 1, 'next'); }}>
        <IconChevR s={20} />
      </button>

      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button key={i} className={`hero-dot ${i === cur ? 'active' : ''}`}
            onClick={() => { if (timerRef.current) clearInterval(timerRef.current); goTo(i); }} />
        ))}
      </div>
    </div>
  );
}
