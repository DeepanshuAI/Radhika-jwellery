import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata({
  title: 'Jewellery Consultation',
  description: 'Contact Radhika Jewellery to ask about a piece or arrange a jewellery consultation.',
  path: '/appointment',
});

export default function AppointmentLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
