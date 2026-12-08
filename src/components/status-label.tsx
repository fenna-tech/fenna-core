/** The one status style: plain text next to the product name. No pill, no dot, no colour. */
export function StatusLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`block text-sm font-medium text-[var(--color-text-secondary)] ${className}`}>
      {children}
    </span>
  );
}
