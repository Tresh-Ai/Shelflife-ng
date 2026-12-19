import { MapArt } from "./MapArt";

const stages = ["Request", "Match", "Dispatch", "Track"];
const currentStage = 2;

function CheckMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function Phone() {
  return (
    <div className="landing-phone landing-rise" style={{ animationDelay: "0.35s" }}>
      <div className="landing-phone-screen">
        <div className="flex items-center justify-between px-5 pt-4 text-[11px] font-semibold text-neutral-900">
          <span>9:41</span>
          <span className="h-5 w-20 rounded-full bg-neutral-900" aria-hidden="true" />
          <span className="flex items-center gap-1.5">
            <span className="landing-live-dot" />
            Live
          </span>
        </div>

        <div className="px-5 pt-3">
          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-medium text-neutral-500 shadow-[0_2px_14px_rgba(20,21,23,0.10)]">
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            Tomatoes near you
          </div>
        </div>

        <div className="relative mx-0 mt-3 h-[290px] overflow-hidden sm:h-[320px]">
          <MapArt />
        </div>

        <div className="relative -mt-7 rounded-t-[26px] bg-white px-5 pb-6 pt-4 text-left shadow-[0_-8px_30px_rgba(20,21,23,0.08)]">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-neutral-200" aria-hidden="true" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[15px] font-bold leading-tight text-neutral-900">Nearest stock found</p>
              <p className="mt-1 text-[13px] leading-snug text-neutral-500">
                Tomatoes at a storage centre. Move this batch first.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-[#f7e8df] px-2.5 py-1 text-[11px] font-bold text-[#a84f28]">
              2 days left
            </span>
          </div>

          <div className="mt-4 space-y-2.5 border-t border-neutral-100 pt-4">
            <p className="flex items-start gap-2.5 text-[13px] leading-snug">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#566b30] text-white">
                <CheckMark />
              </span>
              <span>
                <span className="font-bold text-neutral-900">Rider matched.</span>{" "}
                <span className="font-medium text-neutral-500">Checked rider, on the way to pick up.</span>
              </span>
            </p>
            <p className="flex items-start gap-2.5 text-[13px] font-medium leading-snug text-neutral-500">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
                <span className="h-2 w-2 rounded-full border-2 border-neutral-300" />
              </span>
              Pickup handoff will be recorded at the storage centre
            </p>
          </div>

          <ol className="mt-5 grid grid-cols-4 gap-1" aria-label="Order stages, dispatch in progress">
            {stages.map((stage, index) => (
              <li key={stage} aria-current={index === currentStage ? "step" : undefined}>
                <span
                  className={`block h-1.5 rounded-full ${
                    index < currentStage
                      ? "bg-[#566b30]/45"
                      : index === currentStage
                        ? "bg-[#566b30]"
                        : "bg-neutral-200"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`mt-2 block text-[11px] ${
                    index === currentStage
                      ? "font-bold text-[#566b30]"
                      : index < currentStage
                        ? "font-semibold text-neutral-900"
                        : "font-semibold text-neutral-500"
                  }`}
                >
                  {stage}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
