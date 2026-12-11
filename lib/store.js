'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { COUPONS, FREE_SHIPPING, PRODUCTS, bySlug } from './products';

const K_CART = 'rawla.cart.v1';
const K_WISH = 'rawla.wish.v1';
const K_LANG = 'rawla.lang.v1';
const K_ORDER = 'rawla.orders.v1';
const K_PROFILE = 'rawla.profile.v1';
const K_COUPON = 'rawla.coupon.v1';

export function readLS(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
export function writeLS(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export const lineId = (slug, size, color) => `${slug}::${size}::${color}`;

export function useCart() {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setItems(readLS(K_CART, []));
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) writeLS(K_CART, items);
  }, [items, ready]);

  const add = useCallback((slug, size, color, qty = 1) => {
    setItems((prev) => {
      const id = lineId(slug, size, color);
      const found = prev.find((l) => l.id === id);
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(9, l.qty + qty) } : l));
      return [...prev, { id, slug, size, color, qty }];
    });
  }, []);
  const setQty = useCallback((id, qty) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(9, qty) } : l))
    );
  }, []);
  const remove = useCallback((id) => setItems((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((n, l) => n + l.qty, 0);
  const subtotal = items.reduce((n, l) => {
    const p = bySlug(l.slug);
    return n + (p ? p.price * l.qty : 0);
  }, 0);
  return { items, ready, add, setQty, remove, clear, count, subtotal };
}

export function useWishlist() {
  const [ids, setIds] = useState([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setIds(readLS(K_WISH, []));
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) writeLS(K_WISH, ids);
  }, [ids, ready]);
  const toggle = useCallback((slug) => {
    setIds((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }, []);
  const has = useCallback((slug) => ids.includes(slug), [ids]);
  return { ids, ready, toggle, has, count: ids.length };
}

export function useCoupon(subtotal) {
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(null);
  useEffect(() => {
    const saved = readLS(K_COUPON, '');
    if (saved) setApplied(saved);
  }, []);
  const result = useMemo(() => {
    if (!applied) return { ok: false, discount: 0, reason: null };
    const c = COUPONS[applied];
    if (!c) return { ok: false, discount: 0, reason: 'bad' };
    if (c.min && subtotal < c.min) return { ok: false, discount: 0, reason: 'min', min: c.min };
    const discount = c.type === 'percent' ? Math.round((subtotal * c.value) / 100) : c.value;
    return { ok: true, discount, code: applied, value: c.value };
  }, [applied, subtotal]);
  const apply = useCallback((raw) => {
    const c = String(raw || '').trim().toUpperCase();
    if (!COUPONS[c]) {
      setApplied(null);
      writeLS(K_COUPON, '');
      return { ok: false, reason: 'bad' };
    }
    setApplied(c);
    writeLS(K_COUPON, c);
    return { ok: true, reason: null };
  }, []);
  const clearCoupon = useCallback(() => {
    setApplied(null);
    writeLS(K_COUPON, '');
  }, []);
  return { applied, result, apply, clear: clearCoupon };
}

export function shippingFor(subtotal, gov, express) {
  if (subtotal >= FREE_SHIPPING) return 0;
  const base = gov === 'cairo' || gov === 'giza' ? 60 : 90;
  return express ? base + 80 : base;
}

export function orderRef() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `RAML-${s}`;
}

export function saveOrder(order) {
  const all = readLS(K_ORDER, []);
  writeLS(K_ORDER, [order, ...all].slice(0, 20));
}
export function getOrders() {
  return readLS(K_ORDER, []);
}
export function getProfile() {
  return readLS(K_PROFILE, { name: '', email: '', phone: '' });
}
export function saveProfile(p) {
  writeLS(K_PROFILE, p);
}
export function allProducts() {
  return PRODUCTS;
}
