import tomatoes from "@/assets/produce-tomatoes.jpg";
import vegetables from "@/assets/produce-vegetables.jpg";
import fruits from "@/assets/produce-fruits.jpg";
import tubers from "@/assets/produce-tubers.jpg";
import grains from "@/assets/produce-grains.jpg";

const stock = [
  { name: "Tomatoes", place: "Storage centre", note: "Move this batch first", pill: "2 days left", urgent: true },
  { name: "Vegetables", place: "Distributor", note: "Nearest stock to the request", pill: "5 days left", urgent: false },
  { name: "Tubers", place: "Vendor", note: "Listed by the seller, quantity live", pill: "In stock", urgent: false },
];

const produce = [
  { src: tomatoes, label: "Tomatoes" },
  { src: vegetables, label: "Vegetables" },
  { src: fruits, label: "Fruits" },
  { src: tubers, label: "Tubers" },
  { src: grains, label: "Grains" },
];

export function Freshness() {
  return (
    <section id="freshness" className="scroll-mt-10 bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#a84f28]">Freshness</p>
            <h2 className="mt-4 text-[40px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-[56px]">Stock that needs to move, moves first.</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-neutral-500">
              Sellers list what they hold and how much. Buyers order against live quantities, and checkout reduces the stock, so what you see is what is there.
            </p>
            <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-neutral-500">
              Shelf-life alerts per batch are coming. They are not live yet, and we will not pretend otherwise. When they land, the batch with the least time left gets flagged to move first.
            </p>
          </div>
          <div className="rounded-[28px] bg-white p-6 shadow-[0_18px_50px_rgba(20,21,23,0.08)] ring-1 ring-neutral-200/70 sm:p-8" aria-label="Example stock list">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[16px] font-extrabold tracking-tight">Nearest stock</p>
              <span className="rounded-full bg-neutral-100 px-3 py-1 text-[12px] font-bold text-neutral-500">Example</span>
            </div>
            <ul className="mt-5 divide-y divide-neutral-100">
              {stock.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <p className="text-[16px] font-bold">{item.name}</p>
                    <p className="mt-0.5 text-[14px] text-neutral-500">{item.place}. {item.note}.</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${item.urgent ? "bg-[#f7e8df] text-[#a84f28]" : "bg-[#eef1e6] text-[#566b30]"}`}>{item.pill}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 border-t border-neutral-100 pt-4 text-[13px] leading-relaxed text-neutral-500">
              Days-left labels show how the coming alerts will read. Live today: listed stock, quantities and orders.
            </p>
          </div>
        </div>
        <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-label="Produce on ShelfLife">
          {produce.map((item) => (
            <li key={item.label}>
              <img src={item.src} alt={item.label} width={816} height={816} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
              <p className="mt-2.5 text-[14px] font-bold">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
