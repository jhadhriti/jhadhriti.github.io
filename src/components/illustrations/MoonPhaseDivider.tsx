interface MoonPhaseDividerProps {
  className?: string;
}

export function MoonPhaseDivider({ className }: MoonPhaseDividerProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line
        x1="4"
        y1="14"
        x2="236"
        y2="14"
        stroke="var(--border-control)"
        strokeOpacity="0.4"
        strokeWidth="1"
      />

      {/* New / hairline circle */}
      <circle
        cx="32"
        cy="14"
        r="6.5"
        fill="var(--bg)"
        stroke="var(--accent-silver)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Waxing crescent */}
      <circle cx="76" cy="14" r="6.5" fill="var(--bg)" stroke="var(--accent-ivory)" strokeOpacity="0.55" strokeWidth="1.2" />
      <path d="M76 7.5A6.5 6.5 0 0 1 76 20.5A4.2 6.5 0 0 0 76 7.5Z" fill="var(--accent-ivory)" fillOpacity="0.72" />

      {/* Full moon */}
      <circle cx="120" cy="14" r="7" fill="var(--accent-ivory)" fillOpacity="0.85" />
      <circle cx="120" cy="14" r="10.5" stroke="var(--accent-lavender)" strokeOpacity="0.28" strokeWidth="1" />

      {/* Waning crescent */}
      <circle cx="164" cy="14" r="6.5" fill="var(--bg)" stroke="var(--accent-ivory)" strokeOpacity="0.55" strokeWidth="1.2" />
      <path d="M164 7.5A6.5 6.5 0 0 0 164 20.5A4.2 6.5 0 0 1 164 7.5Z" fill="var(--accent-ivory)" fillOpacity="0.72" />

      {/* Hairline end */}
      <circle
        cx="208"
        cy="14"
        r="6.5"
        fill="var(--bg)"
        stroke="var(--accent-silver)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
    </svg>
  );
}

