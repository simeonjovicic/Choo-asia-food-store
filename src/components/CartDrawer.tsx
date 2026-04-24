'use client';

import { IconX, IconPlus, IconMinus, IconTrash } from './Icons';
import type { Translations } from '@/data/translations';
import type { Product } from '@/data/products';

interface CartItem extends Product {
  qty: number;
}

interface CartDrawerProps {
  t: Translations;
  cart: CartItem[];
  open: boolean;
  onClose: () => void;
  onUpdate: (id: number, qty: number) => void;
  onRemove: (id: number) => void;
}

export function CartDrawer({ t, cart, open, onClose, onUpdate, onRemove }: CartDrawerProps) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const totalPts = cart.reduce((s, i) => s + i.pts * i.qty, 0);

  return (
    <>
      <div className={`drawer-overlay ${open ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3 className="drawer-title">{t.cartTitle}
            <span className="drawer-count">{cart.reduce((s, i) => s + i.qty, 0)}</span>
          </h3>
          <button className="drawer-close" onClick={onClose}><IconX s={20} /></button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">{'\u{1F6D2}'}</div>
              <p>{t.cartEmpty}</p>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img" style={{ background: item.bg, fontSize: '1.6rem' }}>
                    {item.emoji}
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-brand">{item.brand}</div>
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-pts">+{item.pts * item.qty} {t.ptsLabel}</div>
                  </div>
                  <div className="cart-item-controls">
                    <div className="qty-ctrl">
                      <button onClick={() => onUpdate(item.id, item.qty - 1)}><IconMinus s={14} /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => onUpdate(item.id, item.qty + 1)}><IconPlus s={14} /></button>
                    </div>
                    <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                    <button className="cart-item-del" onClick={() => onRemove(item.id)}><IconTrash s={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-pts-note">{'\u{1F3EE}'} You&apos;ll earn <strong>{totalPts} pts</strong> on this order</div>
            <div className="drawer-total">
              <span>{t.total}</span>
              <span className="drawer-total-amount">${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn">{t.checkout} &rarr;</button>
          </div>
        )}
      </aside>
    </>
  );
}
