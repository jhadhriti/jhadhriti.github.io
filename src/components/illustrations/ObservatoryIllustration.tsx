interface ObservatoryIllustrationProps {
  className?: string;
}

export function ObservatoryIllustration({ className }: ObservatoryIllustrationProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 560 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="obs-sky-grad" x1="280" y1="0" x2="280" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--bg-2)" />
          <stop offset="0.78" stopColor="var(--bg)" />
          <stop offset="1" stopColor="var(--bg)" />
        </linearGradient>

        <radialGradient
          id="obs-moon-halo"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(402 118) rotate(90) scale(138)"
        >
          <stop offset="0" stopColor="var(--accent-ivory)" stopOpacity="0.15" />
          <stop offset="0.55" stopColor="var(--accent-lavender)" stopOpacity="0.05" />
          <stop offset="1" stopColor="var(--bg)" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="obs-moon-fill" x1="356" y1="68" x2="448" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--accent-ivory)" stopOpacity="0.96" />
          <stop offset="0.62" stopColor="var(--accent-ivory)" stopOpacity="0.78" />
          <stop offset="1" stopColor="var(--accent-silver)" stopOpacity="0.48" />
        </linearGradient>

        <linearGradient id="obs-ridge-distant-fill" x1="280" y1="224" x2="280" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--surface)" stopOpacity="0.62" />
          <stop offset="1" stopColor="var(--bg-2)" />
        </linearGradient>

        <linearGradient id="obs-ridge-far-fill" x1="280" y1="274" x2="280" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--surface)" />
          <stop offset="1" stopColor="var(--bg-2)" />
        </linearGradient>

        <linearGradient id="obs-ridge-near-fill" x1="280" y1="348" x2="280" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--bg-2)" />
          <stop offset="1" stopColor="var(--bg)" />
        </linearGradient>

        <linearGradient id="obs-dome-fill" x1="126" y1="238" x2="220" y2="328" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--surface)" />
          <stop offset="1" stopColor="var(--bg-2)" />
        </linearGradient>
      </defs>

      <g id="sky">
        <rect width="560" height="440" fill="url(#obs-sky-grad)" />
        <circle cx="402" cy="118" r="138" fill="url(#obs-moon-halo)" />
      </g>

      <g id="stars">
        {/* Core stars in 3 sizes (always visible) */}
        <circle
          className="observatory-svg__star--twinkle-a"
          cx="82"
          cy="72"
          r="2.2"
          fill="var(--accent-ivory)"
          fillOpacity="0.88"
        />
        <circle
          className="observatory-svg__star--twinkle-b"
          cx="212"
          cy="58"
          r="1.5"
          fill="var(--accent-blue)"
          fillOpacity="0.8"
        />
        <circle cx="294" cy="128" r="1" fill="var(--accent-silver)" fillOpacity="0.65" />
        <circle
          className="observatory-svg__star--twinkle-a"
          cx="136"
          cy="150"
          r="1.5"
          fill="var(--accent-lavender)"
          fillOpacity="0.72"
        />
        <circle
          className="observatory-svg__star--twinkle-b"
          cx="498"
          cy="184"
          r="2.1"
          fill="var(--accent-blue)"
          fillOpacity="0.78"
        />
        <circle cx="64" cy="198" r="1" fill="var(--accent-silver)" fillOpacity="0.6" />
        <circle
          className="observatory-svg__star--twinkle-a"
          cx="476"
          cy="56"
          r="1.5"
          fill="var(--accent-ivory)"
          fillOpacity="0.75"
        />

        {/* Secondary stars hidden on mobile */}
        <g className="observatory-svg__star--extra">
          <circle cx="122" cy="42" r="1" fill="var(--accent-silver)" fillOpacity="0.55" />
          <circle
            className="observatory-svg__star--twinkle-b"
            cx="174"
            cy="102"
            r="1"
            fill="var(--accent-silver)"
            fillOpacity="0.5"
          />
          <circle
            className="observatory-svg__star--twinkle-a"
            cx="256"
            cy="90"
            r="2"
            fill="var(--accent-ivory)"
            fillOpacity="0.72"
          />
          <circle cx="318" cy="48" r="1.5" fill="var(--accent-silver)" fillOpacity="0.6" />
          <circle
            className="observatory-svg__star--twinkle-b"
            cx="348"
            cy="202"
            r="1"
            fill="var(--accent-blue)"
            fillOpacity="0.58"
          />
          <circle cx="444" cy="222" r="1.5" fill="var(--accent-lavender)" fillOpacity="0.62" />
          <circle cx="520" cy="106" r="1" fill="var(--accent-silver)" fillOpacity="0.55" />
          <circle
            className="observatory-svg__star--twinkle-a"
            cx="48"
            cy="130"
            r="1.5"
            fill="var(--accent-blue)"
            fillOpacity="0.55"
          />
        </g>
      </g>

      <g id="orbit" className="observatory-svg__orbit">
        <path
          d="M36 226C144 134 328 110 528 164"
          stroke="var(--accent-blue)"
          strokeOpacity="0.26"
          strokeWidth="1.5"
          strokeDasharray="4 7"
        />
      </g>

      <g id="moon">
        <circle
          cx="402"
          cy="118"
          r="56"
          fill="url(#obs-moon-fill)"
          stroke="var(--accent-ivory)"
          strokeWidth="1.75"
        />
        {/* Subtle elliptical lunar basins & shaded crater depressions */}
        <ellipse
          cx="382"
          cy="94"
          rx="14"
          ry="9"
          transform="rotate(-18 382 94)"
          fill="var(--bg-2)"
          fillOpacity="0.14"
        />
        <ellipse
          cx="422"
          cy="138"
          rx="16"
          ry="11"
          transform="rotate(15 422 138)"
          fill="var(--bg-2)"
          fillOpacity="0.13"
        />
        <ellipse
          cx="374"
          cy="132"
          rx="6"
          ry="4.5"
          transform="rotate(24 374 132)"
          fill="var(--bg-2)"
          fillOpacity="0.16"
        />
        <circle cx="424" cy="98" r="4.5" fill="var(--bg-2)" fillOpacity="0.15" />
        <circle cx="396" cy="148" r="3" fill="var(--bg-2)" fillOpacity="0.14" />
      </g>

      <g id="ridge-far">
        {/* Distant atmospheric ridge */}
        <path
          d="M0 286L84 250L164 272L254 230L346 264L436 232L560 262V440H0V286Z"
          fill="url(#obs-ridge-distant-fill)"
        />
        <path
          d="M0 286L84 250L164 272L254 230L346 264L436 232L560 262"
          stroke="var(--accent-silver)"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />

        {/* Mid mountain crest with summit plateau at y=336 directly supporting the observatory */}
        <path
          d="M0 344L72 320L110 336H242L308 294L398 318L486 280L560 304V440H0V344Z"
          fill="url(#obs-ridge-far-fill)"
        />
        <path
          d="M0 344L72 320L110 336H242L308 294L398 318L486 280L560 304"
          stroke="var(--accent-silver)"
          strokeOpacity="0.34"
          strokeWidth="1.5"
        />
      </g>

      <g id="telescope">
        {/* Optical tube emerging from inside the dome slit toward upper-right */}
        <path
          d="M174 260L234 204L244 214L184 270Z"
          fill="var(--surface)"
          stroke="var(--accent-silver)"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        {/* Dew shield collar */}
        <path
          d="M224 213L240 198L250 208L234 223Z"
          fill="var(--bg-2)"
          stroke="var(--accent-blue)"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        {/* Objective lens rim */}
        <line
          x1="241"
          y1="198"
          x2="251"
          y2="208"
          stroke="var(--accent-ivory)"
          strokeWidth="1.85"
          strokeLinecap="round"
        />
      </g>

      <g id="observatory">
        {/* Dome silhouette */}
        <path
          d="M126 296C126 263 148 240 176 240C204 240 226 263 226 296Z"
          fill="url(#obs-dome-fill)"
          stroke="var(--accent-silver)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {/* Meridian slit opening extending cleanly to dome base */}
        <path
          d="M174 240C191 242 206 255 214 273L196 296H168L174 240Z"
          fill="var(--bg)"
          stroke="var(--accent-lavender)"
          strokeOpacity="0.6"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Cylindrical observatory drum */}
        <rect
          x="120"
          y="296"
          width="112"
          height="28"
          rx="2"
          fill="var(--bg-2)"
          stroke="var(--accent-silver)"
          strokeWidth="1.75"
        />
        <line
          x1="120"
          y1="306"
          x2="232"
          y2="306"
          stroke="var(--accent-blue)"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        {/* Base plinth seated directly on ridge plateau at y=336 */}
        <rect
          x="114"
          y="324"
          width="124"
          height="12"
          rx="2"
          fill="var(--surface)"
          stroke="var(--accent-silver)"
          strokeOpacity="0.72"
          strokeWidth="1.5"
        />
      </g>

      <g id="ridge-near">
        <path
          d="M0 384L94 358L182 376L284 350L386 374L480 348L560 366V440H0V384Z"
          fill="url(#obs-ridge-near-fill)"
        />
        <path
          d="M0 384L94 358L182 376L284 350L386 374L480 348L560 366"
          stroke="var(--accent-silver)"
          strokeOpacity="0.45"
          strokeWidth="1.75"
        />
      </g>
    </svg>
  );
}
