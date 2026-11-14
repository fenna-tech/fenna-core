/**
 * The fenna mark: a lowercase "f" whose terminal unfurls like a fern fiddlehead.
 * Vector source of truth lives in /brand — keep both in sync via scripts/generate-brand.mjs.
 */
export function LogoMark({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <g
        stroke="currentColor"
        strokeWidth={10.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M41 84 V38 C41 25 50 17 60 17 C68 17 73 22 73 28 C73 34 68 37 63 36 C59 35 57 32 58 28" />
        <path d="M28 50 H60" />
      </g>
    </svg>
  );
}

/** Mark inside a botanical tile, matching the brand app icon. */
export function LogoTile({ className }: { className?: string }) {
  return (
    <span
      className={`flex items-center justify-center rounded-[0.7rem] bg-[var(--color-accent-solid)] text-[var(--color-text-on-accent)] shadow-sm border border-black/5 dark:border-white/10 ${
        className ?? "h-8 w-8"
      }`}
    >
      <LogoMark className="h-[62%] w-[62%]" />
    </span>
  );
}
