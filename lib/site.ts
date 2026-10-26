/* Bergstone Keramiksan: contact details, external links and shared photos. */
import type { MessageKey } from './i18n';

export const SITE = {
  name: 'Bergstone Keramiksan',
  whatsapp: '491773960199',
  phone: '+49 177 3960199',
  phoneHref: 'tel:+491773960199',
  email: 'info@bergstone-keramiksan.de',
  address: 'Notwendestraße 2, 67071 Ludwigshafen',
  maps: 'https://maps.app.goo.gl/MGnC1pNELj8DDsUM8',
  instagram: 'https://www.instagram.com/bergstone.keramik.san/',
  // Google Maps finds the business at this address and opens its reviews
  googleReviews: 'https://maps.app.goo.gl/MGnC1pNELj8DDsUM8',
  facebook: 'https://www.facebook.com/Keramiksan',
  tiktok: 'https://www.tiktok.com/@keramik.san',
};

/** Public Vercel Blob origin used for the large catalogue PDFs. */
export const CATALOG_ASSET_ORIGIN = 'https://nlcdtay48r41zfhs.public.blob.vercel-storage.com';

/** The catalogues on /kataloge. `mb` is the rounded file size shown in the UI. */
export const CATALOGS = [
  { id: 'fliesen', title: 'cat.pdf.tiles', url: `${CATALOG_ASSET_ORIGIN}/catalogs/Bergstone-Keramiksan-fliesen-Katalog.pdf`, mb: 26, cover: '/assets/img/catalogs/fliesen.jpg' },
  { id: 'quarz', title: 'cat.pdf.quartz', url: `${CATALOG_ASSET_ORIGIN}/catalogs/Bergstone-Keramiksan-quarz-Katalog.pdf`, mb: 64, cover: '/assets/img/catalogs/quarz.jpg' },
  { id: 'dexstone', title: 'cat.pdf.dexstone', url: `${CATALOG_ASSET_ORIGIN}/catalogs/Bergstone-Keramiksan-dexstone-Katalog.pdf`, mb: 97, cover: '/assets/img/catalogs/dexstone.jpg' },
  { id: 'pamesa', title: 'cat.pdf.pamesa', url: `${CATALOG_ASSET_ORIGIN}/catalogs/Bergstone-Keramiksan-pamesa-Katalog.pdf`, mb: 70, cover: '/assets/img/catalogs/pamesa.jpg' },
] as const satisfies readonly { id: string; title: MessageKey; url: string; mb: number; cover: string }[];
export type Catalog = (typeof CATALOGS)[number];
/** Inline URL for opening a PDF in the browser. */
export const catalogView = (catalog: Catalog) => catalog.url;
/** Vercel Blob's `download=1` response sets Content-Disposition to attachment. */
export const catalogDownload = (catalog: Catalog) => `${catalog.url}?download=1`;
/** File name the browser saves the PDF under. */
export const catalogFileName = (catalog: Catalog) => `Bergstone-Keramiksan-${catalog.id}-Katalog.pdf`;

/** Legal details for the legal notice and the privacy policy, as in the legal notice on keramiksan.de. */
export const COMPANY = {
  name: 'Bergstone Keramiksan GmbH',
  street: 'Notwendestraße 2',
  city: '67071 Ludwigshafen',
  representative: 'Firat Berke Durak',
  court: 'Amtsgericht Ludwigshafen',
  register: 'HRB 68610',
  vatId: 'DE 339001287',
};

/** Agency credit in the footer, in English on every language version. */
export const CREDIT = {
  label: 'Site made by',
  name: 'nüll.',
  url: 'https://xn--nll-hoa.com/',
};

export const BRAND = {
  logo: '/assets/img/brand/logo-horizontal.webp',
  /** The same with the BK mark at 76 %, for the header bar */
  logoHeader: '/assets/img/brand/logo-header.webp',
  mark: '/assets/img/brand/logo-mark.png',
};

/** Fallback for browsers without WebGL2: the hosted Pano2VR tour. Deep link format: #node,pan,tilt,fov */
export const HOSTED_TOUR = {
  url: 'https://cdn2.3dwisemedia.com/2026/BERGSTONEKERAMIKSAN/',
  view: 'node1,44.08,-3.72,100',   // the entrance, like the in-house tour (START_VIEW in lib/tour/rooms.ts)
  settleMs: 5000,   // measured: the tour's fly-in intro lands ~4.9 s after its load event
  maxWaitMs: 12000, // reveal anyway on slow connections
};
