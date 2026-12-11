'use client';
import Link from 'next/link';
import { useApp } from '@/components/providers';

export default function NotFound() {
  const { t } = useApp();
  return (
    <div className="wrap empty-state" style={{ paddingBlock: 130 }}>
      <p className="kicker">404</p>
      <h3 className="display" style={{ fontSize: 'clamp(34px,5vw,64px)', marginTop: 10 }}>{t('404.title')}</h3>
      <p>{t('404.sub')}</p>
      <div style={{ marginTop: 26 }}><Link href="/shop" className="btn">{t('404.cta')}</Link></div>
    </div>
  );
}
