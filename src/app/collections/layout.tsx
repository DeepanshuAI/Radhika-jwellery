import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Jewellery Collections',
  description: 'Browse bridal, festive, everyday and statement jewellery collections from Radhika Jewellery.',
  path: '/collections',
});

export default function CollectionsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
