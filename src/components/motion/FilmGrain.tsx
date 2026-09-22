import { useMemo } from 'react';

export function FilmGrain() {
  const grain = useMemo(
    () => (
      <svg className="h-full w-full" aria-hidden="true">
        <filter id="pt-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#pt-grain)" />
      </svg>
    ),
    []
  );

  return (
    <div className="fixed inset-0 z-[80] pointer-events-none opacity-[0.035] mix-blend-multiply" aria-hidden="true">
      {grain}
    </div>
  );
}