import type { MetadataRoute } from 'next';
import { POSTS } from '@/lib/blog';
import { absoluteUrl } from '@/lib/seo';
import { SERVICES } from '@/lib/services';

/**
 * Only strong, indexable landing pages belong here. The 150 catalogue detail pages stay out until
 * their provisional names and copy have been replaced with verified, unique product information.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/fliesen',
    '/kataloge',
    '/kontakt',
    '/blog',
    ...SERVICES.map(({ slug }) => `/${slug}`),
    ...POSTS.map(({ slug }) => `/blog/${slug}`),
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
