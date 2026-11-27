import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Bridal Jewellery Collection',
  description: 'Explore bridal jewellery designs and enquire with Radhika Jewellery about details and availability.',
  path: '/bridal',
  image: '/images/editorial/bridal-hero.jpg',
});

export default function BridalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
