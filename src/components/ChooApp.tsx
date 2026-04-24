'use client';

import { useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '@/data/products';
import { TRANSLATIONS } from '@/data/translations';
import { Header } from './Header';
import { HeroCarousel } from './HeroCarousel';
import { FilterSidebar, type Filters } from './FilterSidebar';
import { ProductGrid, ShopControls } from './ProductGrid';
import { CartDrawer } from './CartDrawer';
import { WishlistDrawer } from './WishlistDrawer';
import { TweaksPanel } from './TweaksPanel';
import type { Product } from '@/data/products';

interface CartItem extends Product {
  qty: number;
}

const TWEAK_DEFAULTS = { theme: 'vermilion', density: 'comfortable' };

export function ChooApp() {
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);
  const [tweakOpen, setTweakOpen] = useState(false);
  const [lang, setLang] = useState('en');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWish] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [view, setView] = useState('grid');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Filters>({ origins: [], categories: [], dietary: [], priceSort: '' });
  const [mounted, setMounted] = useState(false);

  // Hydrate from localStorage after mount
  useEffect(() => {
    try {
      const savedTweaks = localStorage.getItem('choo-tweaks');
      if (savedTweaks) setTweaks({ ...TWEAK_DEFAULTS, ...JSON.parse(savedTweaks) });
    } catch {}
    try {
      const savedLang = localStorage.getItem('choo-lang');
      if (savedLang) setLang(savedLang);
    } catch {}
    try {
      const savedCart = localStorage.getItem('choo-cart');
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch {}
    try {
      const savedWish = localStorage.getItem('choo-wish');
      if (savedWish) setWish(JSON.parse(savedWish));
    } catch {}
    setMounted(true);
  }, []);

  // Persist to localStorage
  useEffect(() => { if (mounted) localStorage.setItem('choo-lang', lang); }, [lang, mounted]);
  useEffect(() => { if (mounted) localStorage.setItem('choo-cart', JSON.stringify(cart)); }, [cart, mounted]);
  useEffect(() => { if (mounted) localStorage.setItem('choo-wish', JSON.stringify(wishlist)); }, [wishlist, mounted]);
  useEffect(() => { if (mounted) localStorage.setItem('choo-tweaks', JSON.stringify(tweaks)); }, [tweaks, mounted]);

  // Tweaks panel wire-up
  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === '__activate_edit_mode') setTweakOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweakOpen(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const setTweak = (key: string, val: string) => {
    const next = { ...tweaks, [key]: val };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: next }, '*');
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const theme = tweaks.theme === 'jade' ? 'jade' : 'vermilion';
  const loyaltyPts = cart.reduce((s, i) => s + i.pts * i.qty, 0) + 340;

  // Filtered / sorted products
  const products = useMemo(() => {
    let list = [...PRODUCTS];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (filters.origins.length) list = list.filter(p => filters.origins.includes(p.origin));
    if (filters.categories.length) list = list.filter(p => filters.categories.includes(p.category));
    if (filters.dietary.length) list = list.filter(p => filters.dietary.every(d => p.dietary.includes(d)));
    if (filters.priceSort === 'lowHigh') list.sort((a, b) => a.price - b.price);
    if (filters.priceSort === 'highLow') list.sort((a, b) => b.price - a.price);
    return list;
  }, [search, filters]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateCartQty = (id: number, qty: number) => {
    if (qty <= 0) setCart(prev => prev.filter(i => i.id !== id));
    else setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const removeFromCart = (id: number) => setCart(prev => prev.filter(i => i.id !== id));

  const toggleWish = (product: Product) => {
    setWish(prev => prev.find(i => i.id === product.id)
      ? prev.filter(i => i.id !== product.id)
      : [...prev, product]);
  };

  const addWishToCart = (product: Product) => {
    addToCart(product);
    setWish(prev => prev.filter(i => i.id !== product.id));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const wishCount = wishlist.length;

  return (
    <div className={theme === 'jade' ? 'theme-jade' : ''}>
      <Header
        t={t} lang={lang} setLang={setLang}
        cartCount={cartCount} wishCount={wishCount}
        onCartOpen={() => setCartOpen(true)} onWishOpen={() => setWishOpen(true)}
        search={search} setSearch={setSearch}
        loyaltyPts={loyaltyPts}
        onMenuOpen={() => setMobileFilterOpen(true)}
      />

      <HeroCarousel t={t} theme={theme} />

      <div className="page-wrap">
        <FilterSidebar t={t} filters={filters} setFilters={setFilters} />

        {mobileFilterOpen && (
          <>
            <div className="drawer-overlay visible" onClick={() => setMobileFilterOpen(false)} />
            <FilterSidebar t={t} filters={filters} setFilters={setFilters} mobile={true} onClose={() => setMobileFilterOpen(false)} />
          </>
        )}

        <main className="main-area">
          <ShopControls t={t} count={products.length} view={view} setView={setView} onFilterOpen={() => setMobileFilterOpen(true)} />
          <ProductGrid t={t} products={products} cart={cart} wishlist={wishlist} view={view} onAdd={addToCart} onWish={toggleWish} density={tweaks.density} />
        </main>
      </div>

      <CartDrawer t={t} cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onUpdate={updateCartQty} onRemove={removeFromCart} />
      <WishlistDrawer t={t} wishlist={wishlist} open={wishOpen} onClose={() => setWishOpen(false)} onRemove={(id) => setWish(prev => prev.filter(i => i.id !== id))} onAddToCart={addWishToCart} />

      <TweaksPanel t={t} tweakOpen={tweakOpen} tweaks={tweaks} setTweak={setTweak} />
    </div>
  );
}
