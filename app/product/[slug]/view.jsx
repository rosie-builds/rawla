'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useApp } from '@/components/providers';
import { Icon, Reveal } from '@/components/ui';
import { ProductCard } from '@/components/product-card';
import { bySlug, PRODUCTS, COLORS, asset } from '@/lib/products';

const GUIDE = [
  { s: 'XS', chest: '84–88', waist: '66–70', hips: '90–94' },
  { s: 'S', chest: '89–94', waist: '71–76', hips: '95–100' },
  { s: 'M', chest: '95–100', waist: '77–82', hips: '101–106' },
  { s: 'L', chest: '101–106', waist: '83–88', hips: '107–112' },
  { s: 'XL', chest: '107–114', waist: '89–96', hips: '113–120' },
];

export default function ProductView({ slug }) {
  const { t, lang, cart, wish, toast } = useApp();
  const p = bySlug(slug);
  const [img, setImg] = useState(0);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(p.colors[0]);
  const [open, setOpen] = useState('details');
  const [warn, setWarn] = useState(false);

  const related = useMemo(
    () => PRODUCTS.filter((x) => x.slug !== p.slug).sort((a, b) => (a.cat === p.cat ? -1 : 1) - (b.cat === p.cat ? -1 : 1)).slice(0, 4),
    [p.slug, p.cat]
  );
  const available = Object.entries(p.sizes).filter(([, v]) => v).map(([k]) => k);
  const anyStock = available.length > 0;
  const isOneSize = p.sizes.ONE !== undefined;
  const saved = wish.has(p.slug);
  const onSale = !!p.was;

  const addToCart = () => {
    if (!anyStock) return;
    if (!isOneSize && !size) { setWarn(true); return; }
    cart.add(p.slug, isOneSize ? 'ONE' : size, color, 1);
    toast(t('m.addedCart'), '/cart');
  };

  const acc = (id, label, body) => (
    <div className="acc-item" data-open={open === id ? 'true' : 'false'}>
      <button className="acc-head" onClick={() => setOpen(open === id ? null : id)} aria-expanded={open === id}>
        <span>{label}</span>
        <Icon name="plus" size={14} />
      </button>
      {open === id && <div className="acc-body">{body}</div>}
    </div>
  );

  return (
    <>
      <div className="wrap" style={{ paddingTop: 18 }}>
        <nav className="muted" style={{ fontSize: 12.5 }}>
          <Link href="/shop" className="link-underline">{t('nav.shop')}</Link>
          <span style={{ margin: '0 8px', opacity: 0.5 }}>/</span>
          <Link href={`/shop?cat=${p.cat}`} className="link-underline">{t(`m.${p.cat}`)}</Link>
        </nav>
      </div>
      <div className="wrap pdp">
        <div className="pdp-gallery">
          <div className="pdp-main">
            <img src={asset(p.images[img])} alt={p[lang].name} width="1000" height="1250" />
          </div>
          <div className="pdp-thumbs">
            {p.images.map((src, i) => (
              <button key={src + i} data-on={img === i ? 'true' : 'false'} onClick={() => setImg(i)} aria-label={`${p[lang].name} ${i + 1}`}>
                <img src={asset(src)} alt="" width="160" height="200" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-info">
          <div>
            <p className="kicker">{t(`m.${p.cat}`)}</p>
            <h1>{p[lang].name}</h1>
          </div>
          <div className="pdp-price">
            {onSale && <s>{p.was.toLocaleString('en-US')}</s>}
            <span>{p.price.toLocaleString('en-US')} {lang === 'ar' ? 'ج.م' : 'EGP'}</span>
            {onSale && <span className="off">-{Math.round((1 - p.price / p.was) * 100)}%</span>}
          </div>
          <p className="pdp-desc">{p[lang].short}</p>
          <p className="muted" style={{ fontSize: 12 }}>{t('p.tax')} · {p[lang].material}</p>

          <div className="pdp-block">
            <div className="row-label"><span>{t('p.colour')}</span><span className="muted" style={{ fontSize: 12.5 }}>{COLORS[color][lang]}</span></div>
            <div className="colour-opts">
              {p.colors.map((c) => (
                <button key={c} className="colour-dot" data-on={color === c ? 'true' : 'false'} style={{ background: COLORS[c].hex }} onClick={() => setColor(c)} aria-label={COLORS[c][lang]} title={COLORS[c][lang]} />
              ))}
            </div>
          </div>

          <div className="pdp-block">
            <div className="row-label">
              <span>{t('p.size')}</span>
              <button className="size-guide-btn" onClick={() => setOpen(open === 'guide' ? null : 'guide')}>{t('p.sizeGuide')}</button>
            </div>
            {isOneSize ? (
              <p className="muted" style={{ fontSize: 13 }}>{t('m.oneSize')}</p>
            ) : (
              <div className="pdp-sizes">
                {Object.entries(p.sizes).map(([s, inStock]) => (
                  <button
                    key={s}
                    className="size-chip"
                    data-on={size === s ? 'true' : 'false'}
                    data-oos={inStock ? 'false' : 'true'}
                    disabled={!inStock}
                    onClick={() => { setSize(s); setWarn(false); }}
                    aria-label={`${s}${inStock ? '' : ' — ' + t('p.soldOut')}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {open === 'guide' && (
              <div style={{ marginTop: 10 }}>
                <table className="size-table">
                  <thead>
                    <tr><th>{t('p.guideCol')}</th><th>{t('p.chest')}</th><th>{t('p.waist')}</th><th>{t('p.hips')}</th></tr>
                  </thead>
                  <tbody>
                    {GUIDE.map((r) => (
                      <tr key={r.s}><td>{r.s}</td><td>{r.chest}</td><td>{r.waist}</td><td>{r.hips}</td></tr>
                    ))}
                  </tbody>
                </table>
                <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>{t('p.guideNote')}</p>
              </div>
            )}
            {warn && <p className="pdp-note warn">{t('p.pickSizeFirst')}</p>}
            {!anyStock && <p className="pdp-note warn">{t('p.soldOut')}</p>}
          </div>

          <div className="pdp-actions">
            <button className="btn" onClick={addToCart} disabled={!anyStock}>{anyStock ? t('p.add') : t('p.soldOut')}</button>
            <button
              className="pdp-wish-btn"
              data-on={saved ? 'true' : 'false'}
              onClick={() => { wish.toggle(p.slug); toast(saved ? t('m.removedWish') : t('m.addedWish')); }}
              aria-label={saved ? t('p.unwish') : t('p.wish')}
            >
              <Icon name="heart" size={18} />
            </button>
          </div>

          <div className="accordion">
            {acc('details', t('p.details'), <>{p[lang].details}</>)}
            {acc('shipping', t('p.shipping'), <>{t('p.shippingBody')}</>)}
            {acc('care', t('p.care'), <>{t('p.careBody')}</>)}
          </div>
        </div>
      </div>

      <div className="sticky-buy">
        <div>
          <div className="price">{p.price.toLocaleString('en-US')} {lang === 'ar' ? 'ج.م' : 'EGP'}</div>
          <div className="muted" style={{ fontSize: 11 }}>{!isOneSize && !size ? t('p.pickSize') : (size || t('m.oneSize'))}</div>
        </div>
        <button className="btn" onClick={addToCart} disabled={!anyStock}>{anyStock ? t('p.add') : t('p.soldOut')}</button>
      </div>

      <section className="section-tight wrap" style={{ paddingBottom: 80 }}>
        <Reveal>
          <div className="section-head"><h2 className="display" style={{ fontSize: 32 }}>{t('p.related')}</h2></div>
        </Reveal>
        <div className="grid-products">
          {related.map((r, i) => (
            <Reveal key={r.slug} delay={i * 0.05}><ProductCard p={r} /></Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
