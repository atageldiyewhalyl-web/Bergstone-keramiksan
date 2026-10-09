import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';
import { Icon } from '@/components/icons';
import { Link } from '@/components/link';
import { Reveal, SplitHeading } from '@/components/motion';
import { ProductCard } from '@/components/product-card';
import { JsonLd } from '@/components/json-ld';
import { WaLink } from '@/components/wa-link';
import { fill } from '@/lib/i18n';
import { getLang, getT } from '@/lib/i18n/server';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { hasVerifiedTileProfile, tileEditorial } from '@/lib/tile-editorial';
import { FILTER_LABELS, TILES, isWorktop, similarTiles, tileById, tilePhoto, tileSize } from '@/lib/tiles';
import { idx } from '@/lib/ui';

// One page per catalogue tile; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return TILES.map(({ id }) => ({ tile: id }));
}

async function load(props: PageProps<'/fliesen/[tile]'>) {
  const tile = tileById.get((await props.params).tile);
  if (!tile) notFound();
  return tile;
}

export async function generateMetadata(props: PageProps<'/fliesen/[tile]'>): Promise<Metadata> {
  const tile = await load(props);
  const t = await getT();
  const lang = await getLang();
  const editorial = tileEditorial(tile, lang);
  const vars = { name: tile.name, size: tileSize(tile), finish: t(`finish.${tile.finish}`) };
  const stone = isWorktop(tile);
  const description = editorial
    ? `${tile.name}: ${editorial.look}, ${tileSize(tile)}, ${t(`finish.${tile.finish}`)}. ${editorial.palette}. Im Showroom Ludwigshafen ansehen.`
    : fill(t(stone ? 'tilep.meta.descStone' : 'tilep.meta.desc'), vars);
  return pageMetadata({
    title: fill(t(stone ? 'tilep.meta.titleStone' : 'tilep.meta.title'), vars),
    description,
    path: `/fliesen/${tile.id}`,
    image: editorial?.scene ?? tilePhoto(tile.img),
    index: hasVerifiedTileProfile(tile),
  });
}

export default async function TilePage(props: PageProps<'/fliesen/[tile]'>) {
  const tile = await load(props);
  const t = await getT();
  const lang = await getLang();
  const size = tileSize(tile);
  const stone = isWorktop(tile);
  const editorial = tileEditorial(tile, lang);
  const similar = similarTiles(tile);
  const pagePath = `/fliesen/${tile.id}`;

  return (
    <main id="main" className="tile-page">
      <JsonLd data={breadcrumbSchema([
        { name: t('crumb.home'), path: '/' },
        { name: t('nav.tiles'), path: '/fliesen' },
        { name: tile.name, path: pagePath },
      ])} />
      <section className={`page-hero${editorial ? ' tile-product-hero' : ''}`} aria-labelledby="page-title">
        <div className="container page-hero__inner">
          <div className="page-hero__text">
            <nav className="crumbs" aria-label={t('crumb.label')}>
              <Link href="/">{t('crumb.home')}</Link><span aria-hidden="true">/</span>
              <Link href="/fliesen">{t('nav.tiles')}</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{tile.name}</span>
            </nav>
            <p className="eyebrow"><span>{editorial ? t('tilep.catalogEyebrow') : t(stone ? 'cat.kitchen' : 'nav.tiles')}</span></p>
            <SplitHeading as="h1" className="h1 page-hero__title" id="page-title">{tile.name}</SplitHeading>
            {editorial && <p className="page-hero__intro tile-product-hero__intro">{editorial.description}</p>}
            <dl className="tile-specs">
              {tile.size
                ? <div><dt>{t('tilep.format')}</dt><dd>{size}</dd></div>
                : <div><dt>{t('tilep.material')}</dt><dd>{t('tile.stone')}</dd></div>}
              <div><dt>{t('tilep.finish')}</dt><dd>{t(`finish.${tile.finish}`)}</dd></div>
              {tile.faces ? <div><dt>{t('tilep.faces')}</dt><dd>{tile.faces}</dd></div> : null}
              {editorial ? <div><dt>{t('tilep.look')}</dt><dd>{editorial.look}</dd></div> : null}
              <div>
                <dt>{t('tilep.kinds')}</dt>
                <dd>
                  {tile.kinds.map((kind, i) => (
                    <Fragment key={kind}>{i > 0 && ', '}<Link href={`/fliesen?art=${kind}`}>{t(FILTER_LABELS[kind])}</Link></Fragment>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="page-hero__actions">
              <WaLink topic={stone ? 'stone' : 'product'} product={tile.name} className="btn btn--dark"><Icon name="wa" /><span>{t('tilep.ask')}</span></WaLink>
            </div>
          </div>
          <figure className="page-hero__media tile-product-hero__sample">
            <img src={tilePhoto(tile.img)} fetchPriority="high" alt={fill(t(stone ? 'tilep.altStone' : 'tilep.alt'), { name: tile.name, size })} />
            {editorial && <figcaption>{t('tilep.materialCeramic')} · {editorial.look}</figcaption>}
          </figure>
        </div>
      </section>

      {editorial && (
        <>
          <section className="section tile-character" aria-labelledby="tile-character-title">
            <div className="container tile-character__grid">
              <Reveal kind="media" className="tile-character__media">
                <figure>
                  <img src={editorial.scene} loading="lazy" alt={fill(t('tilep.sceneAlt'), { name: tile.name })} />
                  <figcaption>{fill(t('tilep.sceneCaption'), { page: editorial.catalogPage })}</figcaption>
                </figure>
              </Reveal>
              <div className="tile-character__copy">
                <p className="eyebrow"><span>{t('tilep.characterEyebrow')}</span></p>
                <SplitHeading className="h2" id="tile-character-title">{t('tilep.character')}</SplitHeading>
                <p className="tile-character__lead">{editorial.combinationNote}</p>
                <p>{editorial.formatNote}</p>
                <p>{editorial.variationNote}</p>
                <p className="tile-character__note">{t('tilep.note')}</p>
              </div>
            </div>
          </section>

          <section className="section tile-profile" aria-labelledby="tile-profile-title">
            <div className="container">
              <div className="tile-profile__head">
                <div>
                  <p className="eyebrow"><span>{t('tilep.verified')}</span></p>
                  <SplitHeading className="h2" id="tile-profile-title">{t('tilep.details')}</SplitHeading>
                </div>
                <Link href="/kataloge" className="text-link">{t('tilep.catalogLink')} <span aria-hidden="true">↗</span></Link>
              </div>
              <dl className="tile-profile__facts">
                <div className="tile-profile__fact tile-profile__fact--feature"><dt>{t('tilep.look')}</dt><dd>{editorial.look}</dd></div>
                <div className="tile-profile__fact"><dt>{t('tilep.palette')}</dt><dd>{editorial.palette}</dd></div>
                <div className="tile-profile__fact"><dt>{t('tilep.pattern')}</dt><dd>{editorial.movement}</dd></div>
                <div className="tile-profile__fact"><dt>{t('tilep.format')}</dt><dd>{size}</dd></div>
                <div className="tile-profile__fact"><dt>{t('tilep.finish')}</dt><dd>{t(`finish.${tile.finish}`)}</dd></div>
                {tile.faces ? <div className="tile-profile__fact"><dt>{t('tilep.faces')}</dt><dd>{tile.faces}</dd></div> : null}
                <div className="tile-profile__fact tile-profile__fact--source"><dt>{t('tilep.material')}</dt><dd>{t('tilep.materialCeramic')}</dd><small>{fill(t('tilep.catalogSource'), { page: editorial.catalogPage })}</small></div>
              </dl>
            </div>
          </section>

          <section className="section tile-guidance" aria-labelledby="tile-guidance-title">
            <div className="container">
              <div className="tile-guidance__head">
                <p className="eyebrow"><span>{t('tilep.planningEyebrow')}</span></p>
                <SplitHeading className="h2" id="tile-guidance-title">{fill(t('tilep.planningTitle'), { name: tile.name })}</SplitHeading>
              </div>
              <div className="tile-guidance__grid">
                <article className="tile-guidance__item">
                  <h3>{t('tilep.combineTitle')}</h3>
                  <p>{editorial.combinationNote}</p>
                </article>
                <article className="tile-guidance__item">
                  <h3>{t('tilep.lightTitle')}</h3>
                  <p>{editorial.finishPlanning}</p>
                </article>
                <article className="tile-guidance__item tile-guidance__item--wide">
                  <h3>{t('tilep.verifyTitle')}</h3>
                  <p>{editorial.technicalNote}</p>
                  <Link href="/beratung" className="text-link">{t('tilep.planLink')} <span aria-hidden="true">→</span></Link>
                </article>
                <aside className="tile-guidance__checklist" aria-labelledby="tile-check-title">
                  <h3 id="tile-check-title">{t('tilep.checkTitle')}</h3>
                  <ul>
                    <li>{t('tilep.check1')}</li>
                    <li>{t('tilep.check2')}</li>
                    <li>{t('tilep.check3')}</li>
                    <li>{t('tilep.check4')}</li>
                  </ul>
                </aside>
              </div>
            </div>
          </section>

          <section className="tile-plan" aria-labelledby="tile-plan-title">
            <div className="container tile-plan__inner">
              <div>
                <p className="eyebrow eyebrow--light"><span>{t('svc.consult')}</span></p>
                <SplitHeading className="h2" id="tile-plan-title">{t('tilep.planTitle')}</SplitHeading>
                <p>{t('tilep.planText')}</p>
              </div>
              <WaLink topic="product" product={tile.name} className="btn btn--light"><Icon name="wa" /><span>{t('tilep.ask')}</span></WaLink>
            </div>
          </section>
        </>
      )}

      {similar.length > 0 && (
        <section className="section tile-similar" aria-labelledby="similar-title">
          <div className="container">
            <SplitHeading className="h2" id="similar-title">{t(stone ? 'tilep.relatedStone' : 'tilep.related')}</SplitHeading>
            <Reveal as="ul" kind="items" className="tile-grid tile-grid--similar">
              {similar.map((other, i) => <ProductCard key={other.id} tile={other} style={idx(i)} />)}
            </Reveal>
          </div>
        </section>
      )}
    </main>
  );
}
