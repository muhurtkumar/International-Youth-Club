import { useState } from "react";
import { ArrowUpRight, CheckCircle2, FileCheck2, BadgeCheck, Route } from "lucide-react";

const visaDestinations = [
  {
    id: "japan",
    name: "Japan",
    visaType: "Tourist Sticker / e-Visa",
    turnaround: "5–7 working days",
    items: [
      {
        label: "Document checklist",
        detail: "6-month bank statements, cover letter, itinerary & photo specs.",
        icon: FileCheck2,
      },
      {
        label: "Expert review",
        detail: "Specialists verify financial proofs and travel dates before filing.",
        icon: BadgeCheck,
      },
      {
        label: "Track it live",
        detail: "Embassy submission, processing & dispatch updates in one place.",
        icon: Route,
      },
    ],
  },
  {
    id: "thailand",
    name: "Thailand",
    visaType: "Tourist e-Visa",
    turnaround: "3–5 working days",
    items: [
      {
        label: "Document checklist",
        detail: "Passport scan, confirmed stays, return flights & photo check.",
        icon: FileCheck2,
      },
      {
        label: "Expert review",
        detail: "Every form field double-checked to avoid avoidable rejections.",
        icon: BadgeCheck,
      },
      {
        label: "Track it live",
        detail: "Real-time status alerts straight through to e-Visa delivery.",
        icon: Route,
      },
    ],
  },
  {
    id: "vietnam",
    name: "Vietnam",
    visaType: "Single-Entry e-Visa",
    turnaround: "3–4 working days",
    items: [
      {
        label: "Document checklist",
        detail: "Clear passport bio page, portrait photo & entry-port selection.",
        icon: FileCheck2,
      },
      {
        label: "Expert review",
        detail: "Exact name, passport number & travel window verified by our team.",
        icon: BadgeCheck,
      },
      {
        label: "Track it live",
        detail: "Follow approval progress until your printable PDF lands.",
        icon: Route,
      },
    ],
  },
  {
    id: "schengen",
    name: "Schengen",
    visaType: "Short-Stay Tourist Visa",
    turnaround: "10–15 working days",
    items: [
      {
        label: "Document checklist",
        detail: "Travel insurance, NOC, cover letter & day-wise route sheet.",
        icon: FileCheck2,
      },
      {
        label: "Expert review",
        detail: "Complete file audit before your visa centre appointment.",
        icon: BadgeCheck,
      },
      {
        label: "Track it live",
        detail: "Appointment milestones & passport-ready alerts online.",
        icon: Route,
      },
    ],
  },
];

const moreRoutes = ["Bhutan", "Russia", "Bali", "Sri Lanka", "Kazakhstan"];

export default function VisaAssistance() {
  const [selectedId, setSelectedId] = useState("japan");
  const active = visaDestinations.find((d) => d.id === selectedId) || visaDestinations[0];

  return (
    <section
      aria-labelledby="visa-assistance-title"
      className="bg-white px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-neutral-200/80 bg-white lg:grid-cols-12 lg:items-stretch">
          {/* Left editorial forest-green showcase */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-brand-900 px-6 py-10 text-white sm:px-10 sm:py-14 lg:col-span-6 lg:px-12 lg:py-16">
            <svg
              aria-hidden="true"
              viewBox="0 0 600 480"
              className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[560px] opacity-[0.09]"
              fill="none"
            >
              <circle cx="320" cy="220" r="190" stroke="#dcfce7" strokeWidth="1.2" />
              <circle cx="320" cy="220" r="140" stroke="#dcfce7" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="320" cy="220" r="90" stroke="#dcfce7" strokeWidth="1" />
              <ellipse cx="320" cy="220" rx="190" ry="72" stroke="#dcfce7" strokeWidth="1" />
              <ellipse cx="320" cy="220" rx="72" ry="190" stroke="#dcfce7" strokeWidth="1" />
              <path d="M160 280 Q290 120 450 175" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />
              <circle cx="160" cy="280" r="4" fill="#4ade80" />
              <circle cx="450" cy="175" r="4" fill="#4ade80" />
            </svg>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(34,197,94,0.2),transparent_55%)]"
            />

            <div className="relative">
              <p className="text-xs font-semibold tracking-[0.18em] text-brand-400">
                Visa assistance
              </p>

              <h2
                id="visa-assistance-title"
                className="mt-4 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
              >
                Got the trip sorted?
                <span className="mt-1 block font-display font-semibold italic text-brand-200">
                  Let&apos;s sort the visa.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-brand-50/85 sm:text-base">
                Apply for your tourist visa online through our visa partner — guided forms, a
                destination-specific checklist, and specialists reviewing your file before it goes
                in.
              </p>
            </div>

            <div className="relative mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="/visa-assistance"
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 text-[15px] font-semibold text-brand-900 transition duration-200 hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
              >
                Apply for your visa
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <span className="text-xs text-brand-100/75 sm:text-sm">
                Guided online partner portal
              </span>
            </div>
          </div>

          {/* Right interactive destination visa desk */}
          <div className="flex flex-col justify-between bg-brand-50/50 px-6 py-8 sm:px-10 sm:py-10 lg:col-span-6 lg:px-12 lg:py-12">
            <div>
              {/* Destination switcher tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-neutral-600">
                  Preview what&apos;s included
                </p>
                <div
                  role="tablist"
                  aria-label="Preview visa destination"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-white p-1 ring-1 ring-neutral-200/80"
                >
                  {visaDestinations.map((dest) => {
                    const isActive = dest.id === selectedId;
                    return (
                      <button
                        key={dest.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedId(dest.id)}
                        className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:text-sm ${
                          isActive
                            ? "bg-brand-900 text-white"
                            : "text-neutral-600 hover:bg-brand-50 hover:text-brand-800"
                        }`}
                      >
                        {dest.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Single crisp visa preview card */}
              <div
                role="tabpanel"
                className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200/70 sm:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-neutral-200 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 sm:text-2xl">
                      {active.name} Visa
                    </h3>
                    <p className="mt-0.5 text-sm text-neutral-500">{active.visaType}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500">
                      Typical time
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-brand-700 tabular-nums">
                      {active.turnaround}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-4">
                  {active.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.label} className="flex items-start gap-3.5">
                        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                          <Icon size={16} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-neutral-900">{item.label}</p>
                          <p className="mt-0.5 text-sm leading-snug text-neutral-600">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-700">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    End-to-end specialist support
                  </span>
                  <a
                    href={`/visa-assistance?destination=${active.id}`}
                    className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-neutral-900 transition hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    Start {active.name} visa
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs text-neutral-500">
              Also available for {moreRoutes.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
