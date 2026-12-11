'use client';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/components/providers';
import { Icon } from '@/components/ui';
import { getOrders } from '@/lib/store';
import { COLORS, asset } from '@/lib/products';

function OrderInner() {
  const { t, lang } = useApp();
  const params = useSearchParams();
  const ref = params.get('ref');
  const [order, setOrder] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const all = getOrders();
    setOrder(all.find((o) => o.ref === ref) || null);
    setLoaded(true);
  }, [ref]);

  if (!loaded) return <div className="wrap" style={{ paddingBlock: 140 }} />;

  if (!order) {
    return (
      <div className="wrap empty-state" style={{ paddingBlock: 120 }}>
        <h3>{t('order.missing')}</h3>
        <p>{t('order.missingSub')}</p>
        <div style={{ marginTop: 20 }}><Link href="/shop" className="btn">{t('404.cta')}</Link></div>
      </div>
    );
  }

  const egp = lang === 'ar' ? 'ج.م' : 'EGP';
  return (
    <>
      <div className="wrap order-hero">
        <div className="tick"><Icon name="check" size={24} /></div>
        <h1 className="display">{t('order.thanks')}</h1>
        <p className="muted" style={{ marginTop: 8 }}>{t('order.sub')}</p>
        <div className="ref-box">
          <span>{t('order.ref')}</span>
          <strong>{order.ref}</strong>
        </div>
        <p className="muted" style={{ fontSize: 12.5, maxWidth: '48ch' }}>{t('order.refNote')}</p>
      </div>
      <div className="wrap order-grid">
        <div>
          <div className="info-card">
            <h3>{t('order.items')}</h3>
            {order.items.map((it, i) => (
              <div className="mini-line" key={i}>
                <img src={asset(it.img)} alt="" width="104" height="130" />
                <div className="ml-body">
                  {it.name}
                  <div className="ml-sub">{it.size === 'ONE' ? t('m.oneSize') : it.size} · {COLORS[it.color][lang]} · ×{it.qty}</div>
                </div>
                <div className="ml-price">{(it.price * it.qty).toLocaleString('en-US')}</div>
              </div>
            ))}
            <div className="sum-row" style={{ marginTop: 12 }}><span>{t('cart.subtotal')}</span><span>{order.subtotal.toLocaleString('en-US')} {egp}</span></div>
            {order.discount > 0 && <div className="sum-row"><span>{t('cart.discount')} {order.coupon ? `(${order.coupon})` : ''}</span><span className="neg">−{order.discount.toLocaleString('en-US')}</span></div>}
            <div className="sum-row"><span>{t('cart.shipping')}</span><span>{order.shipping === 0 ? t('cart.free') : `${order.shipping} ${egp}`}</span></div>
            {order.codFee > 0 && <div className="sum-row"><span>COD</span><span>+{order.codFee}</span></div>}
            <div className="sum-row total"><span>{t('cart.total')}</span><span>{order.total.toLocaleString('en-US')} {egp}</span></div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="info-card">
            <h3>{t('order.shipTo')}</h3>
            <p>{order.address.first} {order.address.last}</p>
            <p className="muted" style={{ fontSize: 13 }}>{order.address.addr1}{order.address.addr2 ? `, ${order.address.addr2}` : ''}</p>
            <p className="muted" style={{ fontSize: 13 }}>{order.address.city} · {order.address.gov}</p>
            <p className="muted" style={{ fontSize: 13, marginTop: 6 }} dir="ltr">{order.address.phone}</p>
            <p className="muted" style={{ fontSize: 13 }} dir="ltr">{order.address.email}</p>
          </div>
          <div className="info-card">
            <h3>{t('order.eta')}</h3>
            <p>{order.eta} {lang === 'ar' ? 'أيام عمل' : 'working days'}</p>
            <div className="kv" style={{ marginTop: 8 }}><span className="muted">{t('order.status')}</span><span className="status-pill">{t('order.statusDemo')}</span></div>
          </div>
          <div className="pay-note"><Icon name="info" size={16} /><span>{t('order.demo')}</span></div>
        </div>
      </div>
      <div className="wrap" style={{ paddingBottom: 90, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link href="/shop" className="btn">{t('order.continue')}</Link>
        <Link href="/account" className="btn btn-ghost">{t('order.viewAccount')}</Link>
      </div>
    </>
  );
}

export default function OrderPage() {
  return <Suspense fallback={<div className="wrap" style={{ paddingBlock: 140 }} />}><OrderInner /></Suspense>;
}
