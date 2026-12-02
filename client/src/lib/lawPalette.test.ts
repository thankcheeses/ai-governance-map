import { describe, expect, it } from 'vitest';
import { FRAMEWORKS, COUNTRY_AI_LAWS } from '@/data/governance';
import {
  BINDING_FAMILIES,
  BINDING_INKS,
  LAND_PAPER,
  LAW_FAMILIES,
  familyMatch,
  lawFamilyById,
  resolveLawFamily,
} from './lawPalette';

// Relative luminance, for checking swatches are actually distinguishable.
const lum = (hex: string) => {
  const n = parseInt(hex.replace('#', ''), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe('law family palette', () => {
  it('invents no category: every coloured instrument exists in the register', () => {
    const slugs = new Set(FRAMEWORKS.map((f) => f.slug));
    for (const f of BINDING_FAMILIES) {
      expect(slugs.has(f.frameworkSlug as string), `${f.id} -> ${f.frameworkSlug}`).toBe(true);
    }
  });

  it('never draws a country in another instrument\'s colour', () => {
    // A binding country either has its own family or the shared 'other' ink.
    // It must never borrow a named family (the old fallback painted it EU blue,
    // so the map quietly lied about which law binds it).
    const slugs = new Set(FRAMEWORKS.map((f) => f.slug));
    for (const c of COUNTRY_AI_LAWS.filter((c) => c.status === 'binding')) {
      expect(c.frameworkSlug, `${c.name} has no instrument`).toBeTruthy();
      expect(slugs.has(c.frameworkSlug as string), `${c.name} -> ${c.frameworkSlug}`).toBe(true);
      const fam = lawFamilyById(resolveLawFamily('binding', c.frameworkSlug));
      expect(fam.frameworkSlug === c.frameworkSlug || fam.id === 'other', c.name).toBe(true);
    }
    expect(resolveLawFamily('binding', 'not-a-real-slug')).toBe('other');
  });

  it('resolves each country to the family of the law that binds it', () => {
    expect(resolveLawFamily('binding', 'eu-ai-act')).toBe('eu');
    expect(resolveLawFamily('binding', 'vietnam-ai-law')).toBe('vietnam');
    expect(resolveLawFamily('binding', 'china-genai-interim-measures')).toBe('china');
    expect(resolveLawFamily('none')).toBe('no-national-law');
    expect(resolveLawFamily('unknown')).toBe('unresearched');
  });

  it('separates "checked, no law" from "nobody checked"', () => {
    // Collapsing these two is the single most damaging thing this map could do.
    const none = lawFamilyById('no-national-law');
    const unknown = lawFamilyById('unresearched');
    expect(none.id).not.toBe(unknown.id);
    expect(none.color).not.toBe(unknown.color);
    expect(none.fillOpacity).toBeGreaterThan(unknown.fillOpacity);
    expect(unknown.note).toMatch(/not evidence that no law exists/i);
  });

  it('warns that grey is national-only, so the US does not read as lawless', () => {
    expect(lawFamilyById('no-national-law').note).toMatch(/sub-national/i);
    expect(lawFamilyById('no-national-law').label).toMatch(/national/i);
  });

  it('separates the instrument colours by lightness, not only by hue', () => {
    // Hue alone fails for a colour-blind reader, and teal-vs-green is exactly
    // the pair that disappears. The five instrument colours were chosen by
    // search to sit on a luminance ramp; this holds that floor so a later
    // "nicer" colour cannot quietly collapse two instruments into one tone.
    const colors = BINDING_INKS.map((f) => f.color);
    expect(new Set(colors).size).toBe(colors.length);
    for (let i = 0; i < colors.length; i++) {
      for (let j = i + 1; j < colors.length; j++) {
        expect(contrast(colors[i], colors[j]), `${colors[i]} vs ${colors[j]}`).toBeGreaterThan(1.2);
      }
    }
  });

  it('keeps the two "no instrument" swatches visibly neutral', () => {
    // These two are told apart from the coloured families by being grey, which
    // survives any colour vision, so they are held to desaturation rather than
    // to the luminance ramp.
    for (const id of ['no-national-law', 'unresearched'] as const) {
      const hex = lawFamilyById(id).color.replace('#', '');
      const ch = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      expect(Math.max(...ch) - Math.min(...ch), id).toBeLessThan(45);
    }
  });

  it('keeps every instrument legible on the land paper it is printed on', () => {
    // The map and the legend both show ink on LAND_PAPER, so that is the
    // background that matters.
    for (const f of BINDING_INKS) {
      expect(contrast(f.color, LAND_PAPER), f.id).toBeGreaterThan(1.8);
    }
  });

  it('builds a MapLibre match expression covering every family', () => {
    const expr = familyMatch((f) => f.color, '#000000');
    expect(expr[0]).toBe('match');
    expect(expr[1]).toEqual(['get', 'lawFamily']);
    for (const f of LAW_FAMILIES) expect(expr).toContain(f.id);
    expect(expr[expr.length - 1]).toBe('#000000');
    // match pairs + head + fallback
    expect(expr.length).toBe(2 + LAW_FAMILIES.length * 2 + 1);
  });
});
