'use client';

import { useState, useEffect, useRef } from 'react';
import { IconCart, IconHeart, IconSearch, IconX, IconMenu } from './Icons';
import { LangToggle } from './LangToggle';
import type { Translations } from '@/data/translations';

interface HeaderProps {
  t: Translations;
  lang: string;
  setLang: (l: string) => void;
  cartCount: number;
  wishCount: number;
  onCartOpen: () => void;
  onWishOpen: () => void;
  search: string;
  setSearch: (s: string) => void;
  loyaltyPts: number;
  onMenuOpen: () => void;
}

export function Header({ t, lang, setLang, cartCount, wishCount, onCartOpen, onWishOpen, search, setSearch, loyaltyPts, onMenuOpen }: HeaderProps) {
  const [cartBounce, setCartBounce] = useState(false);
  const prevCount = useRef(cartCount);

  useEffect(() => {
    if (cartCount > prevCount.current) {
      setCartBounce(true);
      setTimeout(() => setCartBounce(false), 600);
    }
    prevCount.current = cartCount;
  }, [cartCount]);

  return (
    <header className="header">
      <div className="header-inner">
        <button className="mobile-menu-btn" onClick={onMenuOpen} aria-label="Menu">
          <IconMenu />
        </button>

        <div className="logo">
          <span className="logo-choo">CHOO</span>
          <span className="logo-food">FOODSTORE</span>
          <span className="logo-dot">&#9679;</span>
        </div>

        <div className="search-wrap">
          <IconSearch s={18} />
          <input
            className="search-input"
            type="text"
            placeholder={t.search}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>
              <IconX s={14} />
            </button>
          )}
        </div>

        <div className="header-right">
          <LangToggle lang={lang} setLang={setLang} />

          <div className="loyalty-chip">
            <span className="loyalty-lamp">{'\u{1F3EE}'}</span>
            <span className="loyalty-pts">{loyaltyPts} {t.points}</span>
          </div>

          <button className="icon-btn" onClick={onWishOpen} aria-label={t.wishlist}>
            <IconHeart s={20} fill={wishCount > 0 ? 'var(--primary)' : 'none'} />
            {wishCount > 0 && <span className="badge badge-wish">{wishCount}</span>}
          </button>

          <button className="icon-btn cart-btn" onClick={onCartOpen} aria-label={t.cart}>
            <IconCart s={20} />
            {cartCount > 0 && (
              <span className={`badge badge-cart ${cartBounce ? 'bounce' : ''}`}>{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
