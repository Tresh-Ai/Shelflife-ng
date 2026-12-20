import hub from "@/assets/shelflife-distribution-hub.jpg";

const points = [
  {
    title: "Every side, one network",
    line: "Storage centres, distributors, vendors, riders and buyers sign up with a role, so everyone knows who they are dealing with.",
  },
  {
    title: "Verified partners",
    line: "Business verification for sellers, checked riders on dispatch. Trust is part of the product, not a badge on the homepage.",
  },
  {
    title: "A record of every handoff",
    line: "Trips and orders are recorded from pickup to drop-off, so a missing crate has a trail, not an argument.",
  },
];

export function Network() {
  return (
    <section id="network" className="scroll-mt-10 bg-[#141517] py-24 text-white sm:py-36">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-2xl text-[36px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[52px]">
          Produce moves on trust, then on wheels.
        </h2>
        <div className="mt-16 grid gap-12 sm:mt-20 lg:grid-cols-3 lg:gap-12">
          {points.map((point) => (
            <div key={point.title} className="border-t border-white/15 pt-6">
              <h3 className="text-[19px] font-medium tracking-[-0.01em]">{point.title}</h3>
              <p className="mt-3 max-w-[32ch] text-[16px] leading-relaxed text-neutral-400">
                {point.line}
              </p>
            </div>
          ))}
        </div>
        <figure className="mt-20 sm:mt-24">
          <img
            src={hub}
            alt="Fresh tomatoes, onions and green peppers moving through a produce distribution hub"
            width={1808}
            height={1104}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
          />
          <figcaption className="mt-3 text-[13px] text-neutral-500">
            Inside a distribution hub, where stock waits for its next move.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
