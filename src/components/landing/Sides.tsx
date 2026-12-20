import { Link } from "@tanstack/react-router";

const sides = [
  {
    name: "Storage centres",
    line: "List what you hold. Your oldest stock gets matched and moved before it spoils.",
    cta: "Join as storage",
  },
  {
    name: "Distributors",
    line: "See live stock across the network and send produce where it is actually needed.",
    cta: "Join as a distributor",
  },
  {
    name: "Vendors",
    line: "Request produce for your stall and track the rider bringing it to you.",
    cta: "Join as a vendor",
  },
  {
    name: "Riders",
    line: "Take pickup jobs near you, with agreed routes and recorded handoffs.",
    cta: "Join as a rider",
  },
  {
    name: "Buyers",
    line: "Order from the nearest stock and follow it live to your door.",
    cta: "Join as a buyer",
  },
];

export function Sides() {
  return (
    <section
      id="who"
      className="mx-auto w-full max-w-6xl scroll-mt-10 px-5 py-24 sm:px-8 sm:py-36"
    >
      <h2 className="max-w-2xl text-[36px] font-medium leading-[1.1] tracking-[-0.02em] text-neutral-900 sm:text-[52px]">
        Five sides. One way produce moves.
      </h2>
      <ul className="mt-16 border-t border-neutral-200 sm:mt-20">
        {sides.map((side) => (
          <li
            key={side.name}
            className="grid items-baseline gap-2 border-b border-neutral-200 py-8 sm:grid-cols-[240px_1fr_auto] sm:gap-8"
          >
            <h3 className="text-[20px] font-medium tracking-[-0.01em] text-neutral-900">
              {side.name}
            </h3>
            <p className="max-w-xl text-[16px] leading-relaxed text-neutral-500">{side.line}</p>
            <Link
              to="/auth"
              className="w-fit text-[15px] font-medium text-[#566b30] underline-offset-4 transition hover:text-[#4a5c29] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#566b30]"
            >
              {side.cta} →
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
