import {
  COUNTRY_AI_LAWS,
  FRAMEWORKS,
  FRAMEWORK_TAG_TERMS,
  STATE_AI_LAWS,
  frameworkTags,
  isBinding,
  type Framework,
  type FrameworkTag,
} from './governance';
import { jurisdictionNamesState } from './stateLaw';

// ---------------------------------------------------------------------------
// Search by law, not only by place.
//
// "voice", "robocall", "prior authorization", "AB 3030": a reader who knows
// what they are building, or which law they heard about, should land on the
// jurisdiction that holds it. Each hit resolves to a shape already drawn on
// the map, so opening it is the same as clicking there.
// ---------------------------------------------------------------------------

export interface MapTarget {
  kind: 'state' | 'country';
  id: string;
}

/**
 * Where an instrument sits on the map: a US state, a country, or nowhere
 * drawable (the EU as a bloc, global standards), which returns null.
 */
export function mapTargetFor(f: Framework): MapTarget | null {
  const j = f.jurisdiction.trim();
  if (j === 'US') return { kind: 'country', id: 'United States of America' };
  if (/,\s*USA$|^US \(/.test(j)) {
    const state = STATE_AI_LAWS.find((s) => jurisdictionNamesState(j, s.name));
    return state ? { kind: 'state', id: state.name } : null;
  }
  const country = COUNTRY_AI_LAWS.find((c) => j === c.name || j.startsWith(`${c.name} (`));
  return country ? { kind: 'country', id: country.name } : null;
}

/** Tags whose search terms the query names, e.g. "robocall" → voice. */
export function tagsForQuery(query: string): FrameworkTag[] {
  const q = query.trim().toLowerCase();
  if (q.length < 3) return [];
  return (Object.keys(FRAMEWORK_TAG_TERMS) as FrameworkTag[]).filter((t) =>
    FRAMEWORK_TAG_TERMS[t].some((term) => term.startsWith(q) || q.includes(term)),
  );
}

export interface LawHit {
  framework: Framework;
  tags: FrameworkTag[];
  target: MapTarget;
}

/** Binding instruments the query names by title, short code or topic tag, each with its place on the map. */
export function lawsMatching(query: string, limit = 12): LawHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 3) return [];
  const tags = tagsForQuery(q);
  const hits: LawHit[] = [];
  for (const f of FRAMEWORKS) {
    if (!isBinding(f)) continue;
    const fTags = frameworkTags(f.slug);
    const named = q.length >= 4 && f.name.toLowerCase().includes(q);
    const coded = f.shortCode.toLowerCase() === q;
    const tagged = fTags.some((t) => tags.includes(t));
    if (!named && !coded && !tagged) continue;
    const target = mapTargetFor(f);
    if (target) hits.push({ framework: f, tags: fTags, target });
  }
  return hits.slice(0, limit);
}
