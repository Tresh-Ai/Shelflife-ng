/* Drawn to match the app TripMap: OpenStreetMap tiles, A pickup,
   B drop-off, H hauler, dotted black line between them. */
export function MapArt() {
  return (
    <svg viewBox="0 0 340 300" className="h-full w-full" role="img"
      aria-label="Trip map from Mile 12 Market to Yaba, hauler on the way">
      <rect width="340" height="300" fill="#f2efe9" />
      <path d="M0 214 C60 200 90 230 150 218 C220 204 260 232 340 210 L340 300 L0 300 Z" fill="#aad3df" />
      <path d="M238 0 L340 0 L340 84 C300 70 268 44 238 0 Z" fill="#c8e6c9" opacity="0.7" />
      <path d="M0 96 C40 84 66 104 96 92 L96 150 C60 162 30 148 0 156 Z" fill="#d9e8c8" opacity="0.8" />
      <g stroke="#ffffff" strokeLinecap="round" fill="none">
        <path d="M-10 70 C80 58 190 84 350 44" strokeWidth="10" />
        <path d="M52 -10 C66 70 44 160 78 250" strokeWidth="8" />
        <path d="M150 -10 C142 80 176 150 158 240" strokeWidth="7" />
        <path d="M248 -10 C236 70 268 140 252 226" strokeWidth="7" />
        <path d="M-10 150 C90 138 220 162 350 128" strokeWidth="9" />
        <path d="M-10 196 C110 182 230 204 350 178" strokeWidth="6" />
        <path d="M104 -10 C112 60 96 130 118 210" strokeWidth="4" />
        <path d="M204 -10 C198 60 220 120 206 200" strokeWidth="4" />
        <path d="M300 -10 C292 60 312 120 300 196" strokeWidth="4" />
        <path d="M-10 112 C100 100 230 122 350 92" strokeWidth="4" />
      </g>
      <path d="M-10 70 C80 58 190 84 350 44" stroke="#f9b29c" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M52 -10 C66 70 44 160 78 250" stroke="#fcd6a4" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M-10 150 C90 138 220 162 350 128" stroke="#fcd6a4" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <g fontFamily="Montserrat, sans-serif" fill="#6b6b66">
        <text x="206" y="34" fontSize="11" fontWeight="600">Ketu</text>
        <text x="18" y="136" fontSize="10">Maryland</text>
        <text x="272" y="112" fontSize="10">Anthony</text>
        <text x="112" y="190" fontSize="11" fontWeight="600">Yaba</text>
        <text x="212" y="264" fontSize="9" fill="#5b8a99">Lagos Lagoon</text>
        <text x="92" y="62" fontSize="8.5" transform="rotate(-4 92 62)">Ikorodu Road</text>
      </g>
      <path d="M84 52 L176 118 L258 176" fill="none" stroke="#111111" strokeWidth="4"
        strokeDasharray="1 8" strokeLinecap="round" />
      <g fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="11" textAnchor="middle">
        <circle cx="84" cy="52" r="14" fill="#111111" stroke="#ffffff" strokeWidth="3" />
        <text x="84" y="56" fill="#ffffff">A</text>
        <circle cx="176" cy="118" r="14" fill="#ea580c" stroke="#ffffff" strokeWidth="3" />
        <text x="176" y="122" fill="#ffffff">H</text>
        <circle cx="258" cy="176" r="14" fill="#15803d" stroke="#ffffff" strokeWidth="3" />
        <text x="258" y="180" fill="#ffffff">B</text>
      </g>
      <text x="330" y="292" textAnchor="end" fontSize="8" fill="#555555" fontFamily="Montserrat, sans-serif">
        © OpenStreetMap contributors
      </text>
    </svg>
  );
}
