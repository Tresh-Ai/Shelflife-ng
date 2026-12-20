import { ArrowLeft, ListOrdered, MapPin, Phone as PhoneIcon, User } from "lucide-react";
import { MapArt } from "./MapArt";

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
        <div className="landing-phone-screen bg-white text-left text-neutral-900">
          <div className="relative h-[262px] overflow-hidden">
            <MapArt />
            <span
              className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-white ring-1 ring-neutral-200"
              aria-hidden="true"
            >
              <ArrowLeft className="size-5" strokeWidth={1.75} />
            </span>
          </div>

          <section className="relative -mt-5 rounded-t-[28px] border-t border-neutral-200 bg-white px-5 pb-6 pt-3">
            <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-neutral-200" aria-hidden="true" />
            <h2 className="text-[26px] font-medium leading-tight tracking-[-0.01em]">In transit</h2>
            <p className="mt-1 text-sm text-neutral-500">11 km trip</p>

            <ol className="mt-6 grid grid-cols-6 gap-1.5" aria-label="Trip progress, in transit">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <li
                  key={i}
                  className={"h-1 rounded-full " + (i <= 2 ? "bg-[#566b30]" : "bg-neutral-200")}
                />
              ))}
            </ol>

            <div className="mt-6 flex items-center gap-3 border-y border-neutral-200 py-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#566b30] font-medium text-white">
                E
              </span>
              <div>
                <p className="font-medium leading-tight">Emeka O.</p>
                <p className="mt-0.5 text-xs text-neutral-500">Cargo bike</p>
              </div>
            </div>

            <dl className="mt-5 space-y-2.5 text-[15px]">
              {rows.map(([label, value, total]) => (
                <div
                  key={label}
                  className={
                    "flex justify-between gap-4" +
                    (total ? " border-t border-neutral-200 pt-3" : "")
                  }
                >
                  <dt className="text-neutral-500">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-7 text-[15px] font-medium">Contacts</p>
            <div className="mt-1 flex items-center gap-3 border-t border-neutral-200 py-3.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-neutral-100 font-medium text-[#566b30]">
                E
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">Emeka O.</span>
                <span className="block truncate text-xs text-neutral-500">Driver</span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#566b30] px-3.5 py-1.5 text-sm font-medium text-white">
                <PhoneIcon className="size-4" strokeWidth={1.75} />
                Call
              </span>
            </div>
          </section>

          <nav className="border-t border-neutral-200 bg-white pb-2" aria-label="App tabs">
            <ul className="grid grid-cols-3 px-2">
              {tabs.map(({ label, Icon, active }) => (
                <li
                  key={label}
                  className={
                    "flex flex-col items-center gap-1 py-2.5 text-[11px] " +
                    (active ? "font-medium text-[#566b30]" : "text-neutral-400")
                  }
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                  {label}
                  <span
                    className={"h-1 w-1 rounded-full " + (active ? "bg-[#566b30]" : "bg-transparent")}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <p className="mt-4 text-center text-[12px] text-neutral-400">
        Example trip screen from the app.
      </p>
    </div>
  );
}
