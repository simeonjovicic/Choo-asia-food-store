'use client';

import type { Translations } from '@/data/translations';

interface TweaksPanelProps {
  t: Translations;
  tweakOpen: boolean;
  tweaks: { theme: string; density: string };
  setTweak: (key: string, val: string) => void;
}

export function TweaksPanel({ t, tweakOpen, tweaks, setTweak }: TweaksPanelProps) {
  return (
    <div id="tweaks-panel" className={tweakOpen ? 'visible' : ''}>
      <div className="tweak-title">Tweaks</div>

      <div className="tweak-section">
        <span className="tweak-label">{t.variation}</span>
        <div className="tweak-pills">
          {(['vermilion', 'jade'] as const).map(v => (
            <button key={v} className={`tweak-pill ${tweaks.theme === v ? 'active' : ''}`} onClick={() => setTweak('theme', v)}>
              {v === 'vermilion' ? t.varA : t.varB}
            </button>
          ))}
        </div>
      </div>

      <div className="tweak-section">
        <span className="tweak-label">{t.density}</span>
        <div className="tweak-pills">
          {(['comfortable', 'compact'] as const).map(d => (
            <button key={d} className={`tweak-pill ${tweaks.density === d ? 'active' : ''}`} onClick={() => setTweak('density', d)}>
              {d === 'comfortable' ? t.comfortable : t.compact}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
