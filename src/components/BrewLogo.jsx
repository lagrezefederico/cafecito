export default function BrewLogo({ size = 44, ink = 'var(--ink)', accent = 'var(--accent)', paper = '#F8F2E6' }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} xmlns="http://www.w3.org/2000/svg" aria-label="Brew">
      <defs>
        <path id="brew-arc-top" d="M 16 60 A 44 44 0 0 1 104 60" fill="none" />
        <path id="brew-arc-bot" d="M 18 60 A 42 42 0 0 0 102 60" fill="none" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke={ink} strokeWidth="2" />
      <circle cx="60" cy="60" r="50" fill={paper} stroke={ink} strokeWidth="1" />
      <g stroke={ink} strokeWidth="1.4" strokeLinecap="round">
        <line x1="60" y1="8"   x2="60" y2="13"  />
        <line x1="60" y1="107" x2="60" y2="112" />
        <line x1="8"  y1="60"  x2="13" y2="60"  />
        <line x1="107" y1="60" x2="112" y2="60" />
        <line x1="22" y1="22"  x2="26" y2="26"  />
        <line x1="94" y1="94"  x2="98" y2="98"  />
        <line x1="94" y1="22"  x2="98" y2="26"  />
        <line x1="22" y1="94"  x2="26" y2="98"  />
      </g>
      <text fontFamily="DM Mono, monospace" fontSize="9.5" fontWeight="600" letterSpacing="2.4" fill={ink}>
        <textPath href="#brew-arc-top" startOffset="50%" textAnchor="middle">BREW · COFFEE CO.</textPath>
      </text>
      <text fontFamily="DM Mono, monospace" fontSize="7.5" letterSpacing="2.2" fill={ink}>
        <textPath href="#brew-arc-bot" startOffset="50%" textAnchor="middle">EST · BUENOS AIRES · MMXXVI</textPath>
      </text>
      <g transform="translate(60 64)">
        <path d="M -10 -22 q 3 -5 0 -10 q -3 -5 0 -10" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 0 -22 q 3 -5 0 -10 q -3 -5 0 -10"   fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 10 -22 q 3 -5 0 -10 q -3 -5 0 -10"  fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M -16 -16 h 28 a 4 4 0 0 1 4 4 v 4 a 12 14 0 0 1 -12 14 h -12 a 12 14 0 0 1 -12 -14 v -4 a 4 4 0 0 1 4 -4 z"
          fill={accent} stroke={ink} strokeWidth="1.8" strokeLinejoin="round"
        />
        <path d="M 16 -10 a 6 6 0 0 1 0 12" fill="none" stroke={ink} strokeWidth="1.8" />
        <ellipse cx="-2" cy="10" rx="22" ry="3.6" fill={ink} />
        <path d="M -10 -10 q 6 -4 12 0 q 5 3 10 -1" fill="none" stroke={paper} strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <text x="60" y="105" fontFamily="DM Mono, monospace" fontSize="6.5" fill={ink} textAnchor="middle" letterSpacing="1.2">№ 01</text>
    </svg>
  )
}
