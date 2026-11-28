import Image from 'next/image';
import Link from 'next/link';
import { ProductCard } from '@/components/ProductCard';
import { getCollectionBySlug } from '@/data/collections';
import { getProductsByCollection } from '@/data/products';
import { getBreadcrumbSchema } from '@/lib/structured-data';
import { safeJsonLd } from '@/lib/site-config';


export default async function CollectionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  const products = getProductsByCollection(slug);
  const breadcrumbSchema = collection
    ? getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Collections', url: '/collections' },
        { name: collection.name, url: `/collections/${collection.slug}` },
      ])
    : undefined;

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-ivory)]">
        <div className="text-center">
          <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-obsidian)] mb-4">Collection Not Found</h1>
          <Link href="/collections" className="text-xs tracking-[0.15em] uppercase text-[var(--color-champagne-dark)] border-b border-[var(--color-champagne-dark)] pb-1 hover:text-[var(--color-obsidian)] hover:border-[var(--color-obsidian)] transition-colors">Return to Worlds</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[var(--color-ivory)] overflow-hidden">
      {breadcrumbSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />}
      {/* Cinematic Hero */}
      <section className="relative h-[80svh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
        >
          <Image src={collection.image} alt={collection.name} fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-obsidian)]/80 via-[var(--color-obsidian)]/30 to-transparent" />
        </div>
        
        <div className="relative z-10 w-full px-6 flex flex-col items-center text-center mt-32">
          <p
            className="text-[10px] tracking-[0.3em] uppercase text-[var(--color-champagne)] mb-8"
          >
            {collection.tagline}
          </p>
          <h1
            className="font-[family-name:var(--font-display)] text-5xl md:text-7xl lg:text-9xl text-white tracking-tight leading-[1]"
          >
            {collection.name}
          </h1>
          <p
            className="mt-8 text-[var(--color-neutral)] max-w-xl font-light text-lg mx-auto leading-relaxed"
          >
            {collection.description}
          </p>
        </div>
      </section>

      {/* Collection Products */}
      <section className="py-24 lg:py-32 bg-[var(--color-ivory)]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16">
          
          <div className="flex justify-between items-end border-b border-[var(--color-border)] pb-4 mb-16">
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-obsidian)]">The Pieces</h2>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-muted)]">
              {products.length} piece{products.length !== 1 ? 's' : ''}
            </p>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-8 lg:gap-y-16">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-lg text-[var(--color-muted)] font-light mb-8">This collection is currently being curated.</p>
              <Link href="/shop" className="text-xs tracking-[0.15em] uppercase text-[var(--color-champagne-dark)] border-b border-[var(--color-champagne-dark)] pb-1 hover:text-[var(--color-obsidian)] hover:border-[var(--color-obsidian)] transition-colors">
                Explore Main Collection
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
