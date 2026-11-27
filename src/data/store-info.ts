const storeAddress = {
  line1: 'Shop No. 21–22, Market Rd',
  line2: 'Urban Estate, Sector 7',
  city: 'Kurukshetra',
  state: 'Haryana',
  pincode: '136118',
  full: 'Shop No. 21–22, Market Rd, Urban Estate, Sector 7, Kurukshetra, Haryana 136118',
} as const;

export const storeInfo = {
  name: 'Radhika Jewellery',
  tagline: 'Timeless Jewellery. Modern Elegance.',
  description: 'Explore jewellery collections for celebrations, milestones and everyday moments.',
  address: storeAddress,
  phone: '+91 98960 07477',
  phoneRaw: '+919896007477',
  whatsapp: '+919896007477',
  email: '',
  hours: {
    weekdays: '10:00 AM – 8:00 PM',
    sunday: '10:00 AM – 2:00 PM',
    closed: '',
  },
  social: {
    instagram: '',
    facebook: '',
  },
  whatsappBaseUrl: 'https://wa.me/919896007477',
} as const;

export function getDirectionsUrl(): string {
  const url = new URL('https://www.google.com/maps/search/');
  url.searchParams.set('api', '1');
  url.searchParams.set('query', storeInfo.address.full);
  return url.toString();
}

export function getWhatsAppUrl(message?: string): string {
  const base = storeInfo.whatsappBaseUrl;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppUrl(productName: string, productUrl?: string): string {
  let message = `Hello Radhika Jewellery, I'm interested in the "${productName}" shown on your website. Could you share more details?`;
  if (productUrl) {
    message += `\n\n${productUrl}`;
  }
  return getWhatsAppUrl(message);
}

export function getCallUrl(): string {
  return `tel:${storeInfo.phoneRaw}`;
}
