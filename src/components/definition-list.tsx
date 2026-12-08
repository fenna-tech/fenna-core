/** Plain two-column text with thin rules between items. Used on the product pages instead of icon tiles. */
export function DefinitionList({ items }: { items: { term: string; body: string }[] }) {
  return (
    <dl className="mt-5 md:mt-6">
      {items.map((item) => (
        <div
          key={item.term}
          className="grid gap-2 border-t border-[var(--color-border-subtle)] py-5 md:grid-cols-[160px_1fr] md:gap-8"
        >
          <dt className="text-lg font-medium text-[var(--color-text-primary)]">{item.term}</dt>
          <dd className="max-w-[32.5rem] text-base leading-[1.6] text-[var(--color-text-secondary)] [text-wrap:pretty]">
            {item.body}
          </dd>
        </div>
      ))}
    </dl>
  );
}
