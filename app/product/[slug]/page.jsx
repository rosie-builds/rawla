import { PRODUCTS, bySlug } from '@/lib/products';
import ProductView from './view';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }) {
  const p = bySlug(params.slug);
  if (!p) return {};
  return {
    title: `${p.ar.name} — RAML`,
    description: p.ar.short,
    openGraph: { title: p.ar.name, description: p.ar.short, images: [p.images[0]] },
  };
}

export default function Page({ params }) {
  const p = bySlug(params.slug);
  if (!p) return null;
  return <ProductView slug={p.slug} />;
}
