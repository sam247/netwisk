const D = "M70 230C130 110 250 70 340 115";

/** The glowing hero whisk: draws in once, then a light sweeps along it on a loop. */
export function HeroWhisk() {
  return (
    <div className="hero-art">
      <div className="halo" aria-hidden="true" />
      <div className="glow" aria-hidden="true" />
      <svg viewBox="0 0 400 300" role="img" aria-label="The netwisk whisk, glowing">
        <defs>
          <filter id="nw-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <linearGradient id="nw-grad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#1f9d63" />
            <stop offset="1" stopColor="#b8ffd9" />
          </linearGradient>
        </defs>
        <path d={D} fill="none" stroke="#2fbf7a" strokeWidth={64} strokeLinecap="round" filter="url(#nw-blur)" opacity={0.7} />
        <path className="draw" pathLength={1} d={D} fill="none" stroke="url(#nw-grad)" strokeWidth={56} strokeLinecap="round" />
        <path className="sweep" pathLength={1} d={D} fill="none" stroke="#fff" strokeWidth={40} strokeLinecap="round" filter="url(#nw-blur)" />
        <path className="sweep" pathLength={1} d={D} fill="none" stroke="#eafff3" strokeWidth={18} strokeLinecap="round" opacity={0.9} />
      </svg>
    </div>
  );
}
