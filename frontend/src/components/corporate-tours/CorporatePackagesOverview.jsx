import { memo, useCallback, useId, useRef, useState } from "react";
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

const AUDIENCE_ITEMS = [
  "HR teams planning annual company offsites",
  "Admin teams organizing team outings and company trips",
  "Leadership teams planning retreats and strategy meets",
  "Organizations planning employee incentive travel programs",
  "Startups, SMEs, and large enterprises planning group travel",
];

const WHY_CHOOSE_ITEMS = [
  "Dedicated corporate account manager for end-to-end coordination",
  "Customized itineraries aligned with company goals and budgets",
  "Verified hotels, transport partners and activity providers",
  "Corporate billing, GST invoicing and professional documentation",
  "On-ground operational coordination and 24/7 travel assistance",
];

function CorporatePackagesOverview() {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const toggleBtnRef = useRef(null);
  const toggle = useCallback(() => setExpanded((prev) => !prev), []);
  const collapseFromBottom = useCallback(() => {
    toggleBtnRef.current?.focus({ preventScroll: true });
    setExpanded(false);
  }, []);

  return (
    <section
      aria-labelledby="corporate-packages-overview-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-2xl border border-brand-200/80 bg-white">
          {/* Header summary band */}
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                  <span aria-hidden="true" className="h-px w-8 bg-brand-600" />
                  <span>Overview</span>
                </div>

                <h2
                  id="corporate-packages-overview-heading"
                  className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-ink-800 sm:text-3xl"
                >
                  Corporate Tours{" "}
                  <span className="text-brand-600">Packages</span>
                </h2>

                <p className="mt-3 text-[15px] leading-relaxed text-neutral-600 sm:text-base">
                  At International Youth Club, our Corporate Tour Packages are
                  designed to help companies organize seamless offsites, team
                  outings, leadership retreats, and incentive travel programs
                  with complete end-to-end management.
                </p>
              </div>

              <button
                ref={toggleBtnRef}
                type="button"
                onClick={toggle}
                aria-expanded={expanded}
                aria-controls={panelId}
                className="inline-flex min-h-[44px] w-fit shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-brand-600 bg-brand-50 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-700 transition-colors duration-150 hover:bg-brand-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 lg:mt-6"
              >
                <span>{expanded ? "Show Less" : "Read More"}</span>
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                />
              </button>
            </div>

            {/* Clean collapsed topic preview bar (replaces faded cut-off heading) */}
            {!expanded && (
              <div className="mt-6 flex flex-col gap-2 border-t border-brand-100 pt-5 text-sm font-medium text-neutral-500 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
                <span className="inline-flex items-center gap-2">
                  <Building2
                    size={15}
                    className="shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  <span>Who These Corporate Travel Solutions Are For</span>
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-3.5 w-px bg-brand-200 sm:block"
                />
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck
                    size={15}
                    className="shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  <span>
                    Why Choose International Youth Club for Corporate Tours?
                  </span>
                </span>
              </div>
            )}
          </div>

          {/* Expandable 2-column content panel (CSS grid transition for low CPU overhead) */}
          <div
            id={panelId}
            inert={!expanded}
            className={`grid transition-[grid-template-rows] duration-300 ease-out ${
              expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <div className="grid grid-cols-1 border-t border-brand-100 lg:grid-cols-2 lg:divide-x lg:divide-brand-100">
                {/* Left column: Who it's for */}
                <div className="bg-white p-6 sm:p-8 lg:p-10">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-700"
                    >
                      <Building2 size={18} strokeWidth={2} />
                    </span>
                    <h3 className="text-lg font-bold leading-snug tracking-tight text-ink-800 sm:text-xl">
                      Who These Corporate Travel Solutions Are For
                    </h3>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {AUDIENCE_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14.5px] leading-relaxed text-neutral-700"
                      >
                        <CheckCircle2
                          size={17}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-brand-600"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right column: Why choose International Youth Club */}
                <div className="border-t border-brand-100 bg-brand-50/45 p-6 sm:p-8 lg:border-t-0 lg:p-10">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-200/80 bg-white text-brand-700"
                    >
                      <ShieldCheck size={18} strokeWidth={2} />
                    </span>
                    <h3 className="text-lg font-bold leading-snug tracking-tight text-ink-800 sm:text-xl">
                      Why Choose International Youth Club for Corporate Tours?
                    </h3>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {WHY_CHOOSE_ITEMS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14.5px] leading-relaxed text-neutral-700"
                      >
                        <CheckCircle2
                          size={17}
                          strokeWidth={2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-brand-600"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom collapse action */}
              <div className="flex justify-end border-t border-brand-100 bg-white px-6 py-4 sm:px-8 lg:px-10">
                <button
                  type="button"
                  onClick={collapseFromBottom}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-700 transition-colors duration-150 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
                >
                  <span>Show Less</span>
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className="rotate-180"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(CorporatePackagesOverview);