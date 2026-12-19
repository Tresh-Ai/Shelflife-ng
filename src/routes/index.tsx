import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { HowItMoves } from "@/components/landing/HowItMoves";
import { Freshness } from "@/components/landing/Freshness";
import { Network } from "@/components/landing/Network";
import { Sides } from "@/components/landing/Sides";
import { Closing, Footer } from "@/components/landing/Closing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShelfLife | Uber for farm produce" },
      {
        name: "description",
        content:
          "Request produce. ShelfLife finds the nearest stock, books a rider, and tracks it to your door, before it spoils.",
      },
      { property: "og:title", content: "ShelfLife | Uber for farm produce" },
      {
        property: "og:description",
        content:
          "Request produce, get matched to the nearest stock and a rider, and track it live.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/Shelflife.svg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/Shelflife.svg" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  component: ShelfLifePage,
});

function ShelfLifePage() {
  return (
    <div className="landing min-h-screen overflow-x-clip bg-white text-neutral-900" id="top">
      <Header />
      <main>
        <Hero />
        <HowItMoves />
        <Freshness />
        <Network />
        <Sides />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
