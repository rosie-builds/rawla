'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/components/providers';
import { Icon } from '@/components/ui';
import { useCoupon, shippingFor, orderRef, saveOrder } from '@/lib/store';
import { bySlug, COLORS, asset } from '@/lib/products';

const GOVS = [
  ['cairo', 'القاهرة', 'Cairo'], ['giza', 'الجيزة', 'Giza'], ['alex', 'الإسكندرية', 'Alexandria'],
  ['dakahlia', 'الدقهلية', 'Dakahlia'], ['sharqia', 'الشرقية', 'Sharqia'], ['qalyubia', 'القليوبية', 'Qalyubia'],
  ['gharbia', 'الغربية', 'Gharbia'], ['monufia', 'المنوفية', 'Monufia'], ['beheira', 'البحيرة', 'Beheira'],
  ['ismailia', 'الإسماعيلية', 'Ismailia'], ['portsaid', 'بورسعيد', 'Port Said'], ['suez', 'السويس', 'Suez'],
  ['fayoum', 'الفيوم', 'Fayoum'], ['minya', 'المنيا', 'Minya'], ['asyut', 'أسيوط', 'Asyut'],
  ['sohag', 'سوهاج', 'Sohag'], ['qena', 'قنا', 'Qena'], ['luxor', 'الأقصر', 'Luxor'], ['aswan', 'أسوان', 'Aswan'],
  ['redsea', 'البحر الأحمر', 'Red Sea'], ['matrouh', 'مطروح', 'Matrouh'], ['northsinai', 'شمال سيناء', 'North Sinai'],
  ['southsinai', 'جنوب سيناء', 'South Sinai'], ['newvalley', 'الوادي الجديد', 'New Valley'],
];

export default function CheckoutPage() {
  const { t, lang, cart } = useApp();
  const router = useRouter();
  const coupon = useCoupon(cart.subtotal);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [form, setForm] = useState({
    first: '', last: '', email: '', phone: '', addr1: '', addr2: '', city: '', gov: 'cairo', postal: '',
  });
  const [method, setMethod] = useState('standard');
  const [pay, setPay] = useState('card');

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: null }));
  };

  const lines = cart.items.map((l) => ({ ...l, p: bySlug(l.slug) })).filter((l) => l.p);
  const discount = coupon.result.ok ? coupon.result.discount : 0;
  const ship = shippingFor(cart.subtotal, form.gov, method === 'express');
  const codFee = pay === 'cod' ? 25 : 0;
  const total = Math.max(0, cart.subtotal - discount) + ship + codFee;

  const validateStep1 = () => {
    const e = {};
    if (!form.first.trim()) e.first = t('co.required');
    if (!form.last.trim()) e.last = t('co.required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) e.email = t('co.badEmail');
    if (!/^[0-9+\s()-]{9,}$/.test(form.phone)) e.phone = t('co.badPhone');
    if (!form.addr1.trim()) e.addr1 = t('co.required');
    if (!form.city.trim()) e.city = t('co.required');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 1 && !validateStep1()) return;
    setStep((s) => Math.min(3, s + 1));
  };

  const place = () => {
    if (placing || lines.length === 0) return;
    setPlacing(true);
    const ref = orderRef();
    const order = {
      ref,
      date: new Date().toISOString(),
      items: lines.map((l) => ({ slug: l.slug, size: l.size, color: l.color, qty: l.qty, price: l.p.price, name: l.p[lang].name, img: l.p.images[0] })),
      subtotal: cart.subtotal,
      discount,
      coupon: coupon.result.ok ? coupon.result.code : null,
      shipping: ship,
      codFee,
      total,
      method,
      pay,
      address: { ...form },
      eta: method === 'express' ? '1–2' : '2–4',
    };
    saveOrder(order);
    cart.clear();
    setTimeout(() => router.push(`/order/?ref=${ref}`), 350);
  };

  if (lines.length === 0 && !placing) {
    return (
      <div className="wrap empty-state" style={{ paddingBlock: 120 }}>
        <h3>{t('cart.empty')}</h3>
        <p>{t('co.emptyCart')}</p>
        <div style={{ marginTop: 20 }}><Link href="/shop" className="btn">{t('cart.emptyCta')}</Link></div>
      </div>
    );
  }

  return (
    <>
      <div className="wrap page-head">
        <h1 className="display">{t('co.title')}</h1>
      </div>
      <div className="wrap co-layout">
        <div>
          <div className="steps">
            <div className="step" data-state={step === 1 ? 'on' : 'done'}><span className="n">1</span>{t('co.step1')}</div>
            <span className="sep" />
            <div className="step" data-state={step === 2 ? 'on' : step > 2 ? 'done' : 'idle'}><span className="n">2</span>{t('co.step2')}</div>
            <span className="sep" />
            <div className="step" data-state={step === 3 ? 'on' : 'idle'}><span className="n">3</span>{t('co.step3')}</div>
          </div>

          {step === 1 && (
            <div className="co-card">
              <h2>{t('co.contact')}</h2>
              <div className="form-grid">
                <label className="field">
                  <span>{t('co.first')}</span>
                  <input name="first" value={form.first} onChange={set('first')} aria-invalid={!!errors.first} autoComplete="given-name" />
                  {errors.first && <span className="err">{errors.first}</span>}
                </label>
                <label className="field">
                  <span>{t('co.last')}</span>
                  <input name="last" value={form.last} onChange={set('last')} aria-invalid={!!errors.last} autoComplete="family-name" />
                  {errors.last && <span className="err">{errors.last}</span>}
                </label>
                <label className="field">
                  <span>{t('co.email')}</span>
                  <input type="email" name="email" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} autoComplete="email" placeholder="name@example.com" />
                  {errors.email && <span className="err">{errors.email}</span>}
                </label>
                <label className="field">
                  <span>{t('co.phone')}</span>
                  <input type="tel" name="phone" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} autoComplete="tel" placeholder="01xxxxxxxxx" dir="ltr" />
                  {errors.phone && <span className="err">{errors.phone}</span>}
                </label>
                <label className="field full">
                  <span>{t('co.addr1')}</span>
                  <input name="addr1" value={form.addr1} onChange={set('addr1')} aria-invalid={!!errors.addr1} autoComplete="address-line1" />
                  {errors.addr1 && <span className="err">{errors.addr1}</span>}
                </label>
                <label className="field full">
                  <span>{t('co.addr2')}</span>
                  <input name="addr2" value={form.addr2} onChange={set('addr2')} autoComplete="address-line2" />
                </label>
                <label className="field">
                  <span>{t('co.city')}</span>
                  <input name="city" value={form.city} onChange={set('city')} aria-invalid={!!errors.city} autoComplete="address-level2" />
                  {errors.city && <span className="err">{errors.city}</span>}
                </label>
                <label className="field">
                  <span>{t('co.gov')}</span>
                  <select name="gov" value={form.gov} onChange={set('gov')} autoComplete="address-level1">
                    {GOVS.map(([id, ar, en]) => (<option key={id} value={id}>{lang === 'ar' ? ar : en}</option>))}
                  </select>
                </label>
                <label className="field">
                  <span>{t('co.postal')}</span>
                  <input name="postal" value={form.postal} onChange={set('postal')} autoComplete="postal-code" dir="ltr" />
                </label>
              </div>
              <div className="co-actions">
                <Link href="/cart" className="btn btn-ghost">{t('co.back')}</Link>
                <button className="btn" onClick={next}>{t('co.next')}</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="co-card">
              <h2>{t('co.method')}</h2>
              {[
                { id: 'standard', title: t('co.standard'), sub: t('co.standardEta'), price: shippingFor(cart.subtotal, form.gov, false) },
                { id: 'express', title: t('co.express'), sub: t('co.expressEta'), price: shippingFor(cart.subtotal, form.gov, true) },
              ].map((m) => (
                <div key={m.id} className="radio-card" data-on={method === m.id ? 'true' : 'false'} onClick={() => setMethod(m.id)} role="radio" aria-checked={method === m.id} tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setMethod(m.id); }}>
                  <span className="dot" />
                  <div className="rc-body">
                    <div className="rc-title">{m.title}</div>
                    <div className="rc-sub">{m.sub}</div>
                  </div>
                  <div className="rc-price">{m.price === 0 ? t('cart.free') : `${m.price} ${lang === 'ar' ? 'ج.م' : 'EGP'}`}</div>
                </div>
              ))}
              <p className="muted" style={{ fontSize: 12, marginTop: 10 }}>{t('p.shippingBody')}</p>
              <div className="co-actions">
                <button className="btn btn-ghost" onClick={() => setStep(1)}>{t('co.back')}</button>
                <button className="btn" onClick={next}>{t('co.next')}</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="co-card">
              <h2>{t('co.payment')}</h2>
              <div className="radio-card" data-on={pay === 'card' ? 'true' : 'false'} onClick={() => setPay('card')}>
                <span className="dot" />
                <div className="rc-body"><div className="rc-title">{t('co.card')}</div><div className="rc-sub">Visa · Mastercard · Meeza</div></div>
              </div>
              {pay === 'card' && (
                <div className="form-grid" style={{ marginBlock: 14 }}>
                  <label className="field full"><span>{t('co.cardNo')}</span><input placeholder="4242 4242 4242 4242" inputMode="numeric" dir="ltr" /></label>
                  <label className="field"><span>{t('co.exp')}</span><input placeholder="MM / YY" dir="ltr" /></label>
                  <label className="field"><span>{t('co.cvc')}</span><input placeholder="123" inputMode="numeric" dir="ltr" /></label>
                  <label className="field full"><span>{t('co.cardName')}</span><input placeholder="MO SHA" dir="ltr" /></label>
                </div>
              )}
              <div className="radio-card" data-on={pay === 'cod' ? 'true' : 'false'} onClick={() => setPay('cod')}>
                <span className="dot" />
                <div className="rc-body"><div className="rc-title">{t('co.cod')}</div><div className="rc-sub">+25 {lang === 'ar' ? 'ج.م' : 'EGP'}</div></div>
              </div>
              <div className="pay-note" style={{ marginTop: 14 }}>
                <Icon name="info" size={16} />
                <span>{t('co.payNote')}</span>
              </div>
              <div className="co-actions">
                <button className="btn btn-ghost" onClick={() => setStep(2)}>{t('co.back')}</button>
                <button className="btn btn-clay" onClick={place} disabled={placing}>{placing ? t('m.loading') : t('co.place')}</button>
              </div>
            </div>
          )}
        </div>

        <aside className="co-aside">
          <div className="summary">
            <h2>{t('co.summary')}</h2>
            {lines.map((l) => (
              <div className="mini-line" key={l.id}>
                <img src={asset(l.p.images[0])} alt="" width="104" height="130" />
                <div className="ml-body">
                  {l.p[lang].name}
                  <div className="ml-sub">{l.size === 'ONE' ? t('m.oneSize') : l.size} · {COLORS[l.color][lang]} · ×{l.qty}</div>
                </div>
                <div className="ml-price">{(l.p.price * l.qty).toLocaleString('en-US')}</div>
              </div>
            ))}
            <div className="sum-row" style={{ marginTop: 10 }}><span>{t('cart.subtotal')}</span><span>{cart.subtotal.toLocaleString('en-US')} {lang === 'ar' ? 'ج.م' : 'EGP'}</span></div>
            {discount > 0 && <div className="sum-row"><span>{t('cart.discount')}</span><span className="neg">−{discount.toLocaleString('en-US')}</span></div>}
            <div className="sum-row"><span>{t('cart.shipping')}</span><span>{ship === 0 ? t('cart.free') : `${ship} ${lang === 'ar' ? 'ج.م' : 'EGP'}`}</span></div>
            {codFee > 0 && <div className="sum-row"><span>COD</span><span>+{codFee}</span></div>}
            <div className="sum-row total"><span>{t('cart.total')}</span><span>{total.toLocaleString('en-US')} {lang === 'ar' ? 'ج.م' : 'EGP'}</span></div>
            <p className="demo-line"><Icon name="info" size={14} /><span>{t('co.demoBanner')}</span></p>
          </div>
        </aside>
      </div>
    </>
  );
}
