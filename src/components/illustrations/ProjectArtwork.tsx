export type ProjectArtworkVariant = 'grid' | 'crosshair' | 'orbit';

interface ProjectArtworkProps {
  variant: ProjectArtworkVariant;
  className?: string;
}

export function ProjectArtwork({ variant, className }: ProjectArtworkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 480 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="480" height="300" fill="var(--bg-2)" />

      {variant === 'grid' ? (
        <g>
          {/* Perspective / telemetry grid lines */}
          <line x1="60" y1="60" x2="420" y2="60" stroke="var(--accent-silver)" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="60" y1="105" x2="420" y2="105" stroke="var(--accent-silver)" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="60" y1="150" x2="420" y2="150" stroke="var(--accent-silver)" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="60" y1="195" x2="420" y2="195" stroke="var(--accent-silver)" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="60" y1="240" x2="420" y2="240" stroke="var(--accent-silver)" strokeOpacity="0.14" strokeWidth="1" />

          <line x1="96" y1="44" x2="96" y2="256" stroke="var(--accent-silver)" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="168" y1="44" x2="168" y2="256" stroke="var(--accent-silver)" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="240" y1="44" x2="240" y2="256" stroke="var(--accent-silver)" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="312" y1="44" x2="312" y2="256" stroke="var(--accent-silver)" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="384" y1="44" x2="384" y2="256" stroke="var(--accent-silver)" strokeOpacity="0.14" strokeWidth="1" />

          {/* Highlighted cells & trajectory trace */}
          <rect
            x="168"
            y="105"
            width="72"
            height="45"
            fill="var(--surface)"
            stroke="var(--accent-blue)"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <rect
            x="240"
            y="150"
            width="72"
            height="45"
            stroke="var(--accent-lavender)"
            strokeOpacity="0.5"
            strokeDasharray="4 4"
            strokeWidth="1.25"
          />
          <path
            d="M96 212L168 150L240 128L312 150L384 90"
            stroke="var(--accent-ivory)"
            strokeOpacity="0.78"
            strokeWidth="1.6"
          />
          <circle cx="168" cy="150" r="3.5" fill="var(--accent-blue)" />
          <circle cx="240" cy="128" r="4" fill="var(--accent-ivory)" />
          <circle cx="384" cy="90" r="3.5" fill="var(--accent-lavender)" />
        </g>
      ) : null}

      {variant === 'crosshair' ? (
        <g>
          {/* Instrument reticle & range rings */}
          <line x1="56" y1="150" x2="424" y2="150" stroke="var(--accent-silver)" strokeOpacity="0.18" strokeWidth="1" />
          <line x1="240" y1="36" x2="240" y2="264" stroke="var(--accent-silver)" strokeOpacity="0.18" strokeWidth="1" />

          <circle cx="240" cy="150" r="96" stroke="var(--accent-silver)" strokeOpacity="0.22" strokeWidth="1.2" />
          <circle
            cx="240"
            cy="150"
            r="64"
            stroke="var(--accent-blue)"
            strokeOpacity="0.45"
            strokeDasharray="6 5"
            strokeWidth="1.35"
          />
          <circle cx="240" cy="150" r="28" stroke="var(--accent-ivory)" strokeOpacity="0.75" strokeWidth="1.6" />
          <circle cx="240" cy="150" r="4" fill="var(--accent-ivory)" />

          {/* Corner calibration brackets */}
          <path d="M126 76H144M126 76V94" stroke="var(--accent-lavender)" strokeOpacity="0.65" strokeWidth="1.5" />
          <path d="M354 76H336M354 76V94" stroke="var(--accent-lavender)" strokeOpacity="0.65" strokeWidth="1.5" />
          <path d="M126 224H144M126 224V206" stroke="var(--accent-lavender)" strokeOpacity="0.65" strokeWidth="1.5" />
          <path d="M354 224H336M354 224V206" stroke="var(--accent-lavender)" strokeOpacity="0.65" strokeWidth="1.5" />

          {/* Secondary detection circles */}
          <circle cx="178" cy="112" r="12" stroke="var(--accent-blue)" strokeOpacity="0.5" strokeWidth="1.3" />
          <circle cx="306" cy="186" r="18" stroke="var(--accent-silver)" strokeOpacity="0.35" strokeWidth="1.3" />
        </g>
      ) : null}

      {variant === 'orbit' ? (
        <g>
          {/* Concentric orbital shells & inclination plane */}
          <circle cx="240" cy="150" r="102" stroke="var(--accent-silver)" strokeOpacity="0.14" strokeWidth="1" />
          <ellipse
            cx="240"
            cy="150"
            rx="154"
            ry="62"
            transform="rotate(-14 240 150)"
            stroke="var(--accent-lavender)"
            strokeOpacity="0.52"
            strokeWidth="1.5"
          />
          <ellipse
            cx="240"
            cy="150"
            rx="112"
            ry="44"
            transform="rotate(20 240 150)"
            stroke="var(--accent-blue)"
            strokeOpacity="0.42"
            strokeDasharray="5 5"
            strokeWidth="1.3"
          />
          <circle cx="240" cy="150" r="18" fill="var(--surface)" stroke="var(--accent-ivory)" strokeOpacity="0.82" strokeWidth="1.6" />
          <circle cx="240" cy="150" r="6" fill="var(--accent-ivory)" fillOpacity="0.9" />
          <circle cx="380" cy="116" r="4.5" fill="var(--accent-blue)" />
          <circle cx="136" cy="182" r="4" fill="var(--accent-lavender)" />
        </g>
      ) : null}
    </svg>
  );
}

