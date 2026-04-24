'use client';

import { useState } from 'react';
import { IconX } from './Icons';
import type { Translations } from '@/data/translations';

export interface Filters {
  origins: string[];
  categories: string[];
  dietary: string[];
  priceSort: string;
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="filter-group">
      <button className="filter-group-head" onClick={() => setOpen(o => !o)}>
        {label}
        <span className={`filter-chevron ${open ? 'open' : ''}`}>&#9662;</span>
      </button>
      <div className={`filter-group-body ${open ? 'open' : ''}`}>
        {children}
      </div>
    </div>
  );
}

interface FilterSidebarProps {
  t: Translations;
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  mobile?: boolean;
  onClose?: () => void;
}

export function FilterSidebar({ t, filters, setFilters, mobile, onClose }: FilterSidebarProps) {
  const origins = ['Japan', 'Korea', 'China', 'Taiwan'];
  const categories = ['Instant Noodles', 'Snacks & Sweets', 'Sauces & Condiments', 'Beverages'];
  const dietaries = ['Vegan', 'Gluten-Free', 'Halal'];

  const toggle = (key: keyof Pick<Filters, 'origins' | 'categories' | 'dietary'>, val: string) => {
    setFilters(f => {
      const arr = f[key];
      return { ...f, [key]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] };
    });
  };

  const setSort = (val: string) => setFilters(f => ({ ...f, priceSort: f.priceSort === val ? '' : val }));
  const clearAll = () => setFilters({ origins: [], categories: [], dietary: [], priceSort: '' });
  const activeCount = filters.origins.length + filters.categories.length + filters.dietary.length + (filters.priceSort ? 1 : 0);

  const originLabels: Record<string, string> = { Japan: t.japan, Korea: t.korea, China: t.china, Taiwan: t.taiwan };
  const originFlags: Record<string, string> = { Japan: '\u{1F1EF}\u{1F1F5}', Korea: '\u{1F1F0}\u{1F1F7}', China: '\u{1F1E8}\u{1F1F3}', Taiwan: '\u{1F1F9}\u{1F1FC}' };
  const catLabels: Record<string, string> = { 'Instant Noodles': t.noodles, 'Snacks & Sweets': t.snacks, 'Sauces & Condiments': t.sauces, 'Beverages': t.beverages };
  const dietLabels: Record<string, string> = { Vegan: t.vegan, 'Gluten-Free': t.glutenFree, Halal: t.halal };

  return (
    <div className={`sidebar ${mobile ? 'sidebar-mobile' : ''}`}>
      {mobile && (
        <div className="sidebar-mobile-head">
          <span className="sidebar-title">{t.filters}</span>
          <button className="drawer-close" onClick={onClose}><IconX s={18} /></button>
        </div>
      )}
      {!mobile && (
        <div className="sidebar-head">
          <span className="sidebar-title">{t.filters}</span>
          {activeCount > 0 && (
            <button className="clear-btn" onClick={clearAll}>{t.clearAll} ({activeCount})</button>
          )}
        </div>
      )}

      <FilterGroup label={t.origin}>
        {origins.map(o => (
          <label key={o} className={`filter-label ${filters.origins.includes(o) ? 'checked' : ''}`}>
            <input type="checkbox" checked={filters.origins.includes(o)} onChange={() => toggle('origins', o)} />
            <span className="filter-flag">{originFlags[o]}</span>
            {originLabels[o]}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup label={t.category}>
        {categories.map(c => (
          <label key={c} className={`filter-label ${filters.categories.includes(c) ? 'checked' : ''}`}>
            <input type="checkbox" checked={filters.categories.includes(c)} onChange={() => toggle('categories', c)} />
            {catLabels[c]}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup label={t.dietary}>
        {dietaries.map(d => (
          <label key={d} className={`filter-label ${filters.dietary.includes(d) ? 'checked' : ''}`}>
            <input type="checkbox" checked={filters.dietary.includes(d)} onChange={() => toggle('dietary', d)} />
            {dietLabels[d]}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup label={t.priceSort}>
        {(['lowHigh', 'highLow'] as const).map(opt => (
          <label key={opt} className={`filter-label ${filters.priceSort === opt ? 'checked' : ''}`}>
            <input type="radio" name="sort" checked={filters.priceSort === opt} onChange={() => setSort(opt)} />
            {t[opt]}
          </label>
        ))}
      </FilterGroup>

      {mobile && activeCount > 0 && (
        <button className="clear-btn-mobile" onClick={clearAll}>{t.clearAll} ({activeCount})</button>
      )}
    </div>
  );
}
