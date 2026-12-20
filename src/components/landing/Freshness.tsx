import vegetables from "@/assets/produce-vegetables.jpg";

export function Freshness() {
  return (
    <section id="freshness" className="scroll-mt-10 bg-white py-24 sm:py-36">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-5xl text-[44px] font-normal leading-[1.04] tracking-[-0.025em] text-neutral-900 sm:text-[72px] lg:text-[88px]">
          Stock that needs to move, moves first.
        </h2>

        <div className="mt-16 flex flex-col gap-14 sm:mt-24 lg:flex-row lg:items-start lg:gap-20">
          <figure className="relative shrink-0 lg:ml-[6%] lg:w-[55%]">
            <img
              src={vegetables}
              alt="Fresh tomatoes, peppers, onions and greens laid out at a market stall"
              width={816}
              height={816}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover lg:aspect-[5/4]"
            />
            <span className="absolute -bottom-4 left-5 rounded-full bg-[#ca6b3c] px-4 py-2 text-[13px] font-medium text-white sm:left-8 lg:-right-10 lg:left-auto">
              2 days left. Move first
            </span>
            <figcaption className="mt-8 text-[13px] text-neutral-400">
              Example label. Peppers and onions, nearest batch.
            </figcaption>
          </figure>

          <div className="max-w-sm space-y-6 text-[17px] leading-relaxed text-neutral-600 lg:pt-10">
            <p>
              Sellers list what they hold and how much. Buyers order against
              live quantities, and checkout reduces the stock, so what you see
              is what is there.
            </p>
            <p>
              Shelf-life alerts per batch are coming. They are not live yet,
              and we will not pretend otherwise. When they land, the batch
              with the least time left gets flagged to move first.
            </p>
            <p className="text-[15px] text-neutral-500">
              Live today: listed stock, quantities and orders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
