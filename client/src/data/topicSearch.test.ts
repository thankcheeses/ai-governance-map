import { describe, expect, it } from 'vitest';
import { FRAMEWORKS, FRAMEWORK_TAGS, isBinding } from './governance';
import { lawsMatching, mapTargetFor, tagsForQuery } from './topicSearch';

describe('topic tags', () => {
  it('only tag instruments the register carries', () => {
    const slugs = new Set(FRAMEWORKS.map((f) => f.slug));
    for (const slug of Object.keys(FRAMEWORK_TAGS)) expect(slugs.has(slug), slug).toBe(true);
  });

  it('only tag binding law, so a voluntary framework is never searched up as a rule', () => {
    for (const slug of Object.keys(FRAMEWORK_TAGS)) {
      const f = FRAMEWORKS.find((x) => x.slug === slug);
      expect(f && isBinding(f), slug).toBe(true);
    }
  });

  it('reads reader words as tags', () => {
    expect(tagsForQuery('robocall')).toContain('voice');
    expect(tagsForQuery('voice agents')).toContain('voice');
    expect(tagsForQuery('prior authorization')).toContain('payer');
    expect(tagsForQuery('xy')).toEqual([]);
  });
});

describe('law search', () => {
  it('puts every state and national instrument somewhere on the map', () => {
    for (const f of FRAMEWORKS.filter(isBinding)) {
      if (f.jurisdiction === 'EU' || /Global|Council of Europe/.test(f.jurisdiction)) continue;
      expect(mapTargetFor(f), `${f.slug} (${f.jurisdiction})`).not.toBeNull();
    }
  });

  it('finds voice-agent law across jurisdictions', () => {
    const hits = lawsMatching('voice', 20);
    const places = new Set(hits.map((h) => h.target.id));
    expect(places.has('California')).toBe(true);
    expect(places.has('Pennsylvania')).toBe(true);
    expect(places.has('United States of America')).toBe(true);
    for (const h of hits) expect(h.tags).toContain('voice');
  });

  it('resolves a federal rule to the country and a state law to its state', () => {
    const tcpa = FRAMEWORKS.find((f) => f.slug === 'tcpa-ai-voice')!;
    expect(mapTargetFor(tcpa)).toEqual({ kind: 'country', id: 'United States of America' });
    const tn = FRAMEWORKS.find((f) => f.slug === 'tn-elvis-act')!;
    expect(mapTargetFor(tn)).toEqual({ kind: 'state', id: 'Tennessee' });
  });

  it('finds a law by its title', () => {
    expect(lawsMatching('AB 3030').map((h) => h.framework.slug)).toContain('ca-ab-3030');
  });
});
