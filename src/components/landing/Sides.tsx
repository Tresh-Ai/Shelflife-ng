import { Link } from "@tanstack/react-router";

const sides = [
  { name: "Storage centres", line: "List what you hold. Your oldest stock gets matched and moved before it spoils.", cta: "Join as storage" },
  { name: "Distributors", line: "See live stock across the network and send produce where it is actually needed.", cta: "Join as a distributor" },
  { name: "Vendors", line: "Request produce for your stall and track the rider bringing it to you.", cta: "Join as a vendor" },
  { name: "Riders", line: "Take pickup jobs near you, with agreed routes and recorded handoffs.", cta: "Join as a rider" },
  { name: "Buyers", line: "Order from the nearest stock and follow it live to your door.", cta: "Join as a buyer" },
];

export function Sides() {
  return (
    <section id="who" className="mx-auto w-full max-w-6xl scroll-mt-10 px-5 py-20 sm:px-8 sm:py-28">
      <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#a84f28]">Who it connects</p>
      <h2 className="mt-4 max-w-2xl text-[40px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[56px]">Five sides. One way produce moves.</h2>
      <ul className="mt-14 border-t border-neutral-200">
        {sides.map((side) => (
          <li key={side.name} className="grid items-center gap-3 border-b border-neutral-200 py-7 sm:grid-cols-[240px_1fr_auto] sm:gap-8">
            <h3 className="text-[22px] font-extrabold tracking-tight">{side.name}</h3>
            <p className="max-w-xl text-[16px] leading-relaxed text-neutral-500">{side.line}</p>
            <Link to="/auth" className="w-fit rounded-full px-5 py-2.5 text-[14px] font-bold text-neutral-900 ring-1 ring-neutral-300 transition hover:ring-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#566b30]">
              {side.cta}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
