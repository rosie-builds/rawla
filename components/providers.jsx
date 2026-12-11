'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { t as translate } from '@/lib/i18n';
import { useCart, useWishlist } from '@/lib/store';

const AppCtx = createContext(null);
const LANG_KEY = 'rawla.lang.v1';

export function Providers({ children }) {
  const [lang, setLangState] = useState('ar');
  const [toastMsg, setToastMsg] = useState(null);
  const cart = useCart();
  const wish = useWishlist();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'ar') setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem(LANG_KEY, l); } catch {}
  }, []);
  const toggleLang = useCallback(() => setLang(lang === 'ar' ? 'en' : 'ar'), [lang, setLang]);

  const toast = useCallback((msg, href) => {
    setToastMsg({ msg, href, id: Date.now() });
  }, []);
  useEffect(() => {
    if (!toastMsg) return;
    const id = setTimeout(() => setToastMsg(null), 3200);
    return () => clearTimeout(id);
  }, [toastMsg]);

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, dir: lang === 'ar' ? 'rtl' : 'ltr', isAR: lang === 'ar', t: (k, v) => translate(lang, k, v), toast, toastMsg, cart, wish }),
    [lang, setLang, toggleLang, toast, toastMsg, cart, wish]
  );
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp outside provider');
  return c;
}
