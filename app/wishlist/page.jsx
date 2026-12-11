'use client';
import Link from 'next/link';
import { useApp } from '@/components/providers';
import { ProductCard } from '@/components/product-card';
import { bySlug } from '@/lib/products';

export default function WishlistPage() {
  const { t, wish } = useApp();
  const items = wish.ids.map(bySlug).filter(Boolean);

  return (
    <>
      <div className="wrap page-head">
        <h1 className="display">{t('wish.title')}</h1>
        <p className="sub">{items.length} {t('wish.count')}</p>
      </div>
      <div className="wrap" style={{ paddingBottom: 90 }}>
        {items.length === 0 ? (
          <div className="empty-state" style={{ paddingBlock: 70 }}>
            <h3>{t('wish.empty')}</h3>
            <p>{t('wish.emptySub')}</p>
            <div style={{ marginTop: 20 }}><Link href="/shop" className="btn">{t('cart.emptyCta')}</Link></div>
          </div>
        ) : (
          <div className="grid-products">
            {items.map((p) => (<ProductCard key={p.slug} p={p} />))}
          </div>
        )}
      </div>
    </>
  );
}
