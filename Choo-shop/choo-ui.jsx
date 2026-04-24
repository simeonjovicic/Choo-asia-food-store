// choo-ui.jsx — Header, HeroCarousel, CartDrawer
// Requires: PRODUCTS, TRANSLATIONS on window

const { useState, useEffect, useRef } = React;

// ── SVG Icons ─────────────────────────────────────────────────────────────────
const IconCart    = ({s=20}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>;
const IconHeart   = ({s=20,fill="none"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>;
const IconSearch  = ({s=20}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const IconX       = ({s=20}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconPlus    = ({s=16}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const IconMinus   = ({s=16}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const IconTrash   = ({s=16}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>;
const IconMenu    = ({s=22}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;
const IconChevL   = ({s=22}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>;
const IconChevR   = ({s=22}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>;

// ── Language Toggle ────────────────────────────────────────────────────────────
const LANGS = ['en','zh','ko','ja'];
const LANG_LABELS = { en:'EN', zh:'中文', ko:'한국어', ja:'日本語' };

function LangToggle({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <div ref={ref} style={{ position:'relative' }}>
      <button className="lang-btn" onClick={() => setOpen(o => !o)}>
        {LANG_LABELS[lang]} <span style={{fontSize:'0.6em',marginLeft:'2px'}}>▾</span>
      </button>
      {open && (
        <div className="lang-dropdown">
          {LANGS.map(l => (
            <button key={l} className={`lang-opt ${l===lang?'active':''}`}
              onClick={() => { setLang(l); setOpen(false); }}>
              {LANG_LABELS[l]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Header ─────────────────────────────────────────────────────────────────────
function Header({ t, lang, setLang, cartCount, wishCount, onCartOpen, onWishOpen, search, setSearch, loyaltyPts, onMenuOpen }) {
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
        {/* Mobile menu */}
        <button className="mobile-menu-btn" onClick={onMenuOpen} aria-label="Menu">
          <IconMenu />
        </button>

        {/* Logo */}
        <div className="logo">
          <span className="logo-choo">CHOO</span>
          <span className="logo-food">FOODSTORE</span>
          <span className="logo-dot">●</span>
        </div>

        {/* Search */}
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
            <button className="search-clear" onClick={() => setSearch('')}><IconX s={14}/></button>
          )}
        </div>

        {/* Right controls */}
        <div className="header-right">
          <LangToggle lang={lang} setLang={setLang} />

          <div className="loyalty-chip">
            <span className="loyalty-lamp">🏮</span>
            <span className="loyalty-pts">{loyaltyPts} {t.points}</span>
          </div>

          <button className="icon-btn" onClick={onWishOpen} aria-label={t.wishlist}>
            <IconHeart s={20} fill={wishCount>0?"var(--primary)":"none"} />
            {wishCount > 0 && <span className="badge badge-wish">{wishCount}</span>}
          </button>

          <button className="icon-btn cart-btn" onClick={onCartOpen} aria-label={t.cart}>
            <IconCart s={20} />
            {cartCount > 0 && (
              <span className={`badge badge-cart ${cartBounce?'bounce':''}`}>{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

// ── Hero Carousel ──────────────────────────────────────────────────────────────
const SLIDES = [
  { key:'h1', bgA:'linear-gradient(135deg, #1A0A05 0%, #6B1A0A 50%, #E8410C 100%)',
    bgB:'linear-gradient(135deg, #0A2015 0%, #0E4A2A 50%, #2A9D5C 100%)',
    accent:'#E8410C', accentB:'#2A9D5C', textColor:'#fff',
    pattern:'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.05) 0%, transparent 60%)' },
  { key:'h2', bgA:'linear-gradient(135deg, #2A9D5C 0%, #1E7A45 60%, #0A2015 100%)',
    bgB:'linear-gradient(135deg, #E8410C 0%, #A83008 60%, #1A0A05 100%)',
    accent:'#C9962A', accentB:'#C9962A', textColor:'#fff',
    pattern:'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.06) 0%, transparent 60%)' },
  { key:'h3', bgA:'linear-gradient(135deg, #C9962A 0%, #8B5E0A 50%, #1A1108 100%)',
    bgB:'linear-gradient(135deg, #C9962A 0%, #8B5E0A 50%, #0A2015 100%)',
    accent:'#E8410C', accentB:'#E8410C', textColor:'#fff',
    pattern:'radial-gradient(circle at 60% 30%, rgba(255,255,255,0.07) 0%, transparent 50%)' },
];

function HeroCarousel({ t, theme }) {
  const [cur, setCur] = useState(0);
  const [animDir, setAnimDir] = useState(null);
  const timerRef = useRef();

  const goTo = (idx, dir='next') => {
    setAnimDir(dir);
    setCur((idx + SLIDES.length) % SLIDES.length);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => goTo(cur + 1, 'next'), 5000);
    return () => clearInterval(timerRef.current);
  }, [cur]);

  const slideData = [
    { title: t.h1t, sub: t.h1s, cta: t.h1c, floats:['🏮','✨','🎋','🌸'] },
    { title: t.h2t, sub: t.h2s, cta: t.h2c, floats:['🍜','🍡','🥟','🍵'] },
    { title: t.h3t, sub: t.h3s, cta: t.h3c, floats:['🔥','💫','🎉','⚡'] },
  ];

  const s = SLIDES[cur];
  const bg = theme === 'jade' ? s.bgB : s.bgA;
  const accent = theme === 'jade' ? s.accentB : s.accent;
  const d = slideData[cur];

  return (
    <div className="hero" style={{ background: bg }}>
      <div className="hero-pattern" style={{ background: s.pattern }} />

      {/* Floating emojis */}
      {d.floats.map((em, i) => (
        <span key={i} className={`hero-float hero-float-${i}`}>{em}</span>
      ))}

      {/* Content */}
      <div className={`hero-content hero-anim-${animDir}`} key={cur}>
        <div className="hero-badge" style={{ background: accent }}>
          {cur === 0 ? '🏮 CHOO REWARDS' : cur === 1 ? '✨ JUST ARRIVED' : '🔥 LIMITED TIME'}
        </div>
        <h2 className="hero-title">{d.title}</h2>
        <p className="hero-sub">{d.sub}</p>
        <button className="hero-cta" style={{ background: accent }}>
          {d.cta} →
        </button>
      </div>

      {/* Nav arrows */}
      <button className="hero-arrow hero-arrow-l" onClick={() => { clearInterval(timerRef.current); goTo(cur - 1, 'prev'); }}>
        <IconChevL s={20}/>
      </button>
      <button className="hero-arrow hero-arrow-r" onClick={() => { clearInterval(timerRef.current); goTo(cur + 1, 'next'); }}>
        <IconChevR s={20}/>
      </button>

      {/* Dots */}
      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button key={i} className={`hero-dot ${i===cur?'active':''}`}
            onClick={() => { clearInterval(timerRef.current); goTo(i); }} />
        ))}
      </div>
    </div>
  );
}

// ── Cart Drawer ────────────────────────────────────────────────────────────────
function CartDrawer({ t, cart, open, onClose, onUpdate, onRemove }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const totalPts = cart.reduce((s, i) => s + i.pts * i.qty, 0);

  return (
    <>
      <div className={`drawer-overlay ${open?'visible':''}`} onClick={onClose} />
      <aside className={`cart-drawer ${open?'open':''}`}>
        <div className="drawer-header">
          <h3 className="drawer-title">{t.cartTitle}
            <span className="drawer-count">{cart.reduce((s,i)=>s+i.qty,0)}</span>
          </h3>
          <button className="drawer-close" onClick={onClose}><IconX s={20}/></button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <p>{t.cartEmpty}</p>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img" style={{ background: item.bg, fontSize:'1.6rem' }}>
                    {item.emoji}
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-brand">{item.brand}</div>
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-pts">+{item.pts * item.qty} {t.ptsLabel}</div>
                  </div>
                  <div className="cart-item-controls">
                    <div className="qty-ctrl">
                      <button onClick={() => onUpdate(item.id, item.qty - 1)}><IconMinus s={14}/></button>
                      <span>{item.qty}</span>
                      <button onClick={() => onUpdate(item.id, item.qty + 1)}><IconPlus s={14}/></button>
                    </div>
                    <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                    <button className="cart-item-del" onClick={() => onRemove(item.id)}><IconTrash s={14}/></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-pts-note">🏮 You'll earn <strong>{totalPts} pts</strong> on this order</div>
            <div className="drawer-total">
              <span>{t.total}</span>
              <span className="drawer-total-amount">${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn">{t.checkout} →</button>
          </div>
        )}
      </aside>
    </>
  );
}

// ── Wishlist Drawer ────────────────────────────────────────────────────────────
function WishlistDrawer({ t, wishlist, open, onClose, onRemove, onAddToCart }) {
  return (
    <>
      <div className={`drawer-overlay ${open?'visible':''}`} onClick={onClose} />
      <aside className={`cart-drawer wish-drawer ${open?'open':''}`}>
        <div className="drawer-header">
          <h3 className="drawer-title">{t.wishlist}
            <span className="drawer-count">{wishlist.length}</span>
          </h3>
          <button className="drawer-close" onClick={onClose}><IconX s={20}/></button>
        </div>
        <div className="drawer-body">
          {wishlist.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🤍</div>
              <p>Your wishlist is empty</p>
            </div>
          ) : (
            <div className="cart-items">
              {wishlist.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img" style={{ background: item.bg, fontSize:'1.6rem' }}>{item.emoji}</div>
                  <div className="cart-item-info">
                    <div className="cart-item-brand">{item.brand}</div>
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">${item.price.toFixed(2)}</div>
                  </div>
                  <div className="cart-item-controls" style={{gap:'6px'}}>
                    <button className="wish-cart-btn" onClick={() => onAddToCart(item)}>{t.addToCart}</button>
                    <button className="cart-item-del" onClick={() => onRemove(item.id)}><IconTrash s={14}/></button>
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

Object.assign(window, { Header, HeroCarousel, CartDrawer, WishlistDrawer, IconCart, IconHeart, IconSearch, IconX, IconMenu, LANG_LABELS, LANGS });
