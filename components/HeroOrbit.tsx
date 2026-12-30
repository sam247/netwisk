const D = "M70 230C130 110 250 70 340 115";

/**
 * Each company in the group travels its own tilted ellipse around the whisk, in its brand
 * colour, at its own speed. Paths are in the 480×480 orbit box.
 */
const planets = [
  { name: "Disclosurely", url: "https://disclosurely.com", path: "M431.8 154.6A210 78 -24 1 1 48.2 325.4A210 78 -24 1 1 431.8 154.6Z", color: "#4a63d6", size: 12, duration: "19s", delay: "0s" },
  { name: "The Beauty Network", url: "https://thebeautynetworkk.com", path: "M393.7 351.7A190 96 36 1 1 86.3 128.3A190 96 36 1 1 393.7 351.7Z", color: "#d9d2c5", size: 10, duration: "25s", delay: "-8s" },
  { name: "Peony Community", url: "https://peonycommunity.com", path: "M223.3 399.1A160 120 96 1 1 256.7 80.9A160 120 96 1 1 223.3 399.1Z", color: "#c9b27e", size: 11, duration: "15s", delay: "-4s" },
  { name: "HeadLiceChecker", url: "https://headlicechecker.com", path: "M84.1 330.0A180 64 150 1 1 395.9 150.0A180 64 150 1 1 84.1 330.0Z", color: "#5aa3a8", size: 10, duration: "22s", delay: "-12s" },
];

/** The hero whisk at the centre of a slow orbit: the group and its companies. */
export function HeroOrbit() {
  return (
    <div className="hero-art orbit" role="img" aria-label="The netwisk whisk with its companies in orbit">
      <div className="glow" aria-hidden="true" />
      <div className="orbit-box">
        <svg viewBox="0 0 480 480" className="orbit-paths" aria-hidden="true">
          {planets.map((p) => <path key={p.name} d={p.path} />)}
        </svg>
        {planets.map((p) => (
          <a
            key={p.name}
            href={p.url}
            className="planet"
            aria-label={`${p.name}: ${p.url.replace("https://", "")}`}
            style={{ offsetPath: `path("${p.path}")`, animationDuration: p.duration, animationDelay: p.delay }}
          >
            <i style={{ width: p.size, height: p.size, background: p.color, boxShadow: `0 0 10px ${p.color}55` }} />
            <span className="planet-tip" aria-hidden="true">
              <strong>{p.name}</strong>
              <small>{p.url.replace("https://", "")}</small>
            </span>
          </a>
        ))}
      </div>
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
