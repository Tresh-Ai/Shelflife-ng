import { ArrowLeft, ListOrdered, MapPin, Phone as PhoneIcon, User } from "lucide-react";
import { MapArt } from "./MapArt";

/* The hero phone is the real trip screen (routes/_authenticated/trips.$id):
   map on top, sheet over it, status, six step bars, driver card, price
   rows, contacts, then the buyer tab bar. Example trip data only. */
const rows: [string, string, boolean?][] = [
  ["Pickup", "Mile 12 Market"],
  ["Drop-off", "Yaba Tech Market"],
  ["Load", "Tomatoes, 6 crates"],
  ["Vehicle", "Cargo bike"],
  ["Produce", "₦48,000"],
  ["Delivery", "₦4,250"],
  ["Total (pay on delivery)", "₦52,250", true],
];

const tabs = [
  { label: "Request", Icon: MapPin, active: false },
  { label: "Trips", Icon: ListOrdered, active: true },
  { label: "Account", Icon: User, active: false },
];

export function Phone() {
  return (
    <div>
      <div className="landing-phone landing-rise" style={{ animationDelay: "0.35s" }}>
        <div className="landing-phone-screen text-left" style={{ fontFamily: "Montserrat, system-ui, sans-serif", background: "#f6f1e3", color: "#2e3524" }}>
          <div className="relative h-[262px] overflow-hidden">
            <MapArt />
            <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-[#fdfbf5] shadow" aria-hidden="true">
              <ArrowLeft className="size-5" />
            </span>
          </div>

          <section className="relative -mt-5 rounded-t-3xl bg-[#fdfbf5] px-5 pb-5 pt-3 shadow-[0_-8px_30px_-12px_rgba(0,0,0,0.25)]">
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#ddd6c2]" aria-hidden="true" />
            <h2 className="text-2xl font-extrabold tracking-tight">In transit</h2>
            <p className="mt-1 text-sm text-[#6a705c]">11 km trip</p>

            <ol className="mt-5 grid grid-cols-6 gap-1.5" aria-label="Trip progress, in transit">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <li key={i} className={"h-1.5 rounded-full " + (i <= 2 ? "bg-[#2e3524]" : "bg-[#e7e1cf]")} />
              ))}
            </ol>

            <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#efead9] p-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#556b2f] font-bold text-white">E</span>
              <div>
                <p className="font-bold leading-tight">Emeka O.</p>
                <p className="text-xs text-[#6a705c]">Cargo bike</p>
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-[15px]">
              {rows.map(([k, v, bold]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-[#6a705c]">{k}</dt>
                  <dd className={"text-right " + (bold ? "font-extrabold" : "font-semibold")}>{v}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-sm font-bold">Contacts</p>
            <ul className="mt-2 divide-y divide-[#e7e1cf] rounded-xl border border-[#e0d9c4] bg-[#fdfbf5]">
              <li className="flex items-center gap-3 p-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#556b2f]/10 font-bold text-[#556b2f]">E</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">Emeka O.</span>
                  <span className="block truncate text-xs text-[#6a705c]">Driver</span>
                </span>
                <span className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#556b2f] px-3 text-sm font-bold text-white">
                  <PhoneIcon className="size-4" />Call
                </span>
              </li>
            </ul>
          </section>

          <nav className="border-t border-[#e0d9c4]/60 bg-[#fdfbf5]/90 pb-2" aria-label="App tabs">
            <ul className="grid grid-cols-3 px-2">
              {tabs.map(({ label, Icon, active }) => (
                <li key={label} className={"flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold " + (active ? "text-[#2e3524]" : "text-[#6a705c]")}>
                  <span className={"grid h-7 w-12 place-items-center rounded-full " + (active ? "bg-[#556b2f]/15 text-[#556b2f]" : "")}>
                    <Icon className="size-5" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <p className="mt-4 text-center text-[12px] font-medium text-neutral-400">
        Example trip screen from the app.
      </p>
    </div>
  );
}
