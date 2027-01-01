import { memo } from "react";
import { ArrowRight, Compass, Handshake, Users } from "lucide-react";

const PHILOSOPHY_PILLARS = [
  {
    number: "01",
    title: "Immersive by design",
    description:
      "Each retreat blends leadership workshops with cinematic experiences — strategy days that feel as high-emotion as they are high-impact. Your people deserve more than a standard hotel conference room.",
    Icon: Compass,
  },
  {
    number: "02",
    title: "People-first operations",
    description:
      "Hosts, storytellers, and on-ground fixers run the show so HR and leadership stay present with the team instead of chasing logistics. We remove the operational drag entirely.",
    Icon: Users,
  },
  {
    number: "03",
    title: "End-to-end partnership",
    description:
      "From compliance-ready decks to vendor negotiations and real-time reporting — finance, admin, and CXOs stay aligned on every move. One point of contact, zero surprises.",
    Icon: Handshake,
  },
];

function CorporatePhilosophy() {
  return (
    <section
      aria-labelledby="corporate-philosophy-heading"
      className="bg-brand-50/45 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1350px] px-5 sm:px-8 lg:px-3">
        {/* Header row: split editorial title + primary green CTA */}
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
              <span aria-hidden="true" className="h-px w-8 bg-brand-600" />
              <span>Our Philosophy</span>
            </div>

            <h2
              id="corporate-philosophy-heading"
              className="mt-4 font-extrabold leading-[1.08] tracking-tight text-ink-500 [text-wrap:balance]"
              style={{ fontSize: "clamp(2rem, 2.2vw, 2.25rem)" }}
            >
              People-First <span className="text-brand-600">Corporate</span>{" "}
              <span className="sm:block">Experiences</span>
            </h2>
          </div>

          <a
            href="/contact-us"
            className="group inline-flex min-h-[40px] w-fit items-center gap-2.5 whitespace-nowrap rounded-md bg-brand-600 px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-50"
          >
            <span>Get a Custom Proposal</span>
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* 3-column numbered philosophy grid */}
        <ol className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-3 lg:gap-6">
          {PHILOSOPHY_PILLARS.map(({ number, title, description, Icon }) => (
            <li
              key={number}
              className="flex flex-col rounded-2xl border border-brand-200/75 bg-white p-6 transition-colors duration-200 hover:border-brand-400/90 sm:p-7 lg:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-3xl font-extrabold leading-none tracking-tight tabular-nums text-brand-600">
                  {number}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-700"
                >
                  <Icon size={18} strokeWidth={2} />
                </span>
              </div>

              <div aria-hidden="true" className="my-5 h-px w-full bg-brand-100" />

              <h3 className="text-lg font-bold tracking-tight text-ink-800">{title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-neutral-600">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default memo(CorporatePhilosophy);