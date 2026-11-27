import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Search Jewellery',
  description: 'Search jewellery collections from Radhika Jewellery.',
  path: '/search',
  noIndex: true,
});

export default function SearchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
