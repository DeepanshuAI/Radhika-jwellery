import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Saved Jewellery',
  description: 'View jewellery pieces saved in your personal collection.',
  path: '/wishlist',
  noIndex: true,
});

export default function WishlistLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
