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
      className="relative overflow-hidden bg-[#0b1d13] py-14 text-white sm:py-16 lg:py-20"
    >
      {/* Subtle forest-green ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,197,94,0.16),transparent_55%)]"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Header row */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-400">
              <span aria-hidden="true" className="h-px w-8 bg-brand-400" />
              <span>Enterprise Solutions</span>
            </div>

            <h2
              id="corporate-services-heading"
              className="mt-4 font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: "clamp(2rem, 4.2vw, 3.25rem)" }}
            >
              Modular <span className="text-brand-400">Services</span>
            </h2>
          </div>

          <p className="max-w-sm text-[15px] leading-relaxed text-neutral-300 lg:text-right">
            Mix and match to build an offsite that mirrors your company&apos;s strategic
            objectives.
          </p>
        </div>

        {/* 2x2 architectural service grid */}
        <ol className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2 lg:gap-5">
          {MODULAR_SERVICES.map(({ number, title, description, Icon }) => (
            <li key={number} className="flex">
              <a
                href="/contact-us"
                className="group flex h-full w-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-200 hover:border-brand-400/50 hover:bg-brand-500/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1d13] sm:p-7 lg:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-bold tracking-[0.14em] tabular-nums text-brand-400">
                      {number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-brand-400 transition-colors duration-200 group-hover:border-brand-400/40 group-hover:bg-brand-500/20"
                    >
                      <Icon size={18} strokeWidth={2} />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-white transition-colors duration-150 group-hover:text-brand-400 sm:text-2xl">
                    {title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-relaxed text-neutral-300">
                    {description}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-400 transition-colors duration-150 group-hover:text-brand-400">
                    Plan This Module
                  </span>
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="text-neutral-400 transition-[color,transform] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-400"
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