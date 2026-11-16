/**
 * Kineō app icon tile, rendered inline so it adapts to the site's `.dark` theme class.
 * Light: sky-100 tile, sky-800 ring, sky-600 bar. Dark: sky-900 tile, sky-300 ring, sky-400 bar.
 * The sky colors live only here, scoped to the logo artwork.
 */
export function KineoIcon({
  size = 44,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-block shrink-0 overflow-hidden rounded-[22.37%] shadow-xs outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="block h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <rect
          x="0.5"
          y="0.5"
          width="99"
          height="99"
          rx="22.37"
          strokeWidth="1"
          className="fill-[#E0F2FE] stroke-[#BAE6FD] dark:fill-[#0C4A6E] dark:stroke-[#075985]"
        />
        <g transform="translate(17 17) scale(0.66)">
          <circle
            cx="50"
            cy="61"
            r="19"
            strokeWidth="12"
            fill="none"
            className="stroke-[#075985] dark:stroke-[#7DD3FC]"
          />
          <path
            d="M36 26 H64"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            className="stroke-[#0284C7] dark:stroke-[#38BDF8]"
          />
        </g>
      </svg>
    </span>
  );
}
