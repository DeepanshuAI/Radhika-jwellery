import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Contact Radhika Jewellery',
  description: 'Get in touch with Radhika Jewellery by phone or WhatsApp to ask about jewellery collections.',
  path: '/contact',
});

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
