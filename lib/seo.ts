import type { Metadata } from 'next';

export const SITE_ORIGIN = 'https://www.keramiksan.de';
export const DEFAULT_SOCIAL_IMAGE = '/assets/img/hero/home.jpg';

export function absoluteUrl(path = '/') {
  return new URL(path, SITE_ORIGIN).toString();
}

interface PageMetadata {
  title: string;
  description: string;
  path: string;
  image?: string;
  index?: boolean;
  type?: 'website' | 'article';
}

/** Keep canonicals, social previews and robots directives consistent on every page. */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_SOCIAL_IMAGE,
  index = true,
  type = 'website',
}: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: {
      type,
      locale: 'de_DE',
      siteName: 'Bergstone Keramiksan',
      title,
      description,
      url: path,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
