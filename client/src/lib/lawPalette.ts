import { INK, LAND_PAPER, PAPER } from './mapInk';

// ---------------------------------------------------------------------------
// Country colour, by the instrument that actually binds the country.
//
// The register records exactly two verified national statuses — `binding` and
// `none` — plus `unknown` for countries nobody has checked yet. So a palette
// cannot encode "how strict" a country is: no such field exists, and inventing
// a severity scale would be inventing data.
//
// What the register *does* already carry on every bound country is
// `frameworkSlug`: WHICH instrument binds it. That is a real, sourced,
// multi-valued attribute, and it is what these colours encode. A reader can
// therefore see at a glance that the EU bloc is one instrument, and that Korea,
// China, India and Vietnam each legislated separately — a fact the previous
// single-teal globe actively hid.
//
// Two rules keep the encoding honest:
//
//   1. A family exists only where the register has a framework for it. Adding a
//      colour here without a corresponding entry in FRAMEWORKS is a bug, and a
//      test enforces it.
//   2. The five instrument colours sit on a deliberate luminance ramp, not just
//      on different hues, so they stay separable without colour vision. The
//      assignment was picked by search, not by eye: the worst pair differs by
//      1.25x in relative luminance, and a test holds that floor.
//   3. Colour is never the only channel. Extrusion height still encodes status,
//      the country panel still names the instrument in words, and the legend
//      spells out every swatch. Nobody has to distinguish magenta from orange
//      to use this map.
// ---------------------------------------------------------------------------

export type LawFamily =
  | 'eu'
  | 'korea'
  | 'china'
  | 'india'
  | 'vietnam'
  | 'other'
  | 'no-national-law'
  | 'unresearched';

export interface LawFamilyStyle {
  id: LawFamily;
  /** Legend label. Says what the colour means, not what colour it is. */
  label: string;
  /** Slug in FRAMEWORKS, where the family corresponds to one instrument. */
  frameworkSlug?: string;
  /** Fill/extrusion colour on the globe. */
  color: string;
  /** Brighter edge colour for the border and its travelling trail. */
  edge: string;
  /** Fill opacity on the globe. Unresearched stays near-invisible on purpose. */
  fillOpacity: number;
  /** Extrusion height in metres — status, not strictness. Binding rises. */
  height: number;
  /** One line for the legend, where the colour alone would mislead. */
  note?: string;
}

// ONE SYSTEM, PRINTED-ATLAS STYLE. Land is pale sand paper; an instrument is
// ink on that paper. The inks, the paper and the metric ramps all come from
// ./mapInk, which explains how they were generated. Earlier pastel/neon fills
// were translucent over navy and turned muddy where they overlapped the relief.
export { LAND_PAPER };

export const LAW_FAMILIES: LawFamilyStyle[] = [
  {
    id: 'eu',
    label: 'EU AI Act',
    frameworkSlug: 'eu-ai-act',
    color: INK.eu.color,
    edge: INK.eu.edge,
    fillOpacity: 0.95,
    height: 230000,
  },
  {
    id: 'korea',
    label: 'Korea — AI Basic Act',
    frameworkSlug: 'korea-ai-basic-act',
    color: INK.korea.color,
    edge: INK.korea.edge,
    fillOpacity: 0.95,
    height: 230000,
  },
  {
    id: 'china',
    label: 'China — GenAI Interim Measures',
    frameworkSlug: 'china-genai-interim-measures',
    color: INK.china.color,
    edge: INK.china.edge,
    fillOpacity: 0.95,
    height: 230000,
  },
  {
    id: 'india',
    label: 'India — IT Rules (synthetic media)',
    frameworkSlug: 'india-it-rules-synthetic-media',
    color: INK.india.color,
    edge: INK.india.edge,
    fillOpacity: 0.95,
    height: 230000,
  },
  {
    id: 'vietnam',
    label: 'Vietnam — Law on AI',
    frameworkSlug: 'vietnam-ai-law',
    color: INK.vietnam.color,
    edge: INK.vietnam.edge,
    fillOpacity: 0.95,
    height: 230000,
  },
  {
    // Not one instrument: every binding national AI law without a family of
    // its own above. Shares one ink so the palette stays separable as the
    // register grows; the instrument is always named in words.
    id: 'other',
    label: 'Other national AI law',
    color: INK.other.color,
    edge: INK.other.edge,
    fillOpacity: 0.95,
    height: 230000,
    note: 'Each a separate statute. Hover or open a country to see which.',
  },
  {
    id: 'no-national-law',
    label: 'No binding national AI law',
    color: PAPER,
    edge: 'rgba(203,213,225,0.34)',
    fillOpacity: 0.9,
    height: 80000,
    // Without this the United States reads as "nothing is happening here",
    // which the register's own state-law panel disproves.
    note: 'Checked. Sub-national law may still apply — see the USA map.',
  },
  {
    id: 'unresearched',
    label: 'Not yet researched',
    color: LAND_PAPER,
    edge: 'rgba(203,213,225,0.22)',
    fillOpacity: 0.0,
    height: 0,
    note: 'Nobody has checked — not evidence that no law exists.',
  },
];

const BY_ID = new Map(LAW_FAMILIES.map((f) => [f.id, f]));
const BY_SLUG = new Map(
  LAW_FAMILIES.filter((f) => f.frameworkSlug).map((f) => [f.frameworkSlug as string, f]),
);

export const lawFamilyById = (id: LawFamily) => BY_ID.get(id) as LawFamilyStyle;

/** The families that represent one named binding instrument. */
export const BINDING_FAMILIES = LAW_FAMILIES.filter((f) => f.frameworkSlug);

/** Every family a binding country can be drawn in: the named ones plus 'other'. */
export const BINDING_INKS = LAW_FAMILIES.filter((f) => f.frameworkSlug || f.id === 'other');

/**
 * Resolve a country's family from what the register verified about it.
 * A binding country whose instrument has no family of its own is drawn in the
 * shared 'other' ink, never in another instrument's colour.
 */
export function resolveLawFamily(
  status: 'binding' | 'none' | 'unknown',
  frameworkSlug?: string,
): LawFamily {
  if (status === 'binding') return (frameworkSlug ? BY_SLUG.get(frameworkSlug)?.id : undefined) ?? 'other';
  if (status === 'none') return 'no-national-law';
  return 'unresearched';
}

/** `['match', ['get','lawFamily'], 'eu', <v>, …, <fallback>]` for MapLibre. */
export function familyMatch<T>(pick: (f: LawFamilyStyle) => T, fallback: T): unknown[] {
  const out: unknown[] = ['match', ['get', 'lawFamily']];
  for (const f of LAW_FAMILIES) out.push(f.id, pick(f));
  out.push(fallback);
  return out;
}
