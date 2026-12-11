'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useApp } from '@/components/providers';
import { getOrders, getProfile, saveProfile } from '@/lib/store';

export default function AccountPage() {
  const { t, lang, wish, cart } = useApp();
  const [tab, setTab] = useState('orders');
  const [profile, setProfile] = useState({ name: '', email: '', phone: '' });
  const [orders, setOrders] = useState([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProfile(getProfile());
    setOrders(getOrders());
  }, []);

  const submit = (e) => {
    e.preventDefault();
    saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };
  const egp = lang === 'ar' ? 'ج.م' : 'EGP';

  return (
    <>
      <div className="wrap page-head">
        <h1 className="display">{t('acc.title')}</h1>
        <p className="sub">{t('acc.stub')}</p>
      </div>
      <div className="wrap acc-layout">
        <nav className="acc-nav">
          <button data-on={tab === 'orders' ? 'true' : 'false'} onClick={() => setTab('orders')}>{t('acc.orders')} ({orders.length})</button>
          <button data-on={tab === 'profile' ? 'true' : 'false'} onClick={() => setTab('profile')}>{t('acc.profile')}</button>
          <Link href="/wishlist" style={{ padding: '10px 12px', fontSize: 13.5 }}>{t('acc.wish')} ({wish.count})</Link>
          <Link href="/cart" style={{ padding: '10px 12px', fontSize: 13.5 }}>{t('nav.cart')} ({cart.count})</Link>
        </nav>

        <div>
          {tab === 'orders' && (
            orders.length === 0 ? (
              <div className="empty-state" style={{ paddingBlock: 50 }}>
                <h3>{t('acc.noOrders')}</h3>
                <p>{t('acc.noOrdersSub')}</p>
                <div style={{ marginTop: 18 }}><Link href="/shop" className="btn">{t('cart.emptyCta')}</Link></div>
              </div>
            ) : (
              orders.map((o) => (
                <div className="order-row" key={o.ref}>
                  <div>
                    <div className="or-ref">{o.ref}</div>
                    <div className="or-meta">{new Date(o.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} · {o.items.length} {t('acc.items')}</div>
                  </div>
                  <div className="or-meta">{o.total.toLocaleString('en-US')} {egp}</div>
                  <span className="status-pill">{t('order.statusDemo')}</span>
                  <Link href={`/order/?ref=${o.ref}`} className="textlink" style={{ fontSize: 12 }}>{t('acc.view')}</Link>
                </div>
              ))
            )
          )}

          {tab === 'profile' && (
            <form className="co-card" onSubmit={submit} style={{ maxWidth: 560 }}>
              <div className="form-grid">
                <label className="field full">
                  <span>{t('acc.name')}</span>
                  <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} autoComplete="name" />
                </label>
                <label className="field full">
                  <span>{t('acc.email')}</span>
                  <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} autoComplete="email" dir="ltr" />
                </label>
                <label className="field full">
                  <span>{t('acc.phone')}</span>
                  <input type="tel" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} autoComplete="tel" dir="ltr" />
                </label>
              </div>
              <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
                <button className="btn" type="submit">{t('acc.save')}</button>
                {saved && <span className="coupon-msg ok" style={{ margin: 0 }}>{t('acc.saved')}</span>}
              </div>
              <p className="muted" style={{ fontSize: 12, marginTop: 14 }}>{t('acc.demo')}</p>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
