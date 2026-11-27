import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Visit Radhika Jewellery in Kurukshetra',
  description: 'Find the Kurukshetra store contact details and directions for Radhika Jewellery.',
  path: '/store',
});

export default function StoreLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
