const stages = [
  {
    name: "Request",
    state: "Basket sent",
    line: "Say what you need and where it is going. Build a basket from live stock, or request a hauler. An address or a pin, not just a market.",
  },
  {
    name: "Match",
    state: "Stock found nearby",
    line: "Nearest stock first, so produce travels the shortest sensible route and older stock moves before it spoils.",
  },
  {
    name: "Dispatch",
    state: "Rider on the way",
    line: "A rider near the job accepts it. Pickup and drop-off are agreed before anyone moves.",
  },
  {
    name: "Track",
    state: "Delivered, recorded",
    line: "Follow the trip live and call each other on it. Every handoff is recorded, pickup to door.",
  },
];

export function HowItMoves() {
  return (
    <section id="how" className="scroll-mt-10 bg-white py-24 sm:py-36">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="mx-auto max-w-xl text-center text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-neutral-900 sm:text-[44px]">
          One trip, from request to door.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-center text-[16px] leading-relaxed text-neutral-500">
          Four stages. You can see each one as it happens.
        </p>

        <ol className="relative mt-20 grid gap-12 sm:mt-28 sm:grid-cols-4 sm:gap-10">
          <span
            className="absolute bottom-2 left-[5px] top-2 w-px bg-neutral-200 sm:hidden"
            aria-hidden="true"
          />
          <span
            className="absolute left-[5px] right-[24%] top-[5px] hidden h-px bg-neutral-200 sm:block"
            aria-hidden="true"
          />
          {stages.map((stage) => (
            <li key={stage.name} className="relative pl-10 sm:pl-0 sm:pt-10">
              <span
                className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full bg-[#566b30] ring-4 ring-white sm:top-0"
                aria-hidden="true"
              />
              <p>
                <span className="inline-block rounded-full bg-[#566b30] px-2.5 py-1 text-[12px] font-medium leading-none text-white">
                  {stage.state}
                </span>
              </p>
              <h3 className="mt-4 text-[20px] font-medium tracking-[-0.01em] text-neutral-900">
                {stage.name}
              </h3>
              <p className="mt-2.5 max-w-[26ch] text-[15px] leading-relaxed text-neutral-500">
                {stage.line}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
