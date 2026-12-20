import { Link } from "@tanstack/react-router";
import { Phone } from "./Phone";

const sides = ["Storage centres", "Distributors", "Vendors", "Riders", "Buyers"];

const steps = [
  { name: "Request", line: "Ask for the produce you need." },
  { name: "Match", line: "ShelfLife finds the nearest stock." },
  { name: "Dispatch", line: "A checked rider picks it up." },
  { name: "Track", line: "Follow it to your door." },
];

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-12 text-center sm:px-8 sm:pt-20">
      <h1
        className="landing-rise mx-auto max-w-4xl text-[52px] font-medium leading-[1.02] tracking-[-0.03em] text-neutral-900 sm:text-[84px] lg:text-[96px]"
        style={{ animationDelay: "0.08s" }}
      >
        Uber for
        <br />
        farm produce.
      </h1>
      <p
        className="landing-rise mx-auto mt-7 max-w-2xl text-[18px] leading-relaxed text-neutral-500 sm:text-[20px]"
        style={{ animationDelay: "0.16s" }}
      >
        Request produce. ShelfLife finds the nearest stock, books a rider, and
        tracks it to your door, before it spoils.
      </p>
      <div
        className="landing-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        style={{ animationDelay: "0.24s" }}
      >
        <Link
          to="/auth"
          className="w-full rounded-full bg-[#566b30] px-8 py-4 text-[16px] font-medium text-white transition hover:bg-[#4a5c29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#566b30] sm:w-auto"
        >
          Create your account
        </Link>
        <a
          href="#how"
          className="w-full rounded-full bg-white px-8 py-4 text-[16px] font-medium text-neutral-900 ring-1 ring-neutral-300 transition hover:ring-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#566b30] sm:w-auto"
        >
          See how it moves
        </a>
      </div>

      <div
        className="landing-rise mx-auto mt-14 max-w-3xl border-y border-neutral-200 py-5"
        style={{ animationDelay: "0.3s" }}
      >
        <p className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1.5 text-[16px] tracking-[-0.01em] text-neutral-900 sm:text-[18px]">
          {sides.map((name, index) => (
            <span key={name} className="flex items-baseline gap-3">
              {index > 0 && <span className="text-[#ca6b3c]" aria-hidden="true">·</span>}
              {name}
            </span>
          ))}
        </p>
        <p className="mt-2 text-[14px] text-neutral-500">
          One network, from storage to door.
        </p>
      </div>

      <div className="relative mx-auto mt-16 max-w-5xl sm:mt-20">
        <Phone />
        <ol
          className="landing-rise relative z-10 mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-8 border-t border-neutral-200 pt-8 text-left lg:grid-cols-4"
          style={{ animationDelay: "0.45s" }}
          aria-label="How ShelfLife moves produce"
        >
          {steps.map((step, index) => (
            <li key={step.name}>
              <p className="flex items-baseline gap-2.5">
                <span className="text-[13px] font-medium tabular-nums text-[#a84f28]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[17px] font-medium tracking-[-0.01em]">{step.name}</span>
              </p>
              <p className="mt-1.5 pl-8 text-[14px] leading-snug text-neutral-500">{step.line}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-14 max-w-xl text-[15px] leading-relaxed text-neutral-500">
          Verified partners on every side. Business verification, checked
          riders, and a record of every handoff.
        </p>
      </div>
    </section>
  );
}
