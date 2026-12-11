'use client';
import Link from 'next/link';
import { useApp } from '@/components/providers';

export default function Offline() {
  const { t } = useApp();
  return (
    <div className="wrap empty-state" style={{ paddingBlock: 130 }}>
      <p className="kicker">RAML</p>
      <h3 className="display" style={{ fontSize: 'clamp(32px,4.6vw,56px)', marginTop: 10 }}>{t('off.title')}</h3>
      <p>{t('off.sub')}</p>
      <div style={{ marginTop: 26, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="btn" onClick={() => location.reload()}>{t('off.cta')}</button>
        <Link href="/" className="btn btn-ghost">{t('404.cta')}</Link>
      </div>
    </div>
  );
}
