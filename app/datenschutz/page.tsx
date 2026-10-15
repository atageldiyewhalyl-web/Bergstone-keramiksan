import type { Metadata } from 'next';
import { ConsentSettingsButton } from '@/components/consent-manager';
import { Link } from '@/components/link';
import { SplitHeading } from '@/components/motion';
import { getT } from '@/lib/i18n/server';
import { pageMetadata } from '@/lib/seo';
import { COMPANY, SITE } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMetadata({
    title: `${t('footer.privacy')} | ${SITE.name}`,
    description: `Datenschutzhinweise für die Website von ${SITE.name}.`,
    path: '/datenschutz',
    index: false,
  });
}

/* Privacy policy for the site's actual data flows. The text is German in every language version.
   Re-audit this page whenever hosting, GTM tags, embeds, forms or external providers change. */
export default async function PrivacyPage() {
  const t = await getT();

  return (
    <main id="main">
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container container--narrow">
          <nav className="crumbs" aria-label={t('crumb.label')}>
            <Link href="/">{t('crumb.home')}</Link><span aria-hidden="true">/</span><span aria-current="page">{t('footer.privacy')}</span>
          </nav>
          <SplitHeading as="h1" className="h1 page-hero__title" id="page-title">{t('footer.privacy')}</SplitHeading>
        </div>
      </section>

      <section className="section legal" aria-labelledby="page-title">
        <div className="container">
          <div className="prose" lang="de">
            <h2>1. Verantwortlicher</h2>
            <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
            <p>
              {COMPANY.name}<br />{COMPANY.street}<br />{COMPANY.city}<br />
              Vertreten durch: {COMPANY.representative}<br />
              Telefon: <a href={SITE.phoneHref}>{SITE.phone}</a><br />
              E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>

            <h2>2. Das Wichtigste in Kürze</h2>
            <p>
              Wir gehen sparsam mit Ihren Daten um. Für den sicheren Abruf der Website und zum Speichern Ihrer
              Datenschutz-Auswahl setzen wir nur technisch notwendige Verfahren ein. Google Tag Manager und Google Ads zur
              Conversion-Messung werden erst geladen, wenn Sie ausdrücklich zustimmen. Google Analytics, eingebettete
              Google-Karten und Social-Media-Plugins setzen wir nicht ein. Außerdem verarbeiten wir Daten, wenn Sie uns per
              Telefon, E-Mail oder WhatsApp kontaktieren.
            </p>

            <h2>3. Hosting, Auslieferung und Server-Logfiles</h2>
            <p>
              Diese Website wird über Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA („Vercel“) bereitgestellt.
              Große Katalogdateien werden über Vercel Blob ausgeliefert. Beim Aufruf der Website sowie beim Ansehen oder
              Herunterladen eines Katalogs verarbeitet Vercel technisch erforderliche Verbindungsdaten. Dazu können insbesondere
              IP-Adresse, Datum und Uhrzeit, aufgerufene URL, Referrer, Browser- und Geräteinformationen sowie Sicherheits- und
              Diagnosedaten gehören.
            </p>
            <p>
              Die Verarbeitung ist erforderlich, um die angeforderten Inhalte auszuliefern sowie Stabilität, Missbrauchsschutz
              und IT-Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse
              liegt im sicheren und zuverlässigen Betrieb dieser Website. Soweit Vercel als Auftragsverarbeiter tätig wird,
              erfolgt die Verarbeitung auf Grundlage eines Vertrags nach Art. 28 DSGVO. Wir exportieren und speichern
              Zugriffsprotokolle nicht zusätzlich. Vercel speichert technische Protokolle nach den für den eingesetzten Dienst
              geltenden Aufbewahrungsfristen; darüber hinaus werden Daten nur aufbewahrt, soweit dies für Sicherheitsvorfälle
              oder gesetzliche Pflichten erforderlich ist.
            </p>
            <p>
              Eine Verarbeitung kann auch in den USA oder durch weitere Unterauftragnehmer stattfinden. Vercel sieht hierfür
              insbesondere den EU-US Data Privacy Framework und, soweit erforderlich, die Standardvertragsklauseln der
              Europäischen Kommission vor. Weitere Informationen finden Sie in der{' '}
              <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Vercel</a>{' '}
              und im <a href="https://vercel.com/legal/dpa" target="_blank" rel="noopener noreferrer">Data Processing Addendum</a>.
            </p>

            <h2>4. Datenschutz-Einstellungen</h2>
            <p>
              Damit wir Ihre Auswahl beachten können, speichern wir im lokalen Speicher Ihres Browsers den Eintrag
              „bk-consent-v1“. Er enthält ausschließlich die Version der Einwilligung, Ihre Entscheidung zur Kategorie
              „Marketing &amp; Conversion-Messung“ sowie den Zeitpunkt der Auswahl. Er enthält keine zufällige Nutzer-ID und
              wird nicht an uns übermittelt. Nach spätestens sechs Monaten fragen wir erneut nach Ihrer Auswahl.
            </p>
            <p>
              Diese Speicherung ist erforderlich, um den von Ihnen ausdrücklich gewählten Datenschutzstatus bereitzustellen und
              Einwilligungen nachweisen beziehungsweise Widerrufe beachten zu können. Rechtsgrundlagen sind § 25 Abs. 2 Nr. 2
              TDDDG sowie Art. 6 Abs. 1 lit. c und f DSGVO. Sie können die Einstellungen jederzeit über den Link
              „Cookie-Einstellungen“ im Footer erneut öffnen.
            </p>

            <h2>5. Google Tag Manager und Google Ads</h2>
            <p>
              Mit Ihrer Einwilligung laden wir Google Tag Manager und Google Ads Conversion Tracking. Anbieter für Nutzerinnen
              und Nutzer im Europäischen Wirtschaftsraum ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4,
              Irland. Empfänger können außerdem Google LLC und weitere Unternehmen der Google-Gruppe in den USA sein.
            </p>
            <p>
              Der Tag Manager verwaltet die Mess-Tags; er erstellt nicht selbst Nutzungsprofile. In unserem Container ist Google
              Ads eingerichtet, um zu messen, ob ein Anzeigenkontakt zu einem Klick auf WhatsApp, E-Mail, Telefon oder
              Routenplanung beziehungsweise zu einem Telefonanruf führt. Dabei können insbesondere IP-Adresse, Browser- und
              Geräteinformationen, aufgerufene Seite, Referrer, Zeitpunkt, Anzeigen-Klickkennungen wie GCLID und die ausgelöste
              Conversion an Google übermittelt werden. Google Analytics ist nicht eingebunden.
            </p>
            <p>
              Google Ads und der Conversion Linker können auf unserer Domain Cookies mit dem Präfix „_gcl_“ sowie den lokalen
              Speichereintrag „_gcl_ls“ verwenden, um einen Anzeigenklick einer späteren Conversion zuzuordnen. Die konkrete
              Speicherdauer hängt vom eingesetzten Cookie und den Google-Ads-Einstellungen ab; relevante Google-Ads-Cookies
              können bis zu 90 Tage gespeichert werden.
            </p>
            <p>
              Rechtsgrundlagen sind Ihre Einwilligung nach § 25 Abs. 1 TDDDG für das Speichern oder Auslesen von Informationen
              auf Ihrem Gerät und Art. 6 Abs. 1 lit. a DSGVO für die anschließende Verarbeitung personenbezogener Daten. Wir
              verwenden den Google Consent Mode v2 im restriktiven Modus: Vor Ihrer Zustimmung wird kein Google-Skript geladen
              und keine Anfrage an Google gesendet. Auch nach Zustimmung bleibt die Freigabe für personalisierte Werbung und
              Google Analytics deaktiviert.
            </p>
            <p>
              Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen. Dabei werden die für uns
              erreichbaren „_gcl_“-Cookies und der lokale „_gcl_ls“-Eintrag gelöscht und Google Tags bei folgenden Seitenaufrufen
              nicht mehr geladen. Die Rechtmäßigkeit der Verarbeitung bis zum Widerruf bleibt unberührt.
            </p>
            <ConsentSettingsButton className="btn btn--light">Cookie-Einstellungen öffnen</ConsentSettingsButton>
            <p>
              Google stützt Übermittlungen in die USA je nach Verarbeitung auf den EU-US Data Privacy Framework oder auf
              Standardvertragsklauseln. Weitere Informationen finden Sie in der{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a>,
              der <a href="https://business.safety.google/adscookies/" target="_blank" rel="noopener noreferrer">Übersicht zu Werbe- und Mess-Cookies</a>{' '}
              und den <a href="https://business.safety.google/adsdatatransfers/" target="_blank" rel="noopener noreferrer">Hinweisen zu internationalen Datentransfers</a>.
            </p>

            <h2>6. Verschlüsselung</h2>
            <p>
              Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung
              erkennen Sie an „https://“ in der Adresszeile Ihres Browsers.
            </p>

            <h2>7. Kontakt per Telefon, E-Mail oder WhatsApp</h2>
            <p>
              Wenn Sie uns anrufen, eine E-Mail schreiben oder eine Nachricht per WhatsApp senden, verarbeiten wir Ihre Angaben,
              etwa Name, Telefonnummer, E-Mail-Adresse und den Inhalt Ihrer Anfrage, um Ihr Anliegen zu bearbeiten.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage mit einem Vertrag zusammenhängt oder der
              Durchführung vorvertraglicher Maßnahmen dient, in allen übrigen Fällen unser berechtigtes Interesse an der
              Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO). Wir löschen die Daten, sobald sie für den Zweck nicht mehr
              erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen, etwa aus dem Handels- und
              Steuerrecht.
            </p>
            <p>
              Auf unserer Kontaktseite können Sie eine Nachricht vorbereiten. Das Formular speichert und übermittelt selbst
              keine Daten: Es öffnet die Nachricht in WhatsApp oder in Ihrem E-Mail-Programm, und erst wenn Sie sie dort
              abschicken, erreicht sie uns.
            </p>
            <h3>WhatsApp</h3>
            <p>
              Die WhatsApp-Schaltflächen auf dieser Website sind einfache Links. Erst wenn Sie einen solchen Link anklicken,
              öffnet sich WhatsApp mit einem vorbereiteten Nachrichtentext; gesendet wird die Nachricht nur, wenn Sie sie selbst
              abschicken. WhatsApp wird in der EU von der WhatsApp Ireland Limited angeboten. Dabei können Daten auch an die
              Muttergesellschaft Meta Platforms, Inc. in den USA übermittelt werden, die unter dem EU-US Data Privacy Framework
              zertifiziert ist. Näheres erfahren Sie in der{' '}
              <a href="https://www.whatsapp.com/legal/privacy-policy-eea" target="_blank" rel="noopener">Datenschutzrichtlinie von WhatsApp</a>.
              Wenn Sie WhatsApp nicht nutzen möchten, erreichen Sie uns ebenso per Telefon oder E-Mail.
            </p>

            <h2>8. Lokale und externe Inhalte</h2>
            <h3>Bilder, Schriftarten und Kataloge</h3>
            <p>
              Bilder und Schriftarten der Website werden lokal ausgeliefert; beim normalen Seitenaufruf wird hierfür keine
              Verbindung zu Google Fonts oder einem Bilddienst aufgebaut. Katalog-PDFs liegen bei Vercel Blob. Wenn Sie einen
              Katalog ansehen oder herunterladen, erhält Vercel die unter Punkt 3 genannten Verbindungsdaten.
            </p>
            <h3>360°-Rundgang</h3>
            <p>
              Unseren 360°-Rundgang laden wir von unserem eigenen Server. Nur in Browsern, die die dafür nötige Technik (WebGL 2)
              nicht unterstützen, binden wir nach einem Klick auf „360°-Rundgang starten“ eine Fassung des Rundgangs vom Server
              cdn2.3dwisemedia.com ein. Anbieter ist die Wise Solution GmbH, Hemmelrather Weg 201, 51377 Leverkusen
              („3D Wise Media“). Dabei werden technisch erforderliche Verbindungsdaten, insbesondere Ihre IP-Adresse, Browser-
              und Geräteinformationen, Zeitpunkt und aufgerufene URL, an den Server des Anbieters übermittelt.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt darin, den Rundgang auch in
              diesen Browsern zeigen zu können. Weitere Informationen finden Sie in der{' '}
              <a href="https://3dwisemedia.com/datenschutz" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von 3D Wise Media</a>.
            </p>
            <h2>9. Links zu Google Maps und sozialen Netzwerken</h2>
            <p>
              Unsere Adresse und unsere Google-Bewertungen verlinken wir auf Google Maps, außerdem verlinken wir unsere Profile
              bei Instagram, Facebook und TikTok. Es handelt sich um einfache Links: Beim Besuch unserer Website werden keine
              Daten an diese Anbieter übertragen. Erst wenn Sie einen Link anklicken, gelangen Sie auf die Website des jeweiligen
              Anbieters, der Ihre Daten dann in eigener Verantwortung verarbeitet.
            </p>

            <h2>10. Google-Bewertungen</h2>
            <p>
              Die auf der Startseite gezeigten Bewertungen haben wir aus unserem Google-Unternehmensprofil übernommen und zeigen
              sie als Text an, mit dem Namen, den die Verfasserinnen und Verfasser dort öffentlich angegeben haben. Dafür wird
              keine Verbindung zu Google aufgebaut.
            </p>

            <h2>11. Ihre Rechte</h2>
            <p>
              Sie haben im Rahmen der gesetzlichen Vorgaben jederzeit das Recht auf Auskunft über Ihre bei uns gespeicherten
              Daten (Art. 15 DSGVO), auf Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO) und Einschränkung der
              Verarbeitung (Art. 18 DSGVO) sowie auf Datenübertragbarkeit (Art. 20 DSGVO). Haben Sie in eine Verarbeitung
              eingewilligt, können Sie die Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO).
              Für Google Ads nutzen Sie dazu die jederzeit erreichbaren Cookie-Einstellungen; im Übrigen wenden Sie sich an die
              oben genannten Kontaktdaten.
            </p>
            <h3>Widerspruchsrecht</h3>
            <p>
              Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, können Sie der Verarbeitung aus Gründen,
              die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO). Wir verarbeiten die Daten
              dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und
              Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von
              Rechtsansprüchen.
            </p>
            <h3>Beschwerderecht</h3>
            <p>
              Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für uns zuständig ist der
              Landesbeauftragte für den Datenschutz und die Informationsfreiheit Rheinland-Pfalz, Hintere Bleiche 34,
              55116 Mainz (<a href="https://www.datenschutz.rlp.de/" target="_blank" rel="noopener noreferrer">www.datenschutz.rlp.de</a>).
            </p>

            <h2>12. Automatisierte Entscheidungen</h2>
            <p>Eine automatisierte Entscheidungsfindung einschließlich Profiling findet nicht statt.</p>

            <p className="legal__date">Stand: 16. Oktober 2026</p>
          </div>
        </div>
      </section>
    </main>
  );
}
