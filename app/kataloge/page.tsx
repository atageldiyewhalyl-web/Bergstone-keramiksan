import type { Metadata } from 'next';
import { preconnect } from 'react-dom';
import { Icon } from '@/components/icons';
import { Link } from '@/components/link';
import { Reveal, SplitHeading } from '@/components/motion';
import { WaLink } from '@/components/wa-link';
import { fill } from '@/lib/i18n';
import { getT } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { CATALOGS, CATALOG_ASSET_ORIGIN, catalogDownload, catalogFileName, catalogView } from '@/lib/site';
import { idx } from '@/lib/ui';

const ALAPLANA_CATALOG_URL = 'https://nuevaalaplana.es/products/?lang=en#family=3&format=0&caracteristica=0&soluciontecnica=0&serie=0';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMetadata({ title: t('catalogs.meta.title'), description: t('catalogs.meta.desc'), path: '/kataloge' });
}

export default async function CatalogsPage() {
  const t = await getT();
  preconnect(CATALOG_ASSET_ORIGIN);

  return (
    <main id="main">
      <section className="page-hero page-hero--catalogs" aria-labelledby="page-title">
        <img
          className="catalogs-hero__bg"
          src="/assets/img/catalogs/catalog-hero-pattern.jpg"
          width={1672}
          height={941}
          alt=""
          loading="eager"
          fetchPriority="high"
        />
        <div className="container">
          <nav className="crumbs" aria-label={t('crumb.label')}>
            <Link href="/">{t('crumb.home')}</Link><span aria-hidden="true">/</span><span aria-current="page">{t('nav.catalogs')}</span>
          </nav>
          <p className="eyebrow"><span>Downloads</span></p>
          <SplitHeading as="h1" className="h1 page-hero__title" id="page-title">{t('nav.catalogs')}</SplitHeading>
          <p className="page-hero__intro">{t('catalogs.lead')}</p>
        </div>
      </section>

      <section className="section catalogs" aria-label={t('nav.catalogs')}>
        <Reveal as="ul" kind="items" className="container catalog-grid">
          {CATALOGS.map((catalog, i) => (
            <li key={catalog.id} className="catalog-card" style={idx(i)}>
              <a className="catalog-card__cover" href={catalogView(catalog)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                <img src={catalog.cover} alt="" width={298} height={432} loading="lazy" />
              </a>
              <h2 className="catalog-card__title">{t(catalog.title)}</h2>
              <p className="catalog-card__meta">{fill(t('catalogs.size'), { mb: catalog.mb })}</p>
              <div className="catalog-card__actions">
                <a className="btn btn--dark" href={catalogDownload(catalog)} download={catalogFileName(catalog)}>
                  <Icon name="download" /><span>{t('catalogs.download')}</span>
                </a>
                <a className="link" href={catalogView(catalog)} target="_blank" rel="noopener">{t('catalogs.view')}</a>
              </div>
            </li>
          ))}
          <li className="catalog-card catalog-card--external" style={idx(CATALOGS.length)}>
            <a className="catalog-card__cover catalog-card__cover--brand" href={ALAPLANA_CATALOG_URL} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              <img className="catalog-card__brand-logo" src="/assets/img/catalogs/alaplana.svg" alt="" width={466} height={135} loading="lazy" />
            </a>
            <h2 className="catalog-card__title">{t('catalogs.alaplana.title')}</h2>
            <p className="catalog-card__meta">{t('catalogs.alaplana.meta')}</p>
            <div className="catalog-card__actions">
              <a className="btn btn--dark" href={ALAPLANA_CATALOG_URL} target="_blank" rel="noopener noreferrer">
                <span>{t('catalogs.alaplana.cta')}</span>
              </a>
            </div>
          </li>
        </Reveal>
        <div className="container catalogs__help">
          <p>{t('catalogs.intro')}</p>
          <WaLink topic="catalog" className="btn btn--light"><Icon name="wa" /><span>{t('catalogs.wa')}</span></WaLink>
        </div>
      </section>
    </main>
  );
}
