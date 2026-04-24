'use client';

import { useState, useEffect, useRef } from 'react';

const LANGS = ['en', 'zh', 'ko', 'ja'] as const;
const LANG_LABELS: Record<string, string> = { en: 'EN', zh: '中文', ko: '한국어', ja: '日本語' };

export type Lang = (typeof LANGS)[number];

export function LangToggle({ lang, setLang }: { lang: string; setLang: (l: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button className="lang-btn" onClick={() => setOpen(o => !o)}>
        {LANG_LABELS[lang]} <span style={{ fontSize: '0.6em', marginLeft: '2px' }}>&#9662;</span>
      </button>
      {open && (
        <div className="lang-dropdown">
          {LANGS.map(l => (
            <button
              key={l}
              className={`lang-opt ${l === lang ? 'active' : ''}`}
              onClick={() => { setLang(l); setOpen(false); }}
            >
              {LANG_LABELS[l]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
