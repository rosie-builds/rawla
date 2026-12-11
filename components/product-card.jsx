'use client';
import Link from 'next/link';
import { Icon } from './ui';
import { useApp } from './providers';
import { COLORS } from '@/lib/products';
import { asset } from '@/lib/products';

export function ProductCard({ p, priority = false, index = 0 }) {
  const { lang, t, cart, wish, toast } = useApp();
  const name = p[lang].name;
  const onSale = !!p.was;
  const firstAvailable = Object.entries(p.sizes).find(([, v]) => v);
  const canQuickAdd = p.cat !== 'accessories';

  const quickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!firstAvailable) return;
    cart.add(p.slug, firstAvailable[0], p.colors[0], 1);
    toast(t('m.addedCart'), '/cart');
  };
  const toggleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const on = wish.has(p.slug);
    wish.toggle(p.slug);
    toast(on ? t('m.removedWish') : t('m.addedWish'));
  };

  return (
    <article className="pcard">
      <Link href={`/product/${p.slug}`} className="pcard-media" aria-label={name}>
        <img className="main" src={asset(p.images[0])} alt={name} loading={priority ? 'eager' : 'lazy'} width="800" height="1000" />
        {p.images[1] && (
          <img className="alt" src={asset(p.images[1])} alt="" aria-hidden="true" loading="lazy" width="800" height="1000" />
        )}
        <div className="pcard-tags">
          {p.tags.includes('new') && <span className="tag ink">{t('m.new')}</span>}
          {onSale && <span className="tag clay">{t('m.sale')}</span>}
          {p.tags.includes('bestseller') && !onSale && <span className="tag">{t('m.best')}</span>}
        </div>
        <button
          className="pcard-wish"
          data-on={wish.has(p.slug) ? 'true' : 'false'}
          onClick={toggleWish}
          aria-label={wish.has(p.slug) ? t('p.unwish') : t('p.wish')}
        >
          <Icon name="heart" size={17} />
        </button>
        {canQuickAdd && (
          <div className="pcard-quick">
            <button onClick={quickAdd}>{t('p.add')}</button>
          </div>
        )}
      </Link>
      <div className="pcard-body">
        <div className="pcard-cat">{t(`m.${p.cat}`)}</div>
        <Link href={`/product/${p.slug}`} className="pcard-name">{name}</Link>
        <div className="pcard-meta">
          <div className="pcard-price">
            {onSale && <s>{p.was.toLocaleString('en-US')}</s>}
            <span>{p.price.toLocaleString('en-US')} {lang === 'ar' ? 'ج.م' : 'EGP'}</span>
          </div>
          <div className="pcard-swatches">
            {p.colors.map((c) => (
              <span key={c} className="swatch-dot" style={{ background: COLORS[c].hex }} title={COLORS[c][lang]} />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
