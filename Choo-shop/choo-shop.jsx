// choo-shop.jsx — FilterSidebar, ProductCard, ProductGrid
// Requires window.PRODUCTS, window.TRANSLATIONS, window.IconHeart, window.IconX

const { useState: uS, useRef: uR, useEffect: uE } = React;

const IconGrid = ({s=18}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>;
const IconList = ({s=18}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3" cy="6" r="1" fill="currentColor"/><circle cx="3" cy="12" r="1" fill="currentColor"/><circle cx="3" cy="18" r="1" fill="currentColor"/></svg>;
const IconFilter = ({s=16}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>;

// ── Filter Sidebar ─────────────────────────────────────────────────────────────
function FilterSidebar({ t, filters, setFilters, mobile, onClose }) {
  const origins   = ['Japan','Korea','China','Taiwan'];
  const categories= ['Instant Noodles','Snacks & Sweets','Sauces & Condiments','Beverages'];
  const dietaries = ['Vegan','Gluten-Free','Halal'];

  const toggle = (key, val) => {
    setFilters(f => {
      const arr = f[key];
      return { ...f, [key]: arr.includes(val) ? arr.filter(x=>x!==val) : [...arr, val] };
    });
  };
  const setSort = val => setFilters(f => ({ ...f, priceSort: f.priceSort===val?'':val }));
  const clearAll = () => setFilters({ origins:[], categories:[], dietary:[], priceSort:'' });
  const activeCount = filters.origins.length + filters.categories.length + filters.dietary.length + (filters.priceSort?1:0);

  const originLabels = { Japan:t.japan, Korea:t.korea, China:t.china, Taiwan:t.taiwan };
  const catLabels    = { 'Instant Noodles':t.noodles, 'Snacks & Sweets':t.snacks, 'Sauces & Condiments':t.sauces, 'Beverages':t.beverages };
  const dietLabels   = { Vegan:t.vegan, 'Gluten-Free':t.glutenFree, Halal:t.halal };

  return (
    <div className={`sidebar ${mobile?'sidebar-mobile':''}`}>
      {mobile && (
        <div className="sidebar-mobile-head">
          <span className="sidebar-title">{t.filters}</span>
          <button className="drawer-close" onClick={onClose}><IconX s={18}/></button>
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
          <label key={o} className={`filter-label ${filters.origins.includes(o)?'checked':''}`}>
            <input type="checkbox" checked={filters.origins.includes(o)} onChange={() => toggle('origins', o)} />
            <span className="filter-flag">{o==='Japan'?'🇯🇵':o==='Korea'?'🇰🇷':o==='China'?'🇨🇳':'🇹🇼'}</span>
            {originLabels[o]}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup label={t.category}>
        {categories.map(c => (
          <label key={c} className={`filter-label ${filters.categories.includes(c)?'checked':''}`}>
            <input type="checkbox" checked={filters.categories.includes(c)} onChange={() => toggle('categories', c)} />
            {catLabels[c]}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup label={t.dietary}>
        {dietaries.map(d => (
          <label key={d} className={`filter-label ${filters.dietary.includes(d)?'checked':''}`}>
            <input type="checkbox" checked={filters.dietary.includes(d)} onChange={() => toggle('dietary', d)} />
            {dietLabels[d]}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup label={t.priceSort}>
        {['lowHigh','highLow'].map(opt => (
          <label key={opt} className={`filter-label ${filters.priceSort===opt?'checked':''}`}>
            <input type="radio" name="sort" checked={filters.priceSort===opt} onChange={() => setSort(opt)} />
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

function FilterGroup({ label, children }) {
  const [open, setOpen] = uS(true);
  return (
    <div className="filter-group">
      <button className="filter-group-head" onClick={() => setOpen(o=>!o)}>
        {label}
        <span className={`filter-chevron ${open?'open':''}`}>▾</span>
      </button>
      <div className={`filter-group-body ${open?'open':''}`}>
        {children}
      </div>
    </div>
  );
}

// ── Product Card (Grid) ────────────────────────────────────────────────────────
function ProductCard({ t, product, inCart, inWish, onAdd, onWish, density }) {
  const [added, setAdded] = uS(false);
  const [hovered, setHovered] = uS(false);
  const [wishAnim, setWishAnim] = uS(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleWish = (e) => {
    e.stopPropagation();
    onWish(product);
    if (!inWish) { setWishAnim(true); setTimeout(() => setWishAnim(false), 600); }
  };

  const compact = density === 'compact';

  return (
    <div
      className={`product-card ${compact?'compact':''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Badges */}
      <div className="card-badges">
        {product.sale && <span className="badge-tag sale-tag">{t.saleTag}</span>}
        {product.isNew && <span className="badge-tag new-tag">{t.newTag}</span>}
      </div>

      {/* Wishlist button (always visible on mobile, hover on desktop) */}
      <button
        className={`wish-btn ${inWish?'active':''} ${wishAnim?'pop':''}`}
        onClick={handleWish}
        aria-label={t.wishlist}
      >
        <IconHeart s={16} fill={inWish?'var(--primary)':'none'} />
      </button>

      {/* Image area */}
      <div className="card-img-wrap">
        <div className="card-img" style={{
          background: `linear-gradient(145deg, ${product.bg} 0%, ${product.color}33 100%)`,
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
        }}>
          <span className="card-emoji">{product.emoji}</span>
          {/* Decorative circles */}
          <span className="card-deco-1" style={{ background: product.color + '22' }} />
          <span className="card-deco-2" style={{ background: product.color + '15' }} />
        </div>

        {/* Hover overlay with CTA */}
        <div className={`card-overlay ${hovered?'visible':''}`}>
          <button
            className={`overlay-add-btn ${added?'added':''}`}
            onClick={handleAdd}
          >
            {added ? t.added : t.addToCart}
          </button>
        </div>
      </div>

      {/* Card info */}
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

// ── Product List Item ──────────────────────────────────────────────────────────
function ProductListItem({ t, product, inCart, inWish, onAdd, onWish }) {
  const [added, setAdded] = uS(false);
  const handleAdd = () => { onAdd(product); setAdded(true); setTimeout(() => setAdded(false), 1200); };

  return (
    <div className="list-item">
      <div className="list-img" style={{
        background: `linear-gradient(145deg, ${product.bg} 0%, ${product.color}33 100%)`,
        fontSize:'2rem', display:'flex', alignItems:'center', justifyContent:'center',
        flexShrink:0,
      }}>
        {product.emoji}
      </div>
      <div className="list-info">
        <div style={{ display:'flex', gap:'6px', alignItems:'center', marginBottom:'2px' }}>
          <span style={{ fontSize:'0.9rem' }}>{product.flag}</span>
          <span className="card-brand">{product.brand}</span>
          {product.sale && <span className="badge-tag sale-tag">{t.saleTag}</span>}
          {product.isNew && <span className="badge-tag new-tag">{t.newTag}</span>}
        </div>
        <div className="card-name" style={{ marginBottom:'4px' }}>{product.name}</div>
        <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
          {product.dietary.map(d => <span key={d} className="diet-chip">{d}</span>)}
        </div>
      </div>
      <div className="list-actions">
        <div className="card-price">${product.price.toFixed(2)}</div>
        <div className="card-pts">+{product.pts} {t.ptsLabel}</div>
        <div style={{ display:'flex', gap:'6px', marginTop:'6px' }}>
          <button className={`wish-btn ${inWish?'active':''}`} style={{ position:'static' }} onClick={() => onWish(product)}>
            <IconHeart s={16} fill={inWish?'var(--primary)':'none'}/>
          </button>
          <button className={`list-add-btn ${added?'added':''}`} onClick={handleAdd}>
            {added ? t.added : t.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Product Grid ───────────────────────────────────────────────────────────────
function ProductGrid({ t, products, cart, wishlist, view, onAdd, onWish, density }) {
  const cartIds = cart.map(i => i.id);
  const wishIds = wishlist.map(i => i.id);

  if (products.length === 0) {
    return (
      <div className="no-results">
        <div style={{ fontSize:'3rem', marginBottom:'12px' }}>🔍</div>
        <p>No products match your filters.</p>
        <p style={{ fontSize:'0.85rem', opacity:0.6, marginTop:'4px' }}>Try adjusting your selection.</p>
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
    <div className={`product-grid ${density==='compact'?'compact':''}`}>
      {products.map(p => (
        <ProductCard key={p.id} t={t} product={p} density={density}
          inCart={cartIds.includes(p.id)} inWish={wishIds.includes(p.id)}
          onAdd={onAdd} onWish={onWish} />
      ))}
    </div>
  );
}

// ── Shop Controls Bar ──────────────────────────────────────────────────────────
function ShopControls({ t, count, view, setView, onFilterOpen }) {
  return (
    <div className="shop-controls">
      <div className="shop-count">
        <strong>{count}</strong> {t.results}
      </div>
      <div className="shop-controls-right">
        <button className="mobile-filter-btn" onClick={onFilterOpen}>
          <IconFilter s={15}/> {t.filterBtn}
        </button>
        <div className="view-toggle">
          <button className={`view-btn ${view==='grid'?'active':''}`} onClick={() => setView('grid')} title={t.gridView}>
            <IconGrid s={16}/>
          </button>
          <button className={`view-btn ${view==='list'?'active':''}`} onClick={() => setView('list')} title={t.listView}>
            <IconList s={16}/>
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FilterSidebar, ProductGrid, ShopControls, IconGrid, IconList, IconFilter });
