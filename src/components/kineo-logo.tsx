/** kineō app icon tile. The sky colours live only here, scoped to the logo artwork. */
export function KineoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width="100" height="100" rx="22.37" fill="#0C4A6E" />
      <g transform="translate(17 17) scale(0.66)" fill="none">
        <circle cx="50" cy="61" r="19" strokeWidth="12" stroke="#7DD3FC" />
        <path d="M36 26 H64" strokeWidth="8" strokeLinecap="round" stroke="#38BDF8" />
      </g>
    </svg>
  );
}
