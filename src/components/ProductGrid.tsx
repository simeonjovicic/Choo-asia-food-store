'use client';

import { useState } from 'react';
import { IconHeart, IconFilter, IconGrid, IconList } from './Icons';
import type { Translations } from '@/data/translations';
import type { Product } from '@/data/products';

interface CartItem extends Product {
  qty: number;
}

// ── Product Card (Grid) ──────────────────────────────────────────────────
function ProductCard({ t, product, inWish, onAdd, onWish, density }: {
  t: Translations; product: Product; inCart: boolean; inWish: boolean;
  onAdd: (p: Product) => void; onWish: (p: Product) => void; density: string;
}) {
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [wishAnim, setWishAnim] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleWish = (e: React.MouseEvent) => {
    e.stopPropagation();
    onWish(product);
    if (!inWish) { setWishAnim(true); setTimeout(() => setWishAnim(false), 600); }
  };

  const compact = density === 'compact';

  return (
    <div
      className={`product-card ${compact ? 'compact' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="card-badges">
        {product.sale && <span className="badge-tag sale-tag">{t.saleTag}</span>}
        {product.isNew && <span className="badge-tag new-tag">{t.newTag}</span>}
      </div>

      <button
        className={`wish-btn ${inWish ? 'active' : ''} ${wishAnim ? 'pop' : ''}`}
        onClick={handleWish}
        aria-label={t.wishlist}
      >
        <IconHeart s={16} fill={inWish ? 'var(--primary)' : 'none'} />
      </button>

      <div className="card-img-wrap">
        <div className="card-img" style={{
          background: `linear-gradient(145deg, ${product.bg} 0%, ${product.color}33 100%)`,
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
        }}>
          <span className="card-emoji">{product.emoji}</span>
          <span className="card-deco-1" style={{ background: product.color + '22' }} />
          <span className="card-deco-2" style={{ background: product.color + '15' }} />
        </div>

        <div className={`card-overlay ${hovered ? 'visible' : ''}`}>
          <button
            className={`overlay-add-btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {added ? t.added : t.addToCart}
          </button>
        </div>
      </div>

      <div className="card-info">
        <div className="card-origin">
          <span className="card-flag">{product.flag}</span>
          <span className="card-country">{product.origin}</span>
        </div>
        <div className="card-brand">{product.brand}</div>
        <div className="card-name">{product.name}</div>
        <div className="card-footer">
          <span className="card-price">${product.price.toFixed(2)}</span>
          <span className="card-pts">+{product.pts} {t.ptsLabel}</span>
        </div>
      </div>
    </div>
  );
}

// ── Product List Item ────────────────────────────────────────────────────
function ProductListItem({ t, product, inWish, onAdd, onWish }: {
  t: Translations; product: Product; inCart: boolean; inWish: boolean;
  onAdd: (p: Product) => void; onWish: (p: Product) => void;
}) {
  const [added, setAdded] = useState(false);
  const handleAdd = () => { onAdd(product); setAdded(true); setTimeout(() => setAdded(false), 1200); };

  return (
    <div className="list-item">
      <div className="list-img" style={{
        background: `linear-gradient(145deg, ${product.bg} 0%, ${product.color}33 100%)`,
        fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        {product.emoji}
      </div>
      <div className="list-info">
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '2px' }}>
          <span style={{ fontSize: '0.9rem' }}>{product.flag}</span>
          <span className="card-brand">{product.brand}</span>
          {product.sale && <span className="badge-tag sale-tag">{t.saleTag}</span>}
          {product.isNew && <span className="badge-tag new-tag">{t.newTag}</span>}
        </div>
        <div className="card-name" style={{ marginBottom: '4px' }}>{product.name}</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {product.dietary.map(d => <span key={d} className="diet-chip">{d}</span>)}
        </div>
      </div>
      <div className="list-actions">
        <div className="card-price">${product.price.toFixed(2)}</div>
        <div className="card-pts">+{product.pts} {t.ptsLabel}</div>
        <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
          <button className={`wish-btn ${inWish ? 'active' : ''}`} style={{ position: 'static' }} onClick={() => onWish(product)}>
            <IconHeart s={16} fill={inWish ? 'var(--primary)' : 'none'} />
          </button>
          <button className={`list-add-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
            {added ? t.added : t.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Product Grid ─────────────────────────────────────────────────────────
export function ProductGrid({ t, products, cart, wishlist, view, onAdd, onWish, density }: {
  t: Translations; products: Product[]; cart: CartItem[]; wishlist: Product[];
  view: string; onAdd: (p: Product) => void; onWish: (p: Product) => void; density: string;
}) {
  const cartIds = cart.map(i => i.id);
  const wishIds = wishlist.map(i => i.id);

  if (products.length === 0) {
    return (
      <div className="no-results">
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>{'\u{1F50D}'}</div>
        <p>No products match your filters.</p>
        <p style={{ fontSize: '0.85rem', opacity: 0.6, marginTop: '4px' }}>Try adjusting your selection.</p>
      </div>
    );
  }

  if (view === 'list') {
    return (
      <div className="list-view">
        {products.map(p => (
          <ProductListItem key={p.id} t={t} product={p}
            inCart={cartIds.includes(p.id)} inWish={wishIds.includes(p.id)}
            onAdd={onAdd} onWish={onWish} />
        ))}
      </div>
    );
  }

  return (
    <div className={`product-grid ${density === 'compact' ? 'compact' : ''}`}>
      {products.map(p => (
        <ProductCard key={p.id} t={t} product={p} density={density}
          inCart={cartIds.includes(p.id)} inWish={wishIds.includes(p.id)}
          onAdd={onAdd} onWish={onWish} />
      ))}
    </div>
  );
}

// ── Shop Controls Bar ────────────────────────────────────────────────────
export function ShopControls({ t, count, view, setView, onFilterOpen }: {
  t: Translations; count: number; view: string; setView: (v: string) => void; onFilterOpen: () => void;
}) {
  return (
    <div className="shop-controls">
      <div className="shop-count">
        <strong>{count}</strong> {t.results}
      </div>
      <div className="shop-controls-right">
        <button className="mobile-filter-btn" onClick={onFilterOpen}>
          <IconFilter s={15} /> {t.filterBtn}
        </button>
        <div className="view-toggle">
          <button className={`view-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')} title={t.gridView}>
            <IconGrid s={16} />
          </button>
          <button className={`view-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')} title={t.listView}>
            <IconList s={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
