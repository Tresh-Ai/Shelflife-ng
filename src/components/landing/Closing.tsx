import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/app/Logo";

export function Closing() {
  return (
    <section className="bg-neutral-50 py-24 text-center sm:py-36">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="mx-auto max-w-2xl text-[36px] font-medium leading-[1.1] tracking-[-0.02em] text-neutral-900 sm:text-[52px]">
          Your next batch should not wait.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-neutral-500">
          Create your account, pick your side, and put produce on the move.
        </p>
        <Link
          to="/auth"
          className="mt-9 inline-block rounded-full bg-[#566b30] px-8 py-4 text-[16px] font-medium text-white transition hover:bg-[#4a5c29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#566b30]"
        >
          Create your account
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
      <div className="flex flex-col gap-10 border-t border-neutral-200 pt-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Logo className="h-9 w-auto" />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-neutral-500">
            Uber for farm produce. Request, match, dispatch, track.
          </p>
        </div>
        <nav
          className="flex flex-col gap-3 text-[15px] text-neutral-600"
          aria-label="Footer"
        >
          <a className="transition hover:text-neutral-900" href="#how">
            How it moves
          </a>
          <a className="transition hover:text-neutral-900" href="#freshness">
            Freshness
          </a>
          <a className="transition hover:text-neutral-900" href="#network">
            Network
          </a>
          <a className="transition hover:text-neutral-900" href="#who">
            Who it connects
          </a>
          <Link className="transition hover:text-neutral-900" to="/auth">
            Create account
          </Link>
        </nav>
      </div>
      <p className="mt-12 text-[13px] text-neutral-400">
        ShelfLife. Built for the people who move Nigeria&apos;s produce.
      </p>
    </footer>
  );
}
