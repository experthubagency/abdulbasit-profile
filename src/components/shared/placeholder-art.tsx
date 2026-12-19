interface PlaceholderArtProps {
  seed: number;
  label: string;
  className?: string;
}

function initials(label: string): string {
  const words = label.split(/\s+/).filter(Boolean);
  const first = words[0]?.charAt(0) ?? "";
  const second = words[1]?.charAt(0) ?? words[0]?.charAt(1) ?? "";
  return (first + second).toUpperCase();
}

export function PlaceholderArt({ seed, label, className }: PlaceholderArtProps) {
  const variant = ((seed % 4) + 4) % 4;
  const mark = initials(label);

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={`${label} preview placeholder`}
    >
      {variant === 0 && (
        <g>
          <rect width="400" height="300" fill="#14213D" />
          <circle cx="290" cy="110" r="84" fill="#B08D57" />
          <rect x="40" y="190" width="150" height="70" fill="#F6F4EF" />
          <rect x="40" y="40" width="70" height="1.5" fill="#F6F4EF" opacity="0.6" />
          <text x="62" y="248" style={{ fontFamily: "var(--font-display), Georgia, serif" }} fontSize="44" fill="#14213D">
            {mark}
          </text>
        </g>
      )}
      {variant === 1 && (
        <g>
          <rect width="400" height="300" fill="#EDE9DF" />
          <g stroke="#DDD8CE" strokeWidth="1">
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
            <line x1="0" y1="100" x2="400" y2="100" />
            <line x1="0" y1="200" x2="400" y2="200" />
          </g>
          <rect x="100" y="100" width="100" height="100" fill="#14213D" />
          <rect x="200" y="200" width="100" height="100" fill="#B08D57" />
          <text x="116" y="168" style={{ fontFamily: "var(--font-display), Georgia, serif" }} fontSize="44" fill="#F6F4EF">
            {mark}
          </text>
        </g>
      )}
      {variant === 2 && (
        <g>
          <rect width="400" height="300" fill="#111111" />
          <path d="M0 300 A200 200 0 0 1 400 300" fill="none" stroke="#B08D57" strokeWidth="2" />
          <path d="M60 300 A140 140 0 0 1 340 300" fill="none" stroke="#B08D57" strokeWidth="2" opacity="0.7" />
          <path d="M120 300 A80 80 0 0 1 280 300" fill="none" stroke="#B08D57" strokeWidth="2" opacity="0.45" />
          <text x="200" y="130" textAnchor="middle" style={{ fontFamily: "var(--font-display), Georgia, serif" }} fontSize="64" fill="#F6F4EF">
            {mark}
          </text>
        </g>
      )}
      {variant === 3 && (
        <g>
          <rect width="400" height="300" fill="#B08D57" />
          <rect x="0" y="0" width="170" height="300" fill="#F6F4EF" />
          <rect x="170" y="60" width="170" height="180" fill="#14213D" />
          <circle cx="85" cy="100" r="34" fill="#B08D57" />
          <text x="196" y="170" style={{ fontFamily: "var(--font-display), Georgia, serif" }} fontSize="52" fill="#F6F4EF">
            {mark}
          </text>
        </g>
      )}
    </svg>
  );
}
