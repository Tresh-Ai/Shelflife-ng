const stages = [
  { name: "Request", line: "Say what you need and where it is going. Build a basket from live stock, or request a hauler. Address or pin, not just a market.", state: "Basket sent" },
  { name: "Match", line: "Nearest stock first, so produce travels the shortest sensible route and older stock moves before it spoils.", state: "Stock found nearby" },
  { name: "Dispatch", line: "A rider near the job accepts it. Pickup and drop-off are agreed before anyone moves.", state: "Rider on the way" },
  { name: "Track", line: "Follow the trip live and call each other on it. Every handoff is recorded, pickup to door.", state: "Delivered, recorded" },
];

function RouteArt() {
  return (
    <svg viewBox="0 0 1200 300" className="hidden h-auto w-full sm:block" aria-hidden="true">
      <defs>
        <pattern id="how-grid" width="72" height="72" patternUnits="userSpaceOnUse">
          <path d="M72 0H0v72" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1200" height="300" fill="url(#how-grid)" />
      <path d="M70 235 C 300 235, 330 80, 520 88 S 820 230, 1130 70" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
      <path d="M70 235 C 300 235, 330 80, 520 88 S 820 230, 1130 70" fill="none" stroke="#d98a5f" strokeWidth="3" strokeDasharray="10 12" strokeLinecap="round" />
      {[
        [70, 235],
        [430, 104],
        [760, 180],
        [1130, 70],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="26" fill="rgba(255,255,255,0.10)" />
          <circle cx={x} cy={y} r="11" fill={i === 2 ? "#ca6b3c" : "#e9e4d8"} stroke="#2e3a1a" strokeWidth="4" />
        </g>
      ))}
    </svg>
  );
}

export function HowItMoves() {
  return (
    <section id="how" className="scroll-mt-10 bg-[#2e3a1a] py-20 text-white sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#d98a5f]">How it moves</p>
        <h2 className="mt-4 max-w-3xl text-[42px] font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-[72px]">
          One trip, watched from request to door.
        </h2>

        <div className="mt-14 border border-white/15 bg-[#35431f] sm:mt-20">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-5 py-4 sm:px-8">
            <p className="text-[15px] font-bold">Tomatoes, storage centre to buyer</p>
            <p className="flex items-center gap-2 text-[13px] font-bold text-[#cdd8b4]">
              <span className="h-2 w-2 rounded-full bg-[#a8bf7a]" aria-hidden="true" />
              Live trip
            </p>
          </div>
          <RouteArt />
          <ol className="relative grid sm:grid-cols-4">
            <span className="absolute bottom-0 left-[27px] top-0 w-px bg-white/15 sm:hidden" aria-hidden="true" />
            {stages.map((stage, i) => (
              <li key={stage.name} className="relative border-t border-white/15 py-7 pl-16 pr-5 sm:border-l sm:border-t-0 sm:px-7 sm:py-8 sm:first:border-l-0">
                <span className={`absolute left-5 top-8 h-4 w-4 rounded-full border-4 border-[#35431f] sm:hidden ${i === 2 ? "bg-[#ca6b3c]" : "bg-[#e9e4d8]"}`} aria-hidden="true" />
                <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#a8bf7a]">{stage.state}</p>
                <h3 className="mt-2 text-[26px] font-extrabold tracking-tight">{stage.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#d8dec8]">{stage.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
