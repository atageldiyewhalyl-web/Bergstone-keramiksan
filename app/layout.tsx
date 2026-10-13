import type { Metadata, Viewport } from 'next';
import { Figtree, Fraunces } from 'next/font/google';
import { ContactCta } from '@/components/contact-cta';
import { DevBar } from '@/components/dev-bar';
import { DialogProvider } from '@/components/dialogs';
import { I18nProvider } from '@/components/i18n';
import { Icon, Sprite } from '@/components/icons';
import { JsonLd } from '@/components/json-ld';
import { Boot } from '@/components/motion';
import { SiteDrawers } from '@/components/site-drawers';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { SmoothScroll } from '@/components/smooth-scroll';
import { TourProvider } from '@/components/tour-triggers';
import { WaLink } from '@/components/wa-link';
import { clientMessages } from '@/lib/i18n';
import { getLang, getT } from '@/lib/i18n/server';
import { pageMetadata, SITE_ORIGIN } from '@/lib/seo';
import './globals.css';

const figtree = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--font-figtree' });   // latin-ext: "DANIŞMANLIK"
const fraunces = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['SOFT', 'opsz'], variable: '--font-fraunces' });   // italic: headline accents

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    metadataBase: new URL(SITE_ORIGIN),
    ...pageMetadata({ title: t('meta.title'), description: t('meta.description'), path: '/' }),
  };
}

export const viewport: Viewport = { themeColor: '#fbf9f5' };

// Runs before first paint: enables the hidden-until-revealed states, and drops them again
// if the app never reports `is-ready` (script error, very slow network).
const BOOT_SCRIPT = "document.documentElement.classList.add('js');setTimeout(function(){var h=document.documentElement;if(!h.classList.contains('is-ready'))h.classList.remove('js')},4000)";
const GTM_ID = 'GTM-TB7WWZ2M';
const GTM_SCRIPT = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const lang = await getLang();
  const t = await getT();

  return (
    <html lang={lang} className={`${figtree.variable} ${fraunces.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{ __html: GTM_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/#website`,
          url: SITE_ORIGIN,
          name: 'Bergstone Keramiksan',
          inLanguage: 'de-DE',
        }} />
      </head>
      <body id="top">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <I18nProvider lang={lang} messages={clientMessages(lang)}>
          <DialogProvider>
            <TourProvider>
              <Sprite />
              <a className="skip-link" href="#main">{t('a11y.skip')}</a>
              <SiteHeader />
              {children}
              <ContactCta />
              <SiteFooter />
              <WaLink topic="general" className="wa-fab" aria-label={t('a11y.whatsapp')}>
                <Icon name="wa" /><span>{t('fab.wa')}</span>
              </WaLink>
              {process.env.NODE_ENV === 'development' && <DevBar label={t('a11y.dev')} />}
              <SiteDrawers />
              <Boot />
              <SmoothScroll />
            </TourProvider>
          </DialogProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
