import type { MetadataRoute } from 'next';
import { categories } from '@/data/categories';
import { collections } from '@/data/collections';
import { guides } from '@/data/guides';
import { products, getProductsByCategory, getProductsByCollection } from '@/data/products';
import { absoluteUrl } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '/',
    '/shop',
    '/collections',
    '/bridal',
    '/about',
    '/contact',
    '/appointment',
    '/store',
    '/guides',
  ];
  const paths = [
    ...staticPaths,
    ...categories
      .filter((category) => category.slug !== 'bridal' && getProductsByCategory(category.slug).length > 0)
      .map((category) => `/shop/${category.slug}`),
    ...collections
      .filter((collection) => collection.slug !== 'bridal' && getProductsByCollection(collection.slug).length > 0)
      .map((collection) => `/collections/${collection.slug}`),
    ...products.map((product) => `/jewellery/${product.slug}`),
    ...guides.map((guide) => `/guides/${guide.slug}`),
  ];

  return paths.flatMap((path) => {
    const url = absoluteUrl(path);
    return url ? [{ url }] : [];
  });
}
