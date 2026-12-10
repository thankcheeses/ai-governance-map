import { FRAMEWORK_TAG_DESCRIPTION, FRAMEWORK_TAG_LABEL, frameworkTags } from '@/data/governance';

/**
 * Topic tags on an instrument ("Voice AI", "Payer AI"). The title attribute
 * carries what the tag claims, so a chip never says more than the register does.
 */
export default function TagChips({ slug }: { slug: string }) {
  const tags = frameworkTags(slug);
  if (tags.length === 0) return null;
  return (
    <span className="inline-flex flex-wrap gap-1 align-middle">
      {tags.map((t) => (
        <span
          key={t}
          title={FRAMEWORK_TAG_DESCRIPTION[t]}
          className="rounded border border-border px-1.5 py-px font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted-foreground"
        >
          {FRAMEWORK_TAG_LABEL[t]}
        </span>
      ))}
    </span>
  );
}
