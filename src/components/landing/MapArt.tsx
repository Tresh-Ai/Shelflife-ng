const roads = [
  "M-10 70 C80 58 190 84 350 44",
  "M52 -10 C66 70 44 160 78 250",
  "M150 -10 C142 80 176 150 158 240",
  "M248 -10 C236 70 268 140 252 226",
  "M-10 150 C90 138 220 162 350 128",
  "M-10 196 C110 182 230 204 350 178",
  "M104 -10 C112 60 96 130 118 210",
  "M204 -10 C198 60 220 120 206 200",
  "M300 -10 C292 60 312 120 300 196",
  "M-10 112 C100 100 230 122 350 92",
];

const pins = [
  { letter: "A", x: 84, y: 52, fill: "#141517" },
  { letter: "H", x: 176, y: 118, fill: "#ca6b3c" },
  { letter: "B", x: 258, y: 176, fill: "#566b30" },
];

export function MapArt() {
  return (
    <svg
      viewBox="0 0 340 300"
      className="h-full w-full"
      role="img"
      aria-label="Trip map from Mile 12 Market to Yaba, hauler on the way"
    >
      <rect width="340" height="300" fill="#f4f4f2" />
      <path
        d="M0 214 C60 200 90 230 150 218 C220 204 260 232 340 210 L340 300 L0 300 Z"
        fill="#d9e7e9"
      />
      <path d="M238 0 L340 0 L340 84 C300 70 268 44 238 0 Z" fill="#e6eadd" opacity="0.6" />
      <path
        d="M0 96 C40 84 66 104 96 92 L96 150 C60 162 30 148 0 156 Z"
        fill="#e8ebe0"
        opacity="0.8"
      />
      <g fill="none" strokeLinecap="round">
        {roads.map((d) => (
          <path key={d} d={d} stroke="#e1e1dc" strokeWidth="9" />
        ))}
        {roads.map((d) => (
          <path key={d} d={d} stroke="#ffffff" strokeWidth="6.5" />
        ))}
      </g>
      <g fontFamily="'Inter Tight', system-ui, sans-serif" fill="#8a8a84">
        <text x="206" y="34" fontSize="11" fontWeight="500">Ketu</text>
        <text x="18" y="136" fontSize="10">Maryland</text>
        <text x="272" y="112" fontSize="10">Anthony</text>
        <text x="112" y="190" fontSize="11" fontWeight="500">Yaba</text>
        <text x="212" y="264" fontSize="9" fill="#7d9aa0">Lagos Lagoon</text>
        <text x="92" y="62" fontSize="8.5" transform="rotate(-4 92 62)">
          Ikorodu Road
        </text>
      </g>
      <path
        d="M84 52 L176 118 L258 176"
        fill="none"
        stroke="#566b30"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g
        fontFamily="'Inter Tight', system-ui, sans-serif"
        fontWeight="500"
        fontSize="11"
        textAnchor="middle"
      >
        {pins.map((pin) => (
          <g key={pin.letter}>
            <circle
              cx={pin.x}
              cy={pin.y}
              r="13"
              fill={pin.fill}
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <text x={pin.x} y={pin.y + 4} fill="#ffffff">
              {pin.letter}
            </text>
          </g>
        ))}
      </g>
      <text
        x="330"
        y="292"
        textAnchor="end"
        fontSize="8"
        fill="#9a9a94"
        fontFamily="'Inter Tight', system-ui, sans-serif"
      >
        © OpenStreetMap contributors
      </text>
    </svg>
  );
}
