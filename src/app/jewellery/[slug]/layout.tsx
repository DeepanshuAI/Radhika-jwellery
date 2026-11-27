import { getProductBySlug, products } from '@/data/products';
import { pageMetadata } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  return pageMetadata({
    title: product?.name ?? 'Jewellery Piece',
    description: product?.description ?? 'Explore jewellery from Radhika Jewellery.',
    path: `/jewellery/${slug}`,
    image: product?.images[0],
    noIndex: !product,
  });
}

export default function ProductLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
