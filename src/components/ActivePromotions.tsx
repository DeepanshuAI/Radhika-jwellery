import Link from 'next/link';
import { getActivePromotions } from '@/data/promotions';

export function ActivePromotions() {
  const activePromotions = getActivePromotions();
  if (activePromotions.length === 0) return null;

  return (
    <section aria-label="Current jewellery offers" className="bg-[var(--color-obsidian)] px-6 py-12 text-[var(--color-ivory)] md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        {activePromotions.map((promotion) => (
          <article key={promotion.id} className="border border-white/20 p-7 md:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-3xl">{promotion.headline}</h2>
            <p className="mt-4 max-w-xl font-light leading-relaxed text-white/75">{promotion.description}</p>
            {promotion.terms && <p className="mt-4 text-xs leading-relaxed text-white/60">{promotion.terms}</p>}
            <Link href={promotion.href} className="mt-6 inline-block border-b border-[var(--color-champagne)] pb-1 text-xs uppercase tracking-[0.12em] text-[var(--color-champagne-light)]">
              {promotion.ctaLabel}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
