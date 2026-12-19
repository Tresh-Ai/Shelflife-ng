import vegetables from "@/assets/produce-vegetables.jpg";

const ledger = [
  { name: "Tomatoes", held: "Storage centre", note: "Move this batch first", status: "2 days left", urgent: true },
  { name: "Vegetables", held: "Distributor", note: "Nearest stock to the request", status: "5 days left", urgent: false },
  { name: "Tubers", held: "Vendor", note: "Listed by the seller, quantity live", status: "In stock", urgent: false },
  { name: "Grains", held: "Storage centre", note: "Quantity falls as orders land", status: "In stock", urgent: false },
];

export function Freshness() {
  return (
    <section id="freshness" className="scroll-mt-10 bg-white py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#a84f28]">Freshness</p>
        <h2 className="mt-4 max-w-4xl text-[48px] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-[88px]">
          Stock that needs to move, moves first.
        </h2>
        <div className="mt-10 grid gap-6 text-[17px] leading-relaxed text-neutral-600 sm:mt-14 lg:grid-cols-2 lg:gap-20">
          <p>
            Sellers list what they hold and how much. Buyers order against live quantities, and checkout reduces the stock, so what you see is what is there.
          </p>
          <p>
            Shelf-life alerts per batch are coming. They are not live yet, and we will not pretend otherwise. When they land, the batch with the least time left gets flagged to move first.
          </p>
        </div>
      </div>

      <figure className="relative mt-14 sm:mt-20">
        <img
          src={vegetables}
          alt="Fresh tomatoes, peppers, onions and greens laid out at a market stall"
          width={816}
          height={816}
          loading="lazy"
          className="h-[52vh] w-full object-cover sm:h-[72vh]"
        />
        <figcaption className="absolute bottom-5 left-5 flex flex-wrap items-center gap-x-4 gap-y-2 bg-white px-4 py-3 sm:bottom-8 sm:left-8">
          <span className="text-[15px] font-extrabold tracking-tight">Peppers and onions, nearest batch</span>
          <span className="bg-[#ca6b3c] px-2.5 py-1 text-[12px] font-bold text-white">2 days left. Move first</span>
          <span className="text-[13px] font-medium text-neutral-500">Example label</span>
        </figcaption>
      </figure>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mt-14 flex flex-wrap items-baseline justify-between gap-3 sm:mt-20">
          <h3 className="text-[28px] font-extrabold tracking-tight sm:text-[36px]">Nearest stock, on the record.</h3>
          <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-neutral-400">Example ledger</p>
        </div>
        <table className="mt-8 w-full border-t-2 border-neutral-900 text-left">
          <caption className="sr-only">Example of nearest stock with days left</caption>
          <tbody>
            {ledger.map((row) => (
              <tr key={row.name} className="border-b border-neutral-200 align-top">
                <th scope="row" className="py-5 pr-4 text-[20px] font-extrabold tracking-tight sm:text-[26px]">{row.name}</th>
                <td className="hidden py-6 pr-4 text-[15px] text-neutral-500 md:table-cell">{row.held}</td>
                <td className="hidden py-6 pr-4 text-[15px] text-neutral-500 sm:table-cell">{row.note}</td>
                <td className={`whitespace-nowrap py-6 text-right text-[15px] font-extrabold ${row.urgent ? "text-[#a84f28]" : "text-[#566b30]"}`}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-neutral-500">
          Days-left labels show how the coming alerts will read. Live today: listed stock, quantities and orders.
        </p>
      </div>
    </section>
  );
}
