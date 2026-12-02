import { describe, expect, it } from 'vitest';
import worldTopo from 'world-atlas/countries-110m.json';
import { COUNTRY_AI_LAWS, FRAMEWORKS, OBLIGATIONS } from './governance';

const ATLAS_NAMES = new Set(
  (worldTopo as unknown as { objects: { countries: { geometries: { properties: { name: string } }[] } } }).objects.countries.geometries.map(
    (g) => g.properties.name,
  ),
);

// Too small for the 1:110m atlas: kept in the register (search and the panel
// still find them) but drawn nowhere on the globe. Listed, not silently lost.
const TOO_SMALL_TO_DRAW = new Set(['Singapore']);

describe('country register', () => {
  it('names every country exactly as the map draws it', () => {
    // A row the atlas cannot match is a finding the globe silently drops.
    for (const c of COUNTRY_AI_LAWS) {
      if (TOO_SMALL_TO_DRAW.has(c.name)) continue;
      expect(ATLAS_NAMES.has(c.name), c.name).toBe(true);
    }
    for (const n of TOO_SMALL_TO_DRAW) expect(ATLAS_NAMES.has(n), n).toBe(false);
  });

  it('records each country once', () => {
    const names = COUNTRY_AI_LAWS.map((c) => c.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('dates and classifies every source it cites', () => {
    for (const c of COUNTRY_AI_LAWS.filter((c) => c.source)) {
      expect(c.source!.checked, c.name).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(['primary', 'official-guidance', 'secondary'], c.name).toContain(c.source!.tier);
      expect(c.source!.citation.length, c.name).toBeGreaterThan(10);
    }
  });

  it('gives every binding country a binding instrument with at least one obligation', () => {
    for (const c of COUNTRY_AI_LAWS.filter((c) => c.status === 'binding')) {
      const fw = FRAMEWORKS.find((f) => f.slug === c.frameworkSlug);
      expect(fw, c.name).toBeDefined();
      expect(fw!.type, c.name).toMatch(/\(Binding\)/);
      expect(OBLIGATIONS.some((o) => o.framework === fw!.shortCode), c.name).toBe(true);
    }
  });

  it('only adds a national supplement to an EU member state, naming that state', () => {
    for (const c of COUNTRY_AI_LAWS.filter((c) => c.supplementSlug)) {
      expect(c.frameworkSlug, c.name).toBe('eu-ai-act');
      const fw = FRAMEWORKS.find((f) => f.slug === c.supplementSlug);
      expect(fw?.jurisdiction, c.name).toContain(c.name);
    }
  });

  it('keeps every framework short code unique, so obligations attach to one law', () => {
    const codes = FRAMEWORKS.map((f) => f.shortCode);
    expect(new Set(codes).size).toBe(codes.length);
  });
});
