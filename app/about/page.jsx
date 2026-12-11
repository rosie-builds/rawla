'use client';
import Link from 'next/link';
import { useApp } from '@/components/providers';
import { Reveal, Icon } from '@/components/ui';
import { IMG, asset } from '@/lib/products';

export default function AboutPage() {
  const { t, lang } = useApp();
  return (
    <>
      <div className="wrap about-hero">
        <Reveal>
          <div>
            <p className="kicker">{t('about.kicker')}</p>
            <h1 className="display">{t('about.title')}</h1>
            <p>{t('about.p1')}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="media">
            <img src={asset(IMG.w2)} alt={t('about.title')} width="1000" height="1250" />
          </div>
        </Reveal>
      </div>

      <section className="section wrap">
        <div className="values">
          {['v1', 'v2', 'v3'].map((v, i) => (
            <Reveal key={v} delay={i * 0.07}>
              <div className="value">
                <h3>{t(`about.${v}t`)}</h3>
                <p>{t(`about.${v}b`)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-band">
        <div className="wrap inner">
          <Reveal>
            <div className="media">
              <img src={asset(IMG.atelier)} alt={t('about.atelier')} width="1500" height="1000" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <p className="kicker">{t('about.atelier')}</p>
              <h2 className="display" style={{ fontSize: 'clamp(26px,3.4vw,44px)', marginBlock: '10px 14px' }}>{t('about.p2')}</h2>
              <p style={{ color: 'var(--ink-2)', fontSize: 14.5 }}>{t('about.p3')}</p>
              <p style={{ marginTop: 16, fontSize: 13.5 }}>{t('about.atelierBody')}</p>
              <div style={{ marginTop: 22 }}>
                <Link href="/contact" className="textlink">{t('nav.contact')} <Icon name="arrow" size={16} /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section wrap">
        <Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(16px,3vw,40px)', alignItems: 'center' }}>
            <div className="media" style={{ aspectRatio: '3/2', overflow: 'hidden', borderRadius: 2, background: 'var(--sand)' }}>
              <img src={asset(IMG.detail)} alt="" width="1200" height="800" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <p className="kicker">{t('about.made')}</p>
              <h2 className="display" style={{ fontSize: 'clamp(24px,3vw,38px)', marginBlock: '10px 12px' }}>
                {lang === 'ar' ? 'من ٣٠ إلى ٦٠ قطعة' : 'Thirty to sixty pieces'}
              </h2>
              <p className="muted" style={{ fontSize: 14 }}>{t('home.editBody')}</p>
              <div style={{ marginTop: 20 }}><Link href="/shop" className="btn">{t('home.ctaShop')}</Link></div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
