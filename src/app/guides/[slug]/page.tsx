import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getGuideBySlug, guides } from '@/data/guides';
import { getBreadcrumbSchema } from '@/lib/structured-data';
import { pageMetadata, safeJsonLd } from '@/lib/site-config';

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  return pageMetadata({
    title: guide?.title ?? 'Jewellery Buying Guide',
    description: guide?.description ?? 'Read practical jewellery buying guides from Radhika Jewellery.',
    path: `/guides/${slug}`,
    noIndex: !guide,
  });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Guides', url: '/guides' },
    { name: guide.title, url: `/guides/${guide.slug}` },
  ]);

  return (
    <main className="min-h-screen bg-[var(--color-ivory)] px-6 pb-24 pt-28 md:px-10 lg:px-16 lg:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }} />
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[var(--color-muted)]">
          <Link href="/" className="hover:text-[var(--color-obsidian)]">Home</Link>
          <span className="px-2">/</span>
          <Link href="/guides" className="hover:text-[var(--color-obsidian)]">Guides</Link>
        </nav>
        <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[var(--color-champagne-dark)]">Radhika Jewellery Journal</p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--color-obsidian)] md:text-6xl">
          {guide.title}
        </h1>
        <p className="mt-7 text-xl font-light leading-relaxed text-[var(--color-muted)]">{guide.intro}</p>

        <div className="mt-14 space-y-12">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-obsidian)]">{section.heading}</h2>
              <div className="mt-5 space-y-4 text-base font-light leading-8 text-[var(--color-muted)]">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {section.bullets && (
                <ul className="mt-5 list-disc space-y-3 pl-6 font-light leading-7 text-[var(--color-muted)]">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>

        {guide.source && (
          <aside className="mt-12 border-l-2 border-[var(--color-champagne)] pl-5 text-sm font-light leading-relaxed text-[var(--color-muted)]">
            Source: <a href={guide.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{guide.source.label}</a>.
            {' '}Check the current official guidance for the latest requirements.
          </aside>
        )}

        {guide.relatedLinks && (
          <nav aria-label="Related pages" className="mt-12 flex flex-wrap gap-4">
            {guide.relatedLinks.map((link) => (
              <Link key={link.href} href={link.href} className="border-b border-[var(--color-obsidian)] pb-1 text-xs uppercase tracking-[0.12em] text-[var(--color-obsidian)]">
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </article>
    </main>
  );
}
