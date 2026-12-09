interface OrbitalDiagramProps {
  className?: string;
}

export function OrbitalDiagram({ className }: OrbitalDiagramProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Coordinate axes */}
      <line
        x1="16"
        y1="56"
        x2="164"
        y2="56"
        stroke="var(--accent-silver)"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <line
        x1="90"
        y1="10"
        x2="90"
        y2="102"
        stroke="var(--accent-silver)"
        strokeOpacity="0.18"
        strokeWidth="1"
      />

      {/* Coordinate ticks along axes */}
      <line x1="34" y1="53" x2="34" y2="59" stroke="var(--accent-silver)" strokeOpacity="0.34" strokeWidth="1" />
      <line x1="62" y1="53" x2="62" y2="59" stroke="var(--accent-silver)" strokeOpacity="0.34" strokeWidth="1" />
      <line x1="118" y1="53" x2="118" y2="59" stroke="var(--accent-silver)" strokeOpacity="0.34" strokeWidth="1" />
      <line x1="146" y1="53" x2="146" y2="59" stroke="var(--accent-silver)" strokeOpacity="0.34" strokeWidth="1" />

      <line x1="87" y1="24" x2="93" y2="24" stroke="var(--accent-silver)" strokeOpacity="0.34" strokeWidth="1" />
      <line x1="87" y1="88" x2="93" y2="88" stroke="var(--accent-silver)" strokeOpacity="0.34" strokeWidth="1" />

      {/* Outer reference circle with cardinal ticks */}
      <circle
        cx="90"
        cy="56"
        r="40"
        stroke="var(--accent-blue)"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="2 4"
      />

      {/* Tilted elliptical orbit */}
      <ellipse
        cx="90"
        cy="56"
        rx="58"
        ry="24"
        transform="rotate(-16 90 56)"
        stroke="var(--accent-lavender)"
        strokeOpacity="0.58"
        strokeWidth="1.35"
      />

      {/* Primary body and orbital node */}
      <circle cx="76" cy="60" r="5" fill="var(--accent-ivory)" fillOpacity="0.88" />
      <circle cx="139" cy="42" r="3" fill="var(--accent-blue)" />
      <circle cx="42" cy="70" r="2.25" stroke="var(--accent-silver)" strokeOpacity="0.6" strokeWidth="1.2" />
    </svg>
  );
}

