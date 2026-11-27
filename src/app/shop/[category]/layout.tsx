import { categories, getCategoryBySlug } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { pageMetadata } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  return categories
    .filter((category) => category.slug !== 'bridal' && getProductsByCategory(category.slug).length > 0)
    .map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  const hasProducts = getProductsByCategory(slug).length > 0;

  return pageMetadata({
    title: category ? `${category.name} Jewellery` : 'Jewellery Collection',
    description: category?.description ?? 'Explore jewellery collections from Radhika Jewellery.',
    path: `/shop/${slug}`,
    image: category?.image,
    noIndex: !category || !hasProducts,
  });
}

export default function CategoryLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
