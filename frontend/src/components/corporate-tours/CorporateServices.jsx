import { memo } from "react";
import { ArrowUpRight, Crown, Globe2, Presentation, Zap } from "lucide-react";

const MODULAR_SERVICES = [
  {
    number: "01",
    title: "MICE Studios",
    description:
      "Conferences, launches, and incentive travel produced with cinematic storytelling, AV precision, and culture-first programming.",
    Icon: Presentation,
  },
  {
    number: "02",
    title: "Team Accelerators",
    description:
      "Adventure modules, design sprints, and facilitated circles that rebuild trust, improve communication, and spark new ideas.",
    Icon: Zap,
  },
  {
    number: "03",
    title: "Leadership Residencies",
    description:
      "Board-level offsites and C-suite immersions with privacy, elevated hospitality, and bespoke masterclasses from subject experts.",
    Icon: Crown,
  },
  {
    number: "04",
    title: "Global Corporate Travel",
    description:
      "Seamless international logistics, visa desks, and cultural deep-dives so teams experience the world without admin fatigue.",
    Icon: Globe2,
  },
];

function CorporateServices() {
  return (
    <section
      aria-labelledby="corporate-services-heading"
      className="border-t border-brand-100 bg-brand-50/60 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
        {/* Header row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
              <span aria-hidden="true" className="h-px w-8 bg-brand-600" />
              <span>Enterprise Solutions</span>
            </div>

            <h2
              id="corporate-services-heading"
              className="mt-3 font-extrabold leading-[1.08] tracking-tight text-ink-800 [text-wrap:balance]"
              style={{ fontSize: "clamp(1.75rem, 3.6vw, 2.75rem)" }}
            >
              Modular <span className="text-brand-600">Services</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-neutral-600 lg:text-right">
            Mix and match to build an offsite that mirrors your company&apos;s strategic
            objectives.
          </p>
        </div>

        {/* Compact 4-column (tablet 2x2) light-mode service grid */}
        <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4">
          {MODULAR_SERVICES.map(({ number, title, description, Icon }) => (
            <li key={number} className="flex">
              <a
                href="/contact-us"
                className="group flex h-full w-full flex-col justify-between rounded-xl border border-brand-200/80 bg-white p-5 transition-colors duration-200 hover:border-brand-500 hover:bg-brand-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold tracking-[0.14em] tabular-nums text-brand-600">
                      {number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-100 bg-brand-50 text-brand-700 transition-colors duration-200 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white"
                    >
                      <Icon size={16} strokeWidth={2} />
                    </span>
                  </div>

                  <h3 className="mt-4 text-[17px] font-bold leading-snug tracking-tight text-ink-800 transition-colors duration-150 group-hover:text-brand-700">
                    {title}
                  </h3>

                  <p className="mt-2 text-[13.5px] leading-relaxed text-neutral-600">
                    {description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-brand-100 pt-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500 transition-colors duration-150 group-hover:text-brand-700">
                    Plan Module
                  </span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="text-neutral-400 transition-[color,transform] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600"
                  />
                </div>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default memo(CorporateServices);