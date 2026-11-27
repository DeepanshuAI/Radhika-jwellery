import { storeInfo } from '@/data/store-info';
import { absoluteUrl } from '@/lib/site-config';

export function getProductSchema(product: {
  slug: string;
  name: string;
  description: string;
  price: number | null;
  priceDisplay: string;
  images: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    ...(absoluteUrl(`/jewellery/${product.slug}`)
      ? { url: absoluteUrl(`/jewellery/${product.slug}`) }
      : {}),
    image: product.images.map((image) => absoluteUrl(image) ?? image),
    brand: {
      '@type': 'Brand',
      name: storeInfo.name,
    },
    ...(product.price !== null
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: product.price,
            seller: {
              '@type': 'Organization',
              name: storeInfo.name,
            },
          },
        }
      : {}),
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url) ?? item.url,
    })),
  };
}
