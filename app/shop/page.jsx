'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/components/providers';
import { Reveal, Icon } from '@/components/ui';
import { ProductCard } from '@/components/product-card';
import { PRODUCTS, CATEGORIES, COLORS, SIZE_ORDER, PRICE_BANDS } from '@/lib/products';

function ShopInner() {
  const { t, lang } = useApp();
  const params = useSearchParams();
  const [cat, setCat] = useState('all');
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [band, setBand] = useState('all');
  const [sort, setSort] = useState('featured');
  const [openFilters, setOpenFilters] = useState(false);

  useEffect(() => {
    const c = params.get('cat');
    const s = params.get('sort');
    if (c && CATEGORIES.includes(c)) setCat(c);
    if (s) setSort(s);
  }, [params]);

  const allSizes = useMemo(() => {
    const set = new Set();
    PRODUCTS.forEach((p) => Object.keys(p.sizes).forEach((s) => set.add(s)));
    return SIZE_ORDER.filter((s) => set.has(s));
  }, []);

  const filtered = useMemo(() => {
    const b = PRICE_BANDS.find((x) => x.id === band) || PRICE_BANDS[0];
    let list = PRODUCTS.filter((p) => {
      if (cat !== 'all' && p.cat !== cat) return false;
      if (band !== 'all' && (p.price < b.min || p.price > b.max)) return false;
      if (colors.length && !colors.some((c) => p.colors.includes(c))) return false;
      if (sizes.length) {
        const has = sizes.some((s) => p.sizes[s]);
        const anyInStock = Object.values(p.sizes).some(Boolean);
        if (!has) return false;
        if (!anyInStock) return false;
      }
      return true;
    });
    if (sort === 'low') list = [...list].sort((a, b2) => a.price - b2.price);
    else if (sort === 'high') list = [...list].sort((a, b2) => b2.price - a.price);
    else if (sort === 'new') list = [...list].sort((a, b2) => Number(b2.tags.includes('new')) - Number(a.tags.includes('new')));
    else list = [...list].sort((a, b2) => Number(b2.tags.includes('bestseller')) - Number(a.tags.includes('bestseller')));
    return list;
  }, [cat, sizes, colors, band, sort]);

  const toggle = (arr, set, v) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const activeCount = (cat !== 'all' ? 1 : 0) + sizes.length + colors.length + (band !== 'all' ? 1 : 0);
  const clearAll = () => { setCat('all'); setSizes([]); setColors([]); setBand('all'); };
  const catLabel = (c) => (c === 'all' ? t('shop.all') : t(`m.${c}`));

  const filters = (
    <div className={`filters${openFilters ? ' open' : ''}`}>
      <div className="fgroup">
        <h3>{t('shop.category')}</h3>
        {['all', ...CATEGORIES].map((c) => {
          const n = c === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c).length;
          return (
            <label key={c} className="fopt">
              <input type="radio" name="cat" checked={cat === c} onChange={() => setCat(c)} />
              <span>{catLabel(c)}</span>
              <span className="count">{n}</span>
            </label>
          );
        })}
      </div>
      <div className="fgroup">
        <h3>{t('shop.size')}</h3>
        <div className="size-opts">
          {allSizes.map((s) => (
            <button key={s} className="size-chip" data-on={sizes.includes(s) ? 'true' : 'false'} onClick={() => toggle(sizes, setSizes, s)}>
              {s === 'ONE' ? t('m.oneSize') : s}
            </button>
          ))}
        </div>
      </div>
      <div className="fgroup">
        <h3>{t('shop.colour')}</h3>
        <div className="colour-opts">
          {Object.entries(COLORS).map(([key, c]) => (
            <button
              key={key}
              className="colour-dot"
              data-on={colors.includes(key) ? 'true' : 'false'}
              style={{ background: c.hex }}
              onClick={() => toggle(colors, setColors, key)}
              aria-label={c[lang]}
              title={c[lang]}
            />
          ))}
        </div>
      </div>
      <div className="fgroup">
        <h3>{t('shop.price')}</h3>
        {PRICE_BANDS.map((b) => (
          <label key={b.id} className="fopt">
            <input type="radio" name="band" checked={band === b.id} onChange={() => setBand(b.id)} />
            <span>{t(`band.${b.id}`)}</span>
          </label>
        ))}
      </div>
      {activeCount > 0 && (
        <div style={{ marginTop: 16 }}>
          <button className="btn btn-ghost btn-sm btn-wide" onClick={clearAll}>{t('shop.clear')}</button>
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="shop-head">
        <div className="wrap">
          <h1 className="display">{t('shop.title')}</h1>
          <p className="muted" style={{ marginTop: 6 }}>{t('home.kicker')} · {PRODUCTS.length} {t('shop.results')}</p>
        </div>
      </div>
      <div className="wrap shop-layout">
        {filters}
        <div>
          <div className="shop-toolbar">
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-ghost btn-sm mobile-filter-btn" onClick={() => setOpenFilters((v) => !v)}>
                {openFilters ? t('nav.close') : t('shop.filters')}{activeCount > 0 ? ` (${activeCount})` : ''}
              </button>
              <span className="count-line">{filtered.length} {t('shop.results')}</span>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <label htmlFor="sort" className="count-line">{t('shop.sort')}</label>
              <select id="sort" className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">{t('shop.sort.featured')}</option>
                <option value="new">{t('shop.sort.new')}</option>
                <option value="low">{t('shop.sort.low')}</option>
                <option value="high">{t('shop.sort.high')}</option>
              </select>
            </div>
          </div>

          {activeCount > 0 && (
            <div className="chips">
              {cat !== 'all' && (
                <button className="chip" onClick={() => setCat('all')}>{catLabel(cat)} <Icon name="close" size={11} /></button>
              )}
              {sizes.map((s) => (
                <button key={s} className="chip" onClick={() => toggle(sizes, setSizes, s)}>{s === 'ONE' ? t('m.oneSize') : s} <Icon name="close" size={11} /></button>
              ))}
              {colors.map((c) => (
                <button key={c} className="chip" onClick={() => toggle(colors, setColors, c)}>{COLORS[c][lang]} <Icon name="close" size={11} /></button>
              ))}
              {band !== 'all' && (
                <button className="chip" onClick={() => setBand('all')}>{t(`band.${band}`)} <Icon name="close" size={11} /></button>
              )}
              <button className="chip" onClick={clearAll}>{t('shop.clear')}</button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>{t('shop.noResults')}</h3>
              <p>{t('shop.noResultsSub')}</p>
              <div style={{ marginTop: 20 }}>
                <button className="btn" onClick={clearAll}>{t('shop.clear')}</button>
              </div>
            </div>
          ) : (
            <div className="grid-products">
              {filtered.map((p, i) => (
                <Reveal key={p.slug} delay={Math.min(i, 6) * 0.04}>
                  <ProductCard p={p} priority={i < 2} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="wrap" style={{ paddingBlock: 120 }} />}>
      <ShopInner />
    </Suspense>
  );
}
