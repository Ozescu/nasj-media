/** Static film-grain overlay. Purely decorative, no animation. */
export function Grain() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] h-full w-full opacity-[0.05]"
    >
      <filter id="nasj-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#nasj-grain)" />
    </svg>
  );
}
