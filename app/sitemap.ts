import type { MetadataRoute } from 'next';
import { POSTS } from '@/lib/blog';
import { absoluteUrl } from '@/lib/seo';
import { SERVICES } from '@/lib/services';
import { hasVerifiedTileProfile } from '@/lib/tile-editorial';
import { TILES, tileHref } from '@/lib/tiles';

/**
 * Only strong, indexable pages belong here. Named tiles with verified catalogue profiles are
 * included; provisional numbered worktops remain excluded until their product data is complete.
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
    ...TILES.filter(hasVerifiedTileProfile).map(tileHref),
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
