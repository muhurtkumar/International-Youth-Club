import { memo } from "react";
import { ArrowRight } from "lucide-react";

const PLAYBOOK_STEPS = [
  {
    number: "01",
    title: "Briefing & Alignment",
    description:
      "We decode objectives, budgets, headcounts, DEI needs, and risk appetite with HR + leadership on a discovery sprint.",
    deliverable: "Benchmark deck and ops pod within 48 hours.",
  },
  {
    number: "02",
    title: "Design Lab",
    description:
      "Our creators craft experience arcs, destination shortlists, and curated modules — with finance-ready quotations that stay transparent.",
    deliverable: "Interactive itinerary prototypes with brand storytelling options.",
  },
  {
    number: "03",
    title: "Pre-trip Choreography",
    description:
      "Stakeholder comms, swag, pre-reads, and cohort mapping handled end-to-end so participants arrive primed and excited.",
    deliverable: "Dedicated concierge, and travel desk.",
  },
  {
    number: "04",
    title: "On-ground Showtime",
    description:
      "Our crew becomes your crew — facilitating sessions, capturing content, managing every micro-moment until wrap + feedback.",
    deliverable: "Post-trip insights and highlight reels within 72 hours.",
  },
];

function CorporatePlaybook() {
  return (
    <section
      aria-labelledby="corporate-playbook-heading"
      className="border-t border-brand-100 bg-brand-50/55 py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Sticky headline, intro & green CTA */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
              <span aria-hidden="true" className="h-px w-8 bg-brand-600" />
              <span>Methodology</span>
            </div>

            <h2
              id="corporate-playbook-heading"
              className="mt-3 font-extrabold leading-[1.08] tracking-tight text-ink-800 [text-wrap:balance]"
              style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.5rem)" }}
            >
              The Execution <span className="block text-brand-600">Playbook</span>
            </h2>

            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-neutral-600">
              A rigorous four-part process that ensures absolute alignment across HR, Finance,
              and Management from discovery to execution.
            </p>

            <a
              href="/contact-us"
              className="group mt-6 inline-flex min-h-[44px] w-fit items-center gap-2 whitespace-nowrap rounded-md border border-brand-600 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-700 transition-colors duration-150 hover:bg-brand-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-50"
            >
              <span>Initiate Briefing</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Right column: Compact 4-step list with subtle dividers */}
          <ol className="divide-y divide-brand-200/75 rounded-2xl border border-brand-200/80 bg-white px-5 sm:px-7 lg:col-span-8">
            {PLAYBOOK_STEPS.map(({ number, title, description, deliverable }) => (
              <li key={number} className="flex items-start gap-4 py-5 sm:gap-5 sm:py-6">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-200/80 bg-brand-50 text-xs font-bold tabular-nums text-brand-700">
                  {number}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[16px] font-bold leading-snug tracking-tight text-ink-800 sm:text-[17px]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-neutral-600">
                    {description}
                  </p>
                  <p className="mt-2 text-xs font-medium text-brand-700">{deliverable}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default memo(CorporatePlaybook);