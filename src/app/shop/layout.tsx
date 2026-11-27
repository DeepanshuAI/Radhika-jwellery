import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Shop Jewellery Collections',
  description: 'Browse rings, earrings, necklaces, chains, bangles and bracelets from Radhika Jewellery.',
  path: '/shop',
});

export default function ShopLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
