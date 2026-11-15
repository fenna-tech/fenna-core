/**
 * NavigateMyDay app logo at Google OAuth's required 120×120 size.
 * Renders the same asset submitted on the consent screen — exact 120×120 with no CSS scaling.
 */
export const NAVIGATE_LOGO_SIZE = 120 as const;

export function NavigateAppLogo({
  alt = "NavigateMyDay",
}: {
  alt?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- exact pixel size for Google brand verification
    <img
      src="/navigate/logo-120.png"
      alt={alt}
      width={NAVIGATE_LOGO_SIZE}
      height={NAVIGATE_LOGO_SIZE}
      className="rounded-[24px] shadow-xs ring-1 ring-[oklch(0_0_0/0.08)] dark:ring-[oklch(1_0_0/0.1)]"
      style={{
        width: NAVIGATE_LOGO_SIZE,
        height: NAVIGATE_LOGO_SIZE,
        display: "block",
      }}
    />
  );
}

/**
 * Adaptive NavigateMyDay app icon tile that switches between light and dark artwork.
 */
export function NavigateIcon({
  size = 44,
  alt = "",
  className = "",
}: {
  size?: number;
  alt?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-block shrink-0 overflow-hidden rounded-[22%] shadow-xs outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static adaptive icon */}
      <img
        src="/navigate/app-icon.png"
        alt={alt}
        width={size}
        height={size}
        className="block h-full w-full object-cover dark:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- static adaptive icon */}
      <img
        src="/navigate/app-icon-dark.png"
        alt={alt}
        width={size}
        height={size}
        className="hidden h-full w-full object-cover dark:block"
      />
    </span>
  );
}
