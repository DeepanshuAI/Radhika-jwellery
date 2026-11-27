import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'About Radhika Jewellery',
  description: 'Learn about Radhika Jewellery and explore the collections, product information and ways to enquire.',
  path: '/about',
});

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
