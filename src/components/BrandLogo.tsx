interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <div
      role="img"
      aria-label="Rz Live logo"
      data-testid="brand-logo"
      className={`rz-animate-pop-in [animation-delay:80ms] h-24 w-24 shrink-0 overflow-hidden rounded-[28px] shadow-[0_20px_60px_-10px_rgba(255,45,120,0.6)] ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="rz-icon-bg"
            x1="12"
            y1="10"
            x2="108"
            y2="110"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FF1B7B" />
            <stop offset="52%" stopColor="#FF3D5E" />
            <stop offset="100%" stopColor="#FF6B14" />
          </linearGradient>
          <linearGradient
            id="rz-icon-sheen"
            x1="60"
            y1="8"
            x2="60"
            y2="68"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <filter
            id="rz-dot-glow"
            x="64"
            y="18"
            width="36"
            height="36"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer dark plum bezel */}
        <rect width="120" height="120" rx="34" fill="#161026" />

        {/* Vibrant magenta-to-orange inner rounded tile */}
        <rect x="8" y="8" width="104" height="104" rx="26" fill="url(#rz-icon-bg)" />
        <rect
          x="8"
          y="8"
          width="104"
          height="104"
          rx="26"
          fill="url(#rz-icon-sheen)"
        />

        {/* Glowing live ring dot above "z" */}
        <g filter="url(#rz-dot-glow)">
          <circle
            cx="82"
            cy="36"
            r="6.2"
            fill="#FF9F7A"
            fillOpacity="0.35"
            stroke="#FFF4F7"
            strokeWidth="2.4"
          />
        </g>

        {/* Bold italic "Rz" monogram */}
        <g transform="skewX(-11) translate(11, 0)">
          {/* Letter R */}
          <path
            d="M27 87V35H52.5C59.8 35 65.4 36.9 69.2 40.6C73 44.3 74.9 49.4 74.9 55.8C74.9 60.5 73.7 64.5 71.3 67.8C68.9 71 65.5 73.3 61.1 74.6L73.8 87H57.6L46.9 75.7H39.8V87H27ZM39.8 64.8H51.4C54.9 64.8 57.5 64 59.3 62.4C61.1 60.8 62 58.6 62 55.8C62 53 61.1 50.8 59.3 49.3C57.5 47.8 54.9 47 51.4 47H39.8V64.8Z"
            fill="#FFFFFF"
          />
          {/* Letter z */}
          <path
            d="M68.2 87V78.8L86.4 58.5H69.5V48.8H102.8V57L84.6 77.3H103.5V87H68.2Z"
            fill="#FFFFFF"
          />
        </g>
      </svg>
    </div>
  );
}
