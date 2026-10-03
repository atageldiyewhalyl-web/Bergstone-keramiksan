/* Bergstone Keramiksan: service pages. They share one template (app/[service]/page.tsx);
   the copy lives in the dictionaries under sp.{key}.* and this file holds everything else.
   Photos are AI-generated (public/assets/img/svc), several around tiles from the catalogue. */
import type { FeatureIconName } from '@/components/feature-icon';
import type { IconName } from '@/components/icons';
import type { MessageKey } from './i18n';
import type { WaTopic } from './whatsapp';

export type ServiceKey = 'beratung' | 'planung' | 'verlegung';

export interface Service {
  slug: string;
  key: ServiceKey;
  /** Name in the breadcrumb and on the "more services" cards. */
  label: MessageKey;
  wa: WaTopic;
  /** Hero photo (4:3), also on the "more services" cards. */
  image: string;
  /** Icons for the features f1–f4. */
  icons: [FeatureIconName, FeatureIconName, FeatureIconName, FeatureIconName];
  /** Band between the steps and the FAQ: a full-width photo with the copy on it. */
  band: {
    href: string;
    tour?: boolean; // the link opens the 360° tour on the homepage
    icon?: IconName;
    cta: MessageKey;
    media: { src: string; width: number; height: number };
  };
}

export const SERVICES: Service[] = [
  {
    slug: 'beratung', key: 'beratung', label: 'mega.showroomAdvice', wa: 'consult', image: '/assets/img/svc/beratung.jpg',
    icons: ['samples', 'language', 'swatches', 'handshake'],
    band: { href: '/#360', tour: true, cta: 'showroom.cta', media: { src: '/assets/img/svc/band-beratung.jpg', width: 2400, height: 1350 } },
  },
  {
    slug: 'planung-aufmass', key: 'planung', label: 'svc.planning', wa: 'planning', image: '/assets/img/svc/planung.jpg',
    icons: ['blueprint', 'oven', 'measure', 'calculator'],
    band: { href: '/fliesen?art=grossformate', icon: 'grid', cta: 'sp.planung.b.cta', media: { src: '/assets/img/svc/band-planung.jpg', width: 1400, height: 1050 } },
  },
  {
    slug: 'arbeitsplatten-montage', key: 'verlegung', label: 'cat.install', wa: 'install', image: '/assets/img/advice/montage.jpg',
    icons: ['measure', 'tools', 'truck', 'handshake'],
    band: { href: '/#bewertungen', icon: 'next', cta: 'sp.verlegung.b.cta', media: { src: '/assets/img/categories/arbeitsplatten.jpg', width: 960, height: 720 } },
  },
];

export const getService = (slug: string) => SERVICES.find((service) => service.slug === slug);

/** Photo for step `n` (1–4) of a service's process, square. */
const WORKTOP_STEP_PHOTOS = [
  '/assets/img/svc/steps/planung-1.jpg',
  '/assets/img/svc/steps/planung-2.jpg',
  '/assets/img/advice/montage.jpg',
  '/assets/img/categories/arbeitsplatten.jpg',
] as const;

export const stepPhoto = (key: ServiceKey, n: number) =>
  key === 'verlegung' ? WORKTOP_STEP_PHOTOS[n - 1] : `/assets/img/svc/steps/${key}-${n}.jpg`;
