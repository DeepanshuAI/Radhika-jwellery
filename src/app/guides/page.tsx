import Link from 'next/link';
import { guides } from '@/data/guides';
import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Jewellery Buying Guides',
  description: 'Practical guides to gold purity, BIS hallmarking, jewellery pricing, bridal planning, gifting and care.',
  path: '/guides',
});

export default function GuidesPage() {
  return (
    <main className="min-h-screen bg-[var(--color-ivory)] px-6 pb-24 pt-28 md:px-10 lg:px-16 lg:pt-36">
      <div className="mx-auto max-w-5xl">
        <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[var(--color-champagne-dark)]">The Journal</p>
        <h1 className="font-[family-name:var(--font-display)] text-5xl leading-tight text-[var(--color-obsidian)] md:text-7xl">
          Jewellery Buying Guides
        </h1>
        <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-[var(--color-muted)]">
          Clear, practical information to help you compare jewellery, ask useful questions and care for the pieces you choose.
        </p>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {guides.map((guide) => (
            <article key={guide.slug} className="border border-[var(--color-border)] bg-[var(--color-surface)] p-7 md:p-9">
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-obsidian)]">
                <Link href={`/guides/${guide.slug}`} className="hover:text-[var(--color-champagne-dark)]">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-4 font-light leading-relaxed text-[var(--color-muted)]">{guide.description}</p>
              <Link
                href={`/guides/${guide.slug}`}
                className="mt-7 inline-block border-b border-[var(--color-obsidian)] pb-1 text-xs uppercase tracking-[0.12em] text-[var(--color-obsidian)]"
              >
                Read guide
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
