'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/components/providers';
import { Reveal, Icon } from '@/components/ui';
import { ProductCard } from '@/components/product-card';
import { PRODUCTS, IMG, asset } from '@/lib/products';

export default function Home() {
  const { t, lang } = useApp();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);

  const newArrivals = PRODUCTS.filter((p) => p.tags.includes('new')).slice(0, 4);
  const best = PRODUCTS.filter((p) => p.tags.includes('bestseller')).slice(0, 4);

  const submit = (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    setMsg(ok ? 'ok' : 'bad');
    if (ok) setEmail('');
  };

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <img src={asset(IMG.hero)} alt={lang === 'ar' ? 'حملة رَمْل — صيف في القاهرة' : 'RAML campaign — summer in Cairo'} width="2000" height="1125" />
        </div>
        <div className="hero-meta">SS26 · {lang === 'ar' ? 'القاهرة' : 'CAIRO'}</div>
        <div className="hero-copy">
          <p className="kicker">{t('home.kicker')}</p>
          <h1 className="display">{t('home.heroTitle')}</h1>
          <p>{t('home.heroSub')}</p>
          <div className="hero-ctas">
            <Link href="/shop" className="btn btn-light">{t('home.ctaShop')}</Link>
            <Link href="#lookbook" className="btn btn-ghost" style={{ color: '#fbf8f2', borderColor: 'rgba(251,248,242,0.5)' }}>
              {t('home.ctaLookbook')}
            </Link>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <h2 className="display">{t('home.newTitle')}</h2>
              <p className="sub">{t('home.newSub')}</p>
            </div>
            <Link href="/shop?sort=new" className="textlink">
              {t('home.viewAll')} <Icon name="arrow" size={16} />
            </Link>
          </div>
        </Reveal>
        <div className="grid-products">
          {newArrivals.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <ProductCard p={p} priority={i < 2} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-tight wrap">
        <Reveal>
          <div className="section-head">
            <h2 className="display">{t('home.catTitle')}</h2>
          </div>
        </Reveal>
        <div className="cat-grid">
          <Reveal>
            <Link href="/shop?cat=women" className="cat-tile">
              <img src={asset(IMG.catW)} alt={t('m.women')} loading="lazy" width="900" height="1125" />
              <div className="cat-tile-copy">
                <h3>{t('m.women')}</h3>
                <span>{t('m.womenSub')}</span>
                <div className="textlink">{t('home.viewAll')} <Icon name="arrow" size={16} /></div>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Link href="/shop?cat=men" className="cat-tile">
              <img src={asset(IMG.catM)} alt={t('m.men')} loading="lazy" width="900" height="1125" />
              <div className="cat-tile-copy">
                <h3>{t('m.men')}</h3>
                <span>{t('m.menSub')}</span>
                <div className="textlink">{t('home.viewAll')} <Icon name="arrow" size={16} /></div>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.16}>
            <Link href="/shop?cat=accessories" className="cat-tile">
              <img src={asset(IMG.flatBag)} alt={t('m.accessories')} loading="lazy" width="900" height="1125" />
              <div className="cat-tile-copy">
                <h3>{t('m.accessories')}</h3>
                <span>{t('m.accSub')}</span>
                <div className="textlink">{t('home.viewAll')} <Icon name="arrow" size={16} /></div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <Reveal>
          <div className="editorial">
            <div className="editorial-media">
              <img src={asset(IMG.atelier)} alt={t('home.editTitle')} loading="lazy" width="1500" height="1000" />
            </div>
            <div className="editorial-copy">
              <p className="kicker">{t('home.editKicker')}</p>
              <h2 className="display">{t('home.editTitle')}</h2>
              <p>{t('home.editBody')}</p>
              <div style={{ marginTop: 8 }}>
                <Link href="/about" className="textlink" style={{ color: '#f7f2e9' }}>
                  {t('home.editCta')} <Icon name="arrow" size={16} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section-tight wrap">
        <Reveal>
          <div className="section-head">
            <div>
              <h2 className="display">{t('home.bestTitle')}</h2>
              <p className="sub">{t('home.bestSub')}</p>
            </div>
            <Link href="/shop" className="textlink">{t('home.viewAll')} <Icon name="arrow" size={16} /></Link>
          </div>
        </Reveal>
        <div className="grid-products">
          {best.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap" id="lookbook">
        <Reveal>
          <div className="section-head">
            <div>
              <h2 className="display">{t('home.lookTitle')}</h2>
              <p className="sub">{t('home.lookSub')}</p>
            </div>
          </div>
        </Reveal>
        <div className="strip">
          <Reveal>
            <figure>
              <img src={asset(IMG.lookbook)} alt="Lookbook 01" loading="lazy" width="1200" height="1600" />
              <figcaption>01 — {lang === 'ar' ? 'الفناء' : 'The courtyard'}</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.08}>
            <figure>
              <img src={asset(IMG.w2)} alt="Lookbook 02" loading="lazy" width="1200" height="1600" />
              <figcaption>02 — {lang === 'ar' ? 'فستان طيني' : 'Clay dress'}</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.16}>
            <figure>
              <img src={asset(IMG.m1)} alt="Lookbook 03" loading="lazy" width="1200" height="1600" />
              <figcaption>03 — {lang === 'ar' ? 'أوفرشيرت زيتوني' : 'Olive overshirt'}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="news">
        <div className="wrap news-inner">
          <Reveal>
            <div>
              <p className="kicker">{t('foot.news')}</p>
              <h2 className="display" style={{ marginTop: 10 }}>{t('home.newsTitle')}</h2>
              <p>{t('home.newsSub')}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <form className="news-form" onSubmit={submit} noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setMsg(null); }}
                placeholder={t('home.newsPh')}
                aria-label={t('home.newsPh')}
              />
              <button type="submit" className="btn">{t('home.newsCta')}</button>
            </form>
            {msg && <p className={`news-msg${msg === 'bad' ? ' bad' : ''}`}>{msg === 'ok' ? t('home.newsOk') : t('home.newsBad')}</p>}
          </Reveal>
        </div>
      </section>
    </>
  );
}
