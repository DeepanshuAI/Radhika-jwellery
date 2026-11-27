import { collections, getCollectionBySlug } from '@/data/collections';
import { getProductsByCollection } from '@/data/products';
import { pageMetadata } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  return collections
    .filter((collection) => collection.slug !== 'bridal' && getProductsByCollection(collection.slug).length > 0)
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  const hasProducts = getProductsByCollection(slug).length > 0;

  return pageMetadata({
    title: collection?.name ?? 'Jewellery Collection',
    description: collection?.description ?? 'Explore jewellery collections from Radhika Jewellery.',
    path: `/collections/${slug}`,
    image: collection?.image,
    noIndex: !collection || !hasProducts,
  });
}

export default function CollectionLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
