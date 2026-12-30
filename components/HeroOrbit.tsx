const D = "M70 230C130 110 250 70 340 115";

/** Each company in the group, as a muted dot on the outer ring, in its own brand colour. */
const planets = [
  { angle: -90, color: "#4a63d6", size: 12 }, // Disclosurely
  { angle: 30, color: "#d9d2c5", size: 10 }, // The Beauty Network
  { angle: 150, color: "#c9b27e", size: 11 }, // Peony Community
];

/** The hero whisk at the centre of a slow orbit: the group and its companies. */
export function HeroOrbit() {
  return (
    <div className="hero-art orbit" role="img" aria-label="The netwisk whisk with its companies in orbit">
      <div className="glow" aria-hidden="true" />
      <div className="ring ring-outer" aria-hidden="true" />
      <div className="ring ring-inner" aria-hidden="true" />
      <div className="orbit-inner" aria-hidden="true"><i /><i /></div>
      <svg viewBox="0 0 400 300" aria-hidden="true">
        <defs>
          <filter id="nw-blur" filterUnits="userSpaceOnUse" x="-100" y="-100" width="600" height="500">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <linearGradient id="nw-grad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#1f9d63" />
            <stop offset="1" stopColor="#b8ffd9" />
          </linearGradient>
        </defs>
        <path d={D} fill="none" stroke="#2fbf7a" strokeWidth={64} strokeLinecap="round" filter="url(#nw-blur)" opacity={0.7} />
        <path className="draw" pathLength={1} d={D} fill="none" stroke="url(#nw-grad)" strokeWidth={56} strokeLinecap="round" />
      </svg>
      <div className="orbit-outer" aria-hidden="true">
        {planets.map((p) => (
          <span key={p.angle} style={{ transform: `rotate(${p.angle}deg) translateX(var(--r))` }}>
            <i style={{ width: p.size, height: p.size, background: p.color, boxShadow: `0 0 10px ${p.color}55` }} />
          </span>
        ))}
      </div>
    </div>
  );
}

/** A smaller, still whisk in a dashed ring, for the closing call to action. */
export function MiniWhisk() {
  return (
    <div className="mini-whisk" aria-hidden="true">
      <div className="ring" />
      <svg viewBox="0 0 400 300">
        <defs>
          <filter id="nw-blur-cta" filterUnits="userSpaceOnUse" x="-100" y="-100" width="600" height="500">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <linearGradient id="nw-grad-cta" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#1f9d63" />
            <stop offset="1" stopColor="#b8ffd9" />
          </linearGradient>
        </defs>
        <path d={D} fill="none" stroke="#2fbf7a" strokeWidth={64} strokeLinecap="round" filter="url(#nw-blur-cta)" opacity={0.7} />
        <path d={D} fill="none" stroke="url(#nw-grad-cta)" strokeWidth={56} strokeLinecap="round" />
      </svg>
    </div>
  );
}
