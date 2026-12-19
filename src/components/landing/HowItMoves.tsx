const steps = [
  { name: "Request", title: "Say what you need and where it is going.", line: "Build a basket from live stock, or request a hauler. Type an address or drop a pin, not just a market." },
  { name: "Match", title: "Nearest stock first.", line: "ShelfLife matches your request to stock near you, so produce travels the shortest sensible route and older stock moves first." },
  { name: "Dispatch", title: "A rider takes the job.", line: "Riders see jobs near them and accept. Pickup and drop-off are agreed before anyone moves." },
  { name: "Track", title: "Follow it, and call if you need to.", line: "Track the trip live. Buyer, seller and rider can call each other on the trip, and every handoff is recorded." },
];

export function HowItMoves() {
  return (
    <section id="how" className="mx-auto w-full max-w-6xl scroll-mt-10 px-5 py-20 sm:px-8 sm:py-28">
      <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#a84f28]">How it moves</p>
      <h2 className="mt-4 max-w-2xl text-[40px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[56px]">From request to door, in four plain steps.</h2>
      <ol className="mt-14 border-t border-neutral-200">
        {steps.map((step, index) => (
          <li key={step.name} className="grid gap-3 border-b border-neutral-200 py-8 sm:grid-cols-[72px_180px_1fr] sm:gap-6 sm:py-10">
            <span className="text-[14px] font-bold tabular-nums text-[#a84f28]">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-[22px] font-extrabold tracking-tight">{step.name}</h3>
            <div className="max-w-xl">
              <p className="text-[18px] font-bold leading-snug">{step.title}</p>
              <p className="mt-2 text-[16px] leading-relaxed text-neutral-500">{step.line}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
