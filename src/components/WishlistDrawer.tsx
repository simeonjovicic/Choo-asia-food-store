'use client';

import { IconX, IconTrash } from './Icons';
import type { Translations } from '@/data/translations';
import type { Product } from '@/data/products';

interface WishlistDrawerProps {
  t: Translations;
  wishlist: Product[];
  open: boolean;
  onClose: () => void;
  onRemove: (id: number) => void;
  onAddToCart: (p: Product) => void;
}

export function WishlistDrawer({ t, wishlist, open, onClose, onRemove, onAddToCart }: WishlistDrawerProps) {
  return (
    <>
      <div className={`drawer-overlay ${open ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`cart-drawer wish-drawer ${open ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3 className="drawer-title">{t.wishlist}
            <span className="drawer-count">{wishlist.length}</span>
          </h3>
          <button className="drawer-close" onClick={onClose}><IconX s={20} /></button>
        </div>
        <div className="drawer-body">
          {wishlist.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">{'\u{1F90D}'}</div>
              <p>Your wishlist is empty</p>
            </div>
          ) : (
            <div className="cart-items">
              {wishlist.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img" style={{ background: item.bg, fontSize: '1.6rem' }}>{item.emoji}</div>
                  <div className="cart-item-info">
                    <div className="cart-item-brand">{item.brand}</div>
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">${item.price.toFixed(2)}</div>
                  </div>
                  <div className="cart-item-controls" style={{ gap: '6px' }}>
                    <button className="wish-cart-btn" onClick={() => onAddToCart(item)}>{t.addToCart}</button>
                    <button className="cart-item-del" onClick={() => onRemove(item.id)}><IconTrash s={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
