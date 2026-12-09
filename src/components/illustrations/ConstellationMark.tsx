interface ConstellationMarkProps {
  className?: string;
}

export function ConstellationMark({ className }: ConstellationMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 144 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 48L46 32L76 44L104 20L128 28"
        stroke="var(--accent-silver)"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      <path
        d="M46 32L58 14L104 20"
        stroke="var(--accent-lavender)"
        strokeOpacity="0.24"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <circle cx="16" cy="48" r="2" fill="var(--accent-silver)" fillOpacity="0.7" />
      <circle cx="46" cy="32" r="2.75" fill="var(--accent-ivory)" fillOpacity="0.9" />
      <circle cx="58" cy="14" r="1.75" fill="var(--accent-blue)" fillOpacity="0.75" />
      <circle cx="76" cy="44" r="2" fill="var(--accent-silver)" fillOpacity="0.65" />
      <circle cx="104" cy="20" r="3" fill="var(--accent-lavender)" fillOpacity="0.85" />
      <circle cx="104" cy="20" r="6.5" stroke="var(--accent-lavender)" strokeOpacity="0.28" strokeWidth="1" />
      <circle cx="128" cy="28" r="1.75" fill="var(--accent-ivory)" fillOpacity="0.7" />
    </svg>
  );
}

