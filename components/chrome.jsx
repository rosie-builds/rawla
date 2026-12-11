'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Icon } from './ui';
import { useApp } from './providers';

const NAV = [
  { href: '/shop', key: 'nav.shop' },
  { href: '/shop?cat=women', key: 'nav.women' },
  { href: '/shop?cat=men', key: 'nav.men' },
  { href: '/shop?cat=accessories', key: 'nav.accessories' },
  { href: '/about', key: 'nav.about' },
  { href: '/contact', key: 'nav.contact' },
];

export function Header() {
  const { t, lang, toggleLang, cart, wish } = useApp();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`site-header${solid ? ' solid' : ''}`}>
        <div className="announce">
          <div className="wrap announce-inner">
            <span className="hide-sm">{t('ann.ship')}</span>
            <span className="announce-sep hide-sm" aria-hidden="true" />
            <span>{t('ann.returns')}</span>
            <span className="announce-sep hide-sm" aria-hidden="true" />
            <span className="demo-pill hide-sm">{t('m.demo')}</span>
          </div>
        </div>
        <div className="wrap header-inner">
          <div className="header-left">
            <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label={t('nav.menu')}>
              <Icon name="menu" />
            </button>
            <nav className="nav-links" aria-label="main">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} data-active={path === n.href.split('?')[0] ? 'true' : 'false'}>
                  {t(n.key)}
                </Link>
              ))}
            </nav>
          </div>
          <Link href="/" className="brand" aria-label={t('brand')}>
            {lang === 'ar' ? 'رَمْل' : 'RAML'}
            <small>CAIRO</small>
          </Link>
          <div className="header-right">
            <button className="lang-btn" onClick={toggleLang} aria-label={t('nav.lang')}>{t('nav.lang')}</button>
            <Link href="/wishlist" className="icon-btn wish-btn" aria-label={t('nav.wishlist')}>
              <Icon name="heart" />
              {wish.count > 0 && <span className="badge-count">{wish.count}</span>}
            </Link>
            <Link href="/account" className="icon-btn" aria-label={t('nav.account')}>
              <Icon name="user" />
            </Link>
            <Link href="/cart" className="icon-btn" aria-label={t('nav.cart')}>
              <Icon name="bag" />
              {cart.count > 0 && <span className="badge-count">{cart.count}</span>}
            </Link>
          </div>
        </div>
      </header>
      <Drawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function Drawer({ open, onClose }) {
  const { t, lang, toggleLang, cart } = useApp();
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawer-scrim"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            onClick={onClose}
          />
          <motion.aside
            className="drawer"
            initial={{ x: lang === 'ar' ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'ar' ? '100%' : '-100%' }}
            transition={{ duration: reduce ? 0 : 0.34, ease: [0.22, 0.61, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
          >
            <div className="drawer-head">
              <span className="brand" style={{ fontSize: 20 }}>{lang === 'ar' ? 'رَمْل' : 'RAML'}</span>
              <button className="icon-btn" onClick={onClose} aria-label={t('nav.close')}><Icon name="close" /></button>
            </div>
            <nav aria-label="mobile">
              {NAV.map((n) => (<Link key={n.href} href={n.href} onClick={onClose}>{t(n.key)}</Link>))}
              <Link href="/wishlist" onClick={onClose}>{t('nav.wishlist')}</Link>
              <Link href="/account" onClick={onClose}>{t('nav.account')}</Link>
            </nav>
            <div className="drawer-foot">
              <button className="lang-btn" onClick={toggleLang}>{t('nav.lang')}</button>
              <Link href="/cart" className="btn btn-wide" onClick={onClose}>{t('nav.cart')} ({cart.count})</Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  const { t } = useApp();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="brand">RAML</span>
            <p>{t('foot.tagline')}</p>
            <p style={{ marginTop: 14, fontSize: 12.5 }}>26 Brazil St, Zamalek, Cairo<br />{t('contact.hours')}</p>
          </div>
          <div className="footer-col">
            <h4>{t('foot.shop')}</h4>
            <ul>
              <li><Link href="/shop?cat=women">{t('nav.women')}</Link></li>
              <li><Link href="/shop?cat=men">{t('nav.men')}</Link></li>
              <li><Link href="/shop?cat=accessories">{t('nav.accessories')}</Link></li>
              <li><Link href="/shop?sort=new">{t('home.newTitle')}</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('foot.help')}</h4>
            <ul>
              <li><Link href="/contact">{t('foot.shipping')}</Link></li>
              <li><Link href="/contact">{t('foot.returns')}</Link></li>
              <li><Link href="/contact#faq">{t('foot.faq')}</Link></li>
              <li><Link href="/contact">{t('foot.sizeGuide')}</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('foot.company')}</h4>
            <ul>
              <li><Link href="/about">{t('nav.about')}</Link></li>
              <li><Link href="/contact">{t('nav.contact')}</Link></li>
              <li><Link href="/account">{t('nav.account')}</Link></li>
              <li><Link href="/wishlist">{t('nav.wishlist')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 RAML · {t('foot.rights')}</span>
          <span className="footer-demo">{t('foot.demo')}</span>
          <span>{t('foot.made')}</span>
        </div>
      </div>
    </footer>
  );
}

export function Toast() {
  const { toastMsg, t } = useApp();
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {toastMsg && (
        <motion.div
          key={toastMsg.id}
          className="toast"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
          transition={{ duration: reduce ? 0 : 0.28 }}
          role="status"
        >
          <Icon name="check" size={16} />
          <span>{toastMsg.msg}</span>
          {toastMsg.href && <Link href={toastMsg.href}>{t('m.viewCart')}</Link>}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
