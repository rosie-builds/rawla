'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/components/providers';
import { Icon } from '@/components/ui';
import { useCoupon, shippingFor } from '@/lib/store';
import { bySlug, COLORS, FREE_SHIPPING, asset } from '@/lib/products';

export default function CartPage() {
  const { t, lang, cart } = useApp();
  const coupon = useCoupon(cart.subtotal);
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState(null);
  const [gov, setGov] = useState('cairo');

  const lines = cart.items.map((l) => ({ ...l, p: bySlug(l.slug) })).filter((l) => l.p);
  const discount = coupon.result.ok ? coupon.result.discount : 0;
  const ship = shippingFor(cart.subtotal, gov, false);
  const total = Math.max(0, cart.subtotal - discount) + ship;
  const left = Math.max(0, FREE_SHIPPING - cart.subtotal);
  const pct = Math.min(100, Math.round((cart.subtotal / FREE_SHIPPING) * 100));

  const applyCode = (e) => {
    e.preventDefault();
    const r = coupon.apply(code);
    setMsg(r.ok ? 'ok' : 'bad');
    if (r.ok) setCode('');
  };

  return (
    <>
      <div className="wrap page-head">
        <h1 className="display">{t('cart.title')}</h1>
        <p className="sub">{cart.count > 0 ? `${cart.count} ${t('shop.results')}` : t('cart.demo')}</p>
      </div>
      <div className="wrap cart-layout">
        <div>
          {lines.length === 0 ? (
            <div className="empty-state" style={{ paddingBlock: 60 }}>
              <h3>{t('cart.empty')}</h3>
              <p>{t('cart.emptySub')}</p>
              <div style={{ marginTop: 20 }}><Link href="/shop" className="btn">{t('cart.emptyCta')}</Link></div>
            </div>
          ) : (
            <>
              <div className="freeship" style={{ marginBottom: 8 }}>
                <div className="freeship-bar"><i style={{ width: `${pct}%` }} /></div>
                <p>{left > 0 ? t('cart.freeLeft', { n: left.toLocaleString('en-US') }) : t('cart.freeDone')}</p>
              </div>
              {lines.map((l) => (
                <div className="line" key={l.id}>
                  <Link href={`/product/${l.p.slug}`} className="line-media">
                    <img src={asset(l.p.images[0])} alt={l.p[lang].name} width="200" height="250" />
                  </Link>
                  <div>
                    <Link href={`/product/${l.p.slug}`} className="line-name">{l.p[lang].name}</Link>
                    <div className="line-opts">
                      <span>{t('p.size')}: {l.size === 'ONE' ? t('m.oneSize') : l.size}</span>
                      <span>{t('p.colour')}: {COLORS[l.color][lang]}</span>
                    </div>
                    <div className="qty">
                      <button onClick={() => cart.setQty(l.id, l.qty - 1)} aria-label="-">−</button>
                      <span>{l.qty}</span>
                      <button onClick={() => cart.setQty(l.id, l.qty + 1)} aria-label="+">+</button>
                    </div>
                    <div><button className="line-remove" onClick={() => cart.remove(l.id)}>{t('cart.remove')}</button></div>
                  </div>
                  <div className="line-price">{(l.p.price * l.qty).toLocaleString('en-US')} {lang === 'ar' ? 'ج.م' : 'EGP'}</div>
                </div>
              ))}
              <div style={{ marginTop: 18 }}>
                <Link href="/shop" className="textlink">{t('cart.continue')} <Icon name="arrow" size={16} /></Link>
              </div>
            </>
          )}
        </div>

        <aside className="summary">
          <h2>{t('co.summary')}</h2>
          <div className="sum-row"><span>{t('cart.subtotal')}</span><span>{cart.subtotal.toLocaleString('en-US')} {lang === 'ar' ? 'ج.م' : 'EGP'}</span></div>
          {discount > 0 && <div className="sum-row"><span>{t('cart.discount')} ({coupon.result.code})</span><span className="neg">−{discount.toLocaleString('en-US')}</span></div>}
          <div className="sum-row"><span>{t('cart.shipping')}</span><span>{ship === 0 ? t('cart.free') : `${ship} ${lang === 'ar' ? 'ج.م' : 'EGP'}`}</span></div>
          <div className="sum-row total"><span>{t('cart.total')}</span><span>{total.toLocaleString('en-US')} {lang === 'ar' ? 'ج.م' : 'EGP'}</span></div>

          <form className="coupon-row" onSubmit={applyCode}>
            <input value={code} onChange={(e) => { setCode(e.target.value); setMsg(null); }} placeholder="RAML10" aria-label={t('cart.coupon')} />
            <button type="submit" className="btn btn-ghost btn-sm">{t('cart.apply')}</button>
          </form>
          {msg === 'ok' && <p className="coupon-msg ok">{t('cart.couponOk')}</p>}
          {msg === 'bad' && <p className="coupon-msg bad">{t('cart.couponBad')}</p>}
          {!coupon.result.ok && coupon.result.reason === 'min' && <p className="coupon-msg bad">{t('cart.couponMin', { n: coupon.result.min.toLocaleString('en-US') })}</p>}
          <p className="muted" style={{ fontSize: 11.5, marginTop: -2 }}>{t('cart.hint')}</p>

          <div style={{ marginTop: 16 }}>
            <label className="field">
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>{t('co.gov')}</span>
              <select value={gov} onChange={(e) => setGov(e.target.value)}>
                <option value="cairo">القاهرة / Cairo</option>
                <option value="giza">الجيزة / Giza</option>
                <option value="other">محافظات أخرى / Other</option>
              </select>
            </label>
          </div>

          <div style={{ marginTop: 16 }}>
            <Link href="/checkout" className={`btn btn-wide${lines.length === 0 ? ' disabled' : ''}`} aria-disabled={lines.length === 0}
              onClick={(e) => { if (lines.length === 0) e.preventDefault(); }}>
              {t('cart.checkout')}
            </Link>
          </div>
          <p className="demo-line"><Icon name="info" size={14} /><span>{t('cart.demo')}</span></p>
        </aside>
      </div>
    </>
  );
}
