import type { Lang } from './i18n';
import type { Finish, Tile } from './tiles';
import { tileSize } from './tiles';

type TileLook = 'marble' | 'concrete' | 'onyx' | 'stone' | 'wood' | 'structured' | 'minimal';
type LocalText = readonly [de: string, en: string];

interface TileProfile {
  catalogPage: number;
  look: TileLook;
  palette: LocalText;
  movement: LocalText;
}

const p = (catalogPage: number, look: TileLook, palette: LocalText, movement: LocalText): TileProfile =>
  ({ catalogPage, look, palette, movement });

/**
 * Visual descriptions are based on the supplied Keramiksan tile catalogue and the client's
 * matching product photographs. Technical values remain limited to the catalogue labels.
 */
export const TILE_PROFILES: Record<string, TileProfile> = {
  'anty-sky-white': p(3, 'marble', ['kühles Weiß mit zarten Blau- und Grautönen', 'cool white with delicate blue and grey tones'], ['eine weiche, fast transparente Aderung', 'soft, almost translucent veining']),
  'ashwin-black': p(7, 'concrete', ['tiefes Anthrazit bis Schwarz', 'deep anthracite to black'], ['eine ruhige, mineralische Wolkung', 'a calm mineral clouding']),
  'ashwin-anthrazit': p(6, 'concrete', ['dunkles Anthrazit', 'dark anthracite'], ['eine fein changierende, zurückhaltende Struktur', 'a subtly shifting, restrained texture']),
  'ashwin-ivory': p(9, 'concrete', ['warmes Elfenbein', 'warm ivory'], ['eine gleichmäßige, sanft bewölkte Oberfläche', 'an even, softly clouded surface']),
  'ashwin-latte': p(10, 'concrete', ['warmes Taupe und Sand', 'warm taupe and sand'], ['eine weiche, natürliche Wolkung', 'soft, natural clouding']),
  'ashwin-misty': p(11, 'concrete', ['helles Nebelgrau', 'light mist grey'], ['eine feine, gleichmäßige Betonzeichnung', 'a fine, even concrete texture']),
  'ashwin-grey': p(8, 'concrete', ['ausgewogenes Mittelgrau', 'balanced mid grey'], ['eine ruhige, tonale Marmorierung', 'calm tonal mottling']),
  'ashwin-silver': p(14, 'concrete', ['silbriges Hellgrau', 'silvery light grey'], ['eine fein bewölkte, luftige Struktur', 'a finely clouded, airy texture']),
  'boun-ferragosto': p(17, 'marble', ['tiefes Nachtblau bis Schwarz', 'deep midnight blue to black'], ['markante goldfarbene Linien', 'distinctive gold-coloured lines']),
  'cerribean-beige': p(18, 'marble', ['helles Cremebeige', 'light cream beige'], ['helle, verzweigte Steinadern', 'light branching stone veins']),
  'concrete-grey': p(19, 'concrete', ['dunkles Graphitgrau', 'dark graphite grey'], ['eine rauchige, mineralische Tiefenwirkung', 'a smoky mineral depth']),
  'concrete-white': p(20, 'concrete', ['helles Grau und gebrochenes Weiß', 'light grey and off-white'], ['eine weiche, flächige Betonwolkung', 'soft, broad concrete clouding']),
  'esterda-latte': p(22, 'marble', ['Elfenbein mit warmen Rosé- und Beigetönen', 'ivory with warm blush and beige tones'], ['ein feines Netz aus grauen und warmen Adern', 'a fine network of grey and warm veins']),
  'craft-white': p(23, 'structured', ['reines bis leicht gebrochenes Weiß', 'pure to softly off-white'], ['eine lineare, handwerklich wirkende Reliefzeichnung', 'a linear, crafted relief texture']),
  'emrance-grey': p(24, 'stone', ['kühles Mittelgrau', 'cool mid grey'], ['weiche, diagonale Steinadern', 'soft diagonal stone veins']),
  'emrance-white': p(25, 'stone', ['helles Weißgrau', 'light white-grey'], ['eine feine, transparente Diagonalzeichnung', 'fine translucent diagonal movement']),
  'heaven-bone': p(26, 'onyx', ['warmes Bone und Creme', 'warm bone and cream'], ['eine sehr ruhige, fast homogene Tiefenwirkung', 'a very calm, almost uniform depth']),
  'ice-onyx-grey': p(27, 'onyx', ['eisiges Hellgrau und Weiß', 'icy light grey and white'], ['breite, kristallin wirkende Adern', 'broad crystalline-looking veins']),
  'onyx-cafe-peach': p(31, 'onyx', ['Pfirsich, Creme und warmes Weiß', 'peach, cream and warm white'], ['sanfte, lichtdurchflutet wirkende Schichten', 'soft, luminous-looking layers']),
  'onyx-cafe-white': p(33, 'onyx', ['milchiges Weiß mit kühlen Grautönen', 'milky white with cool grey tones'], ['eine fließende, transparente Wolkung', 'flowing translucent clouding']),
  'orion-peach': p(35, 'marble', ['helles Grau mit Pfirsich- und Kupfertönen', 'light grey with peach and copper tones'], ['eine lebhafte, fein verzweigte Aderung', 'lively, finely branching veining']),
  'segate-white': p(36, 'marble', ['klares Weiß', 'clear white'], ['dramatische schwarze und bernsteinfarbene Adern', 'dramatic black and amber veins']),
  'sivas-black': p(37, 'concrete', ['dunkles Kohlegrau', 'dark charcoal grey'], ['eine ruhige, tonale Steinstruktur', 'a calm tonal stone texture']),
  'sivas-silver': p(41, 'concrete', ['helles Silbergrau', 'light silver grey'], ['eine sanfte, gleichmäßige Wolkung', 'soft, even clouding']),
  'sky-onyx': p(42, 'onyx', ['kühles Weiß', 'cool white'], ['großzügige, blassgraue Onyxadern', 'broad pale-grey onyx veins']),
  'statuario-eva': p(43, 'marble', ['klares Weiß', 'clear white'], ['prägnante, weit laufende graue Adern', 'distinct, widely spaced grey veins']),
  'super-white-89-plus': p(45, 'minimal', ['reines Weiß', 'pure white'], ['eine bewusst reduzierte, nahezu homogene Fläche', 'a deliberately minimal, almost uniform surface']),
  'vz-1021': p(46, 'onyx', ['Sand, Beige und helles Karamell', 'sand, beige and light caramel'], ['breite, weich geschichtete Onyxlinien', 'broad, softly layered onyx lines']),
  'vz-13070': p(48, 'onyx', ['Cremeweiß mit zarten Pfirsich- und Grautönen', 'cream white with delicate peach and grey tones'], ['eine helle, wolkige Tiefenzeichnung', 'light, clouded depth']),
  'vz-13071': p(50, 'onyx', ['Elfenbein und helles Pfirsich', 'ivory and pale peach'], ['eine weich geschichtete, warme Bewegung', 'softly layered warm movement']),
  'vz-13072': p(51, 'marble', ['klares Weiß mit sehr hellem Grau', 'clear white with very light grey'], ['lange, feine Marmoradern', 'long, fine marble veins']),
  'vz-13073': p(52, 'onyx', ['kühles Weißgrau', 'cool white-grey'], ['eine breite, transluzent wirkende Wolkung', 'broad, translucent-looking clouding']),
  'willium-dark': p(53, 'marble', ['tiefes Anthrazit', 'deep anthracite'], ['scharfe, helle Adern mit natürlicher Bewegung', 'sharp light veins with natural movement']),
  'beton-ivory': p(54, 'concrete', ['warmes Elfenbein und helles Beige', 'warm ivory and light beige'], ['eine ruhige, fein wolkige Betonoptik', 'a calm, finely clouded concrete look']),
  'avion-onyx': p(55, 'onyx', ['Cremeweiß und helles Beige', 'cream white and light beige'], ['breite, weich ineinanderlaufende Onyxschichten', 'broad, softly blended onyx layers']),
  'armani-light': p(56, 'marble', ['sehr helles Grau und Weiß', 'very light grey and white'], ['feine warme Linien in einer ruhigen Marmorfläche', 'fine warm lines across a calm marble surface']),
  'benito-brown': p(57, 'onyx', ['Karamell, Sand und warmes Beige', 'caramel, sand and warm beige'], ['kristallin wirkende, weich gebrochene Schichten', 'crystalline-looking, softly broken layers']),
  'benito-fog': p(58, 'onyx', ['Nebelgrau und gedämpftes Beige', 'mist grey and muted beige'], ['eine ruhige, geschichtete Mineralzeichnung', 'a calm, layered mineral texture']),
  'exotica-bianco': p(59, 'stone', ['helles Weißgrau', 'light white-grey'], ['ein feines Netz aus hellen Steinlinien', 'a fine network of light stone lines']),
  'beton-white': p(60, 'concrete', ['warmes Weiß und helles Creme', 'warm white and light cream'], ['eine besonders ruhige, gleichmäßige Betonwolkung', 'especially calm, even concrete clouding']),
  'nordik-grey': p(61, 'stone', ['Silbergrau und gebrochenes Weiß', 'silver grey and off-white'], ['eine markante, brekzienartige Gesteinszeichnung', 'a distinctive breccia-like stone pattern']),
  'elite-beige': p(63, 'wood', ['Honigbeige und warmes Braun', 'honey beige and warm brown'], ['eine fließende, lebendige Holzmaserung', 'flowing, lively wood grain']),
  'fury-white': p(64, 'marble', ['klares Weiß', 'clear white'], ['scharfe, expressive schwarze Adern', 'sharp, expressive black veins']),
  'novella-nero': p(65, 'marble', ['tiefes Schwarz', 'deep black'], ['großzügige gold- und kupferfarbene Adern', 'broad gold and copper-coloured veins']),
  'fury-black': p(66, 'marble', ['tiefes Schwarz', 'deep black'], ['klare, kontrastreiche weiße Adern', 'clear, high-contrast white veins']),
  'latin-beige': p(67, 'stone', ['warmes Beige und Creme', 'warm beige and cream'], ['eine lineare, travertinartige Schichtung', 'linear, travertine-like layering']),
  'latin-verde': p(68, 'stone', ['Silbergrau mit kühlen Grüntönen', 'silver grey with cool green tones'], ['eine dichte, horizontal geschichtete Steinzeichnung', 'dense, horizontally layered stone movement']),
  'mahavir-satuario': p(69, 'marble', ['klares Weiß', 'clear white'], ['wenige, fein gesetzte graue Adern', 'sparse, finely placed grey veins']),
  'cristela-crema': p(70, 'stone', ['Creme, Greige und helles Grau', 'cream, greige and light grey'], ['eine weiche, diagonal laufende Natursteinzeichnung', 'soft diagonal natural-stone movement']),
  'pacific-crema': p(71, 'stone', ['warmes Creme und helles Beige', 'warm cream and light beige'], ['feine, linear verlaufende Kalksteinstrukturen', 'fine linear limestone-like structures']),
  'onix-grey': p(72, 'onyx', ['eisiges Blau- und Hellgrau', 'icy blue-grey and light grey'], ['helle Schichten mit einzelnen warmen Akzenten', 'light layers with occasional warm accents']),
  'statuario-river': p(73, 'marble', ['klares Weiß', 'clear white'], ['sparsame, fließende graue Marmoradern', 'sparse, flowing grey marble veins']),
  'bianco-doumiti': p(74, 'stone', ['helles Weiß und Creme', 'light white and cream'], ['eine sehr feine, längs laufende Struktur', 'a very fine lengthwise texture']),
  'onix-white': p(75, 'onyx', ['milchiges Weiß', 'milky white'], ['sanft geschichtete, transluzent wirkende Flächen', 'softly layered, translucent-looking areas']),
};

const LOOK_LABELS: Record<TileLook, LocalText> = {
  marble: ['Marmoroptik', 'Marble look'],
  concrete: ['Betonoptik', 'Concrete look'],
  onyx: ['Onyxoptik', 'Onyx look'],
  stone: ['Natursteinoptik', 'Natural stone look'],
  wood: ['Holzoptik', 'Wood look'],
  structured: ['Strukturoptik', 'Textured look'],
  minimal: ['Minimalistische Optik', 'Minimal look'],
};

const FINISH_EFFECT: Record<Finish, LocalText> = {
  matt: ['Die matte Oberfläche hält die Gesamtwirkung ruhig und zurückhaltend.', 'The matt surface keeps the overall effect calm and understated.'],
  glossy: ['Die glänzende Oberfläche verstärkt Licht, Farbe und räumliche Tiefe.', 'The glossy surface strengthens light, colour and visual depth.'],
  highgloss: ['Die hochglänzende Oberfläche betont Kontrast und Farbtiefe besonders deutlich.', 'The high-gloss surface places extra emphasis on contrast and colour depth.'],
  carving: ['Das Carving-Finish ergänzt die Zeichnung um eine fühlbare Struktur.', 'The carving finish adds a tactile structure to the design.'],
  polished: ['Die polierte Oberfläche bringt Farbe und Zeichnung klar zur Geltung.', 'The polished surface brings colour and pattern clearly to the fore.'],
};

const LOOK_PLANNING: Record<TileLook, LocalText> = {
  marble: ['Die Marmoroptik eignet sich als prägende Fläche und braucht keine zusätzliche, unruhige Dekoration.', 'The marble look works well as a defining surface and needs no additional busy decoration.'],
  concrete: ['Die Betonoptik schafft einen ruhigen, architektonischen Hintergrund für Holz, Metall und klare Möbelformen.', 'The concrete look creates a calm architectural backdrop for wood, metal and clean-lined furniture.'],
  onyx: ['Die Onyxoptik lebt von räumlicher Tiefe und kommt auf großzügigen, gut beleuchteten Flächen besonders klar zur Geltung.', 'The onyx look draws on visual depth and reads especially clearly across generous, well-lit surfaces.'],
  stone: ['Die Natursteinoptik bringt mineralische Bewegung in den Raum, ohne die Pflegeanforderungen eines echten Steinblocks zu behaupten.', 'The natural-stone look brings mineral movement into the room without claiming the care properties of a solid natural stone.'],
  wood: ['Die Holzoptik bringt Wärme und eine längs gerichtete Bewegung in die Gestaltung. Die Ausrichtung sollte vor der Verlegung festgelegt werden.', 'The wood look adds warmth and directional movement. Its orientation should be decided before installation.'],
  structured: ['Die Strukturoptik verändert sich mit Blickwinkel und Lichteinfall. Eine Musterfläche hilft, Relief und Schattenwirkung realistisch einzuschätzen.', 'The textured look changes with viewing angle and light. A sample area helps assess relief and shadow realistically.'],
  minimal: ['Die reduzierte Optik unterstützt ruhige Flächen und lässt Materialwechsel, Möbel und Architektur stärker in den Vordergrund treten.', 'The minimal look supports calm surfaces and gives material changes, furniture and architecture more emphasis.'],
};

const FINISH_PLANNING: Record<Finish, LocalText> = {
  matt: ['Mattes Finish verteilt Licht gleichmäßiger und zeigt weniger Spiegelung. Farbe und Haptik sollten trotzdem am Originalmuster geprüft werden.', 'A matt finish distributes light more evenly and shows fewer reflections. Colour and feel should still be checked on the original sample.'],
  glossy: ['Glänzendes Finish reagiert sichtbar auf Fenster, Leuchten und den Betrachtungswinkel. Im Showroom lässt sich diese Spiegelwirkung besser beurteilen als am Bildschirm.', 'A glossy finish responds visibly to windows, lighting and viewing angle. Its reflections are easier to judge in the showroom than on screen.'],
  highgloss: ['Hochglanz verstärkt Kontraste und Spiegelungen deutlich. Für die Planung ist deshalb entscheidend, das Muster unter einer ähnlichen Beleuchtung wie im Projekt zu sehen.', 'High gloss strongly increases contrast and reflections. It is therefore important to view the sample under lighting similar to the project.'],
  carving: ['Das Carving-Finish verbindet sichtbare Zeichnung und fühlbare Struktur. Relief, Reinigung und gewünschter Einsatzbereich sollten am Muster und im aktuellen Datenblatt geprüft werden.', 'The carving finish combines visible pattern and tactile structure. Relief, cleaning and the intended use should be checked on the sample and current data sheet.'],
  polished: ['Eine polierte Oberfläche verstärkt Farbe und Zeichnung. Spiegelung, Pflege und Einsatzbereich sollten vor der Entscheidung am Originalmaterial geprüft werden.', 'A polished surface strengthens colour and pattern. Reflection, care and intended use should be checked on the original material before choosing.'],
};

const FINISH_LABELS: Record<Finish, LocalText> = {
  matt: ['Matt', 'Matt'],
  glossy: ['Glänzend', 'Glossy'],
  highgloss: ['Hochglanz', 'High gloss'],
  carving: ['Carving-Finish', 'Carving finish'],
  polished: ['Poliert', 'Polished'],
};

function local(text: LocalText, lang: Lang) {
  return text[lang === 'de' ? 0 : 1];
}

export function tileScene(tile: Tile) {
  return `/assets/img/tiles/scenes/${tile.id}.jpg`;
}

export function tileEditorial(tile: Tile, lang: Lang) {
  const profile = TILE_PROFILES[tile.id];
  if (!profile) return null;

  const palette = local(profile.palette, lang);
  const movement = local(profile.movement, lang);
  const look = local(LOOK_LABELS[profile.look], lang);
  const finishEffect = local(FINISH_EFFECT[tile.finish], lang);
  const lookPlanning = local(LOOK_PLANNING[profile.look], lang);
  const finishPlanning = local(FINISH_PLANNING[tile.finish], lang);
  const finishLabel = local(FINISH_LABELS[tile.finish], lang);
  const size = tileSize(tile);
  const description = lang === 'de'
    ? `Die Farbwelt von ${tile.name} ist von ${palette} geprägt. Das Dekor zeigt ${movement}. ${finishEffect}`
    : `${tile.name} is defined by ${palette}. Its design shows ${movement}. ${finishEffect}`;
  const formatNote = lang === 'de'
    ? `${size} gibt der Gestaltung einen großzügigen Maßstab und reduziert den sichtbaren Fugenanteil.`
    : `${size} gives the design a generous scale and reduces the visible share of joints.`;
  const variationNote = tile.faces
    ? (lang === 'de'
      ? `${tile.faces} Motivvarianten sorgen dafür, dass sich die Zeichnung über größere Flächen natürlicher wiederholt.`
      : `${tile.faces} pattern variations help the design repeat more naturally across larger areas.`)
    : (lang === 'de'
      ? 'Die ruhige Zeichnung ist für eine bewusst reduzierte Flächenwirkung angelegt.'
      : 'The calm design is intended for a deliberately minimal surface effect.');
  const combinationNote = lang === 'de'
    ? `${lookPlanning} Die Farbwelt „${palette}“ lässt sich tonal fortführen oder als Kontrast zu ruhigen, einfarbigen Materialien einsetzen.`
    : `${lookPlanning} The “${palette}” colour palette can be continued tonally or contrasted with calm, plain materials.`;
  const technicalNote = lang === 'de'
    ? `Der vorliegende Katalog bestätigt für ${tile.name} das Format ${size}, die Oberfläche ${finishLabel} und ${tile.faces ? `${tile.faces} Motivvarianten` : 'eine reduzierte Zeichnung'}. Angaben zu Rutschhemmung, Frostbeständigkeit, Stärke und Rektifizierung sind dort nicht ausgewiesen und müssen für das konkrete Projekt separat bestätigt werden.`
    : `The supplied catalogue confirms ${size}, the ${finishLabel} finish and ${tile.faces ? `${tile.faces} pattern variations` : 'a minimal design'} for ${tile.name}. Slip resistance, frost resistance, thickness and rectification are not listed there and must be confirmed separately for the specific project.`;

  return {
    ...profile,
    look,
    palette,
    movement,
    description,
    formatNote,
    variationNote,
    combinationNote,
    finishPlanning,
    technicalNote,
    scene: tileScene(tile),
  };
}

export function hasVerifiedTileProfile(tile: Tile) {
  return Boolean(TILE_PROFILES[tile.id]);
}
