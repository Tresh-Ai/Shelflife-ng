import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/app/Logo";

const links = [
  { label: "How it moves", href: "#how" },
  { label: "Freshness", href: "#freshness" },
  { label: "Network", href: "#network" },
  { label: "Who it connects", href: "#who" },
];

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
      <a href="#top" aria-label="ShelfLife home" className="shrink-0">
        <Logo className="h-9 w-auto sm:h-10" />
      </a>
      <nav
        className="hidden items-center gap-8 text-[15px] text-neutral-500 md:flex"
        aria-label="Main"
      >
        {links.map((link) => (
          <a key={link.href} className="transition hover:text-neutral-900" href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <Link
        to="/auth"
        className="rounded-full bg-[#566b30] px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#4a5c29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#566b30]"
      >
        Create account
      </Link>
    </header>
  );
}
