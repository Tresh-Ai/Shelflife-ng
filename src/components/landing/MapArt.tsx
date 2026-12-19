export function MapArt() {
  return (
    <svg
      viewBox="0 0 340 380"
      className="h-full w-full"
      role="img"
      aria-label="Illustrated map showing nearest stock, a rider route and the buyer"
    >
      <rect width="340" height="380" fill="#f4f4f2" />
      <path d="M-20 300 C70 260 120 330 210 300 C280 276 320 310 370 290 L370 400 L-20 400 Z" fill="#e7e7e1" />
      <path d="M-20 90 C80 60 150 120 240 84 C300 60 340 80 370 66 L370 -20 L-20 -20 Z" fill="#ecece7" />
      <path d="M250 -20 C240 80 300 140 286 230 C276 300 320 350 340 400 L370 400 L370 -20 Z" fill="#e2e6e7" opacity="0.75" />
      <g stroke="#ffffff" strokeLinecap="round" fill="none">
        <path d="M-10 150 C90 140 180 170 350 120" strokeWidth="17" />
        <path d="M60 -10 C80 90 50 220 90 390" strokeWidth="13" />
        <path d="M170 -10 C160 110 210 240 180 390" strokeWidth="11" />
        <path d="M-10 250 C110 230 230 270 350 230" strokeWidth="12" />
        <path d="M-10 60 C120 84 240 40 350 70" strokeWidth="9" />
        <path d="M270 -10 C250 120 300 260 270 390" strokeWidth="8" />
      </g>
      <g stroke="#f3d98b" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M-10 150 C90 140 180 170 350 120" strokeWidth="2.5" strokeDasharray="10 9" />
        <path d="M60 -10 C80 90 50 220 90 390" strokeWidth="2" strokeDasharray="9 9" />
      </g>
      <g fill="#dbdbd4">
        <rect x="96" y="96" width="52" height="34" rx="6" transform="rotate(-6 122 113)" />
        <rect x="196" y="186" width="58" height="38" rx="6" transform="rotate(4 225 205)" />
        <rect x="22" y="286" width="56" height="36" rx="6" transform="rotate(-4 50 304)" />
        <rect x="104" y="300" width="44" height="30" rx="6" transform="rotate(7 126 315)" />
      </g>
      <path
        d="M84 118 C130 150 132 196 176 216 C214 234 226 262 262 282"
        fill="none"
        stroke="#566b30"
        strokeWidth="5"
        strokeLinecap="round"
        className="landing-route-line"
      />
      <circle cx="84" cy="118" r="17" fill="#141517" />
      <path d="M76 118 h16 M80 110 v16 M88 110 v16" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <text x="84" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#141517">Storage</text>
      <circle cx="262" cy="282" r="16" fill="#566b30" stroke="#fff" strokeWidth="3.5" />
      <path d="M255 282 l5 5 l9 -10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <text x="262" y="312" textAnchor="middle" fontSize="11" fontWeight="700" fill="#141517">You</text>
      <circle cx="176" cy="216" r="21" fill="#566b30" opacity="0.22" className="landing-rider-pulse" />
      <circle cx="176" cy="216" r="13" fill="#141517" stroke="#fff" strokeWidth="3" />
      <circle cx="170" cy="221" r="3.4" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="184" cy="221" r="3.4" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M170 221 l5 -8 h6 M175 213 l4 8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <g>
        <circle cx="118" cy="262" r="6" fill="#fff" stroke="#566b30" strokeWidth="3" />
        <circle cx="226" cy="128" r="6" fill="#fff" stroke="#566b30" strokeWidth="3" />
        <circle cx="292" cy="196" r="6" fill="#fff" stroke="#566b30" strokeWidth="3" />
      </g>
    </svg>
  );
}
