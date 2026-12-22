import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const navItems = [
  { id: "refund-policy", label: "Refund Policy" },
  { id: "cancellation-fees", label: "Cancellation Fees" },
  { id: "weather-restrictions", label: "Weather & Restrictions" },
  { id: "rescheduling-policy", label: "Rescheduling Policy" },
];

const feeSchedule = [
  {
    window: "More than 30 days before the start date",
    fee: "50% of trip cost",
  },
  {
    window: "15–30 days before the start date",
    fee: "75% of trip cost",
  },
  {
    window: "0–15 days before the start date",
    fee: "100% of trip cost",
  },
];

export default function Cancellation() {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <main className="bg-white text-neutral-900">
      {/* Subtle header band */}
      <header className="border-b border-neutral-200/80 bg-neutral-50/80">
        <div className="mx-auto max-w-[1160px] px-5 pb-12 pt-8 sm:px-8 sm:pb-14 sm:pt-10 lg:px-10 lg:pb-16 lg:pt-12">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back
          </button>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
            Terms &amp; Info
          </p>
          <h1
            className="mt-2 font-extrabold leading-[1.08] tracking-tight text-neutral-950"
            style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.25rem)" }}
          >
            Cancellation Policy
          </h1>
          <p className="mt-3 text-sm text-neutral-500">Last updated: July 2024</p>
        </div>
      </header>

      {/* Main editorial layout */}
      <section className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[230px_1fr] lg:gap-20">
          {/* Quiet sticky section index on desktop */}
          <aside className="hidden lg:block">
            <nav aria-label="Cancellation policy sections" className="sticky top-28">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                On this page
              </p>
              <ul className="mt-4 space-y-3 border-l border-neutral-200 pl-4">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block text-[14px] leading-snug text-neutral-500 transition-colors hover:text-brand-700 focus-visible:text-brand-700 focus-visible:outline-none"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-neutral-200/80 pt-5">
                <p className="text-xs leading-relaxed text-neutral-500">
                  Need help with a cancellation or reschedule?
                </p>
                <Link
                  to="/contact-us"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors hover:text-brand-800"
                >
                  Contact us
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </aside>

          {/* Reading column */}
          <div className="max-w-[68ch]">
            {/* 01 Refund Policy */}
            <section id="refund-policy" className="scroll-mt-28">
              <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                <span className="shrink-0 tabular-nums text-brand-600">01</span>
                <span>Refund Policy</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                We understand that plans can change, but please be aware of our cancellation policy
                to avoid any misunderstandings.
              </p>
              <p className="mt-5 border-l-2 border-brand-600 bg-neutral-50 px-5 py-3.5 text-[14.5px] font-semibold leading-relaxed text-neutral-900 sm:text-[15px]">
                No refund shall be made with respect to the initial booking amount for any
                cancellations.
              </p>
            </section>

            {/* 02 Cancellation Fees */}
            <section
              id="cancellation-fees"
              className="mt-10 scroll-mt-28 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12"
            >
              <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                <span className="shrink-0 tabular-nums text-brand-600">02</span>
                <span>Cancellation Fees</span>
              </h2>

              <div className="mt-6 overflow-hidden rounded-xl border border-neutral-200/80">
                <table className="w-full border-collapse text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-neutral-200/80 bg-neutral-50/80">
                      <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
                        Notice Period
                      </th>
                      <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
                        Cancellation Fee
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200/70">
                    {feeSchedule.map((row) => (
                      <tr key={row.window} className="bg-white">
                        <td className="px-5 py-4 text-neutral-700">{row.window}</td>
                        <td className="whitespace-nowrap px-5 py-4 text-right font-semibold tabular-nums text-neutral-950">
                          {row.fee}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="mt-5 list-disc space-y-2 pl-5 text-[15px] leading-[1.72] text-neutral-600 marker:text-brand-600 sm:text-[15.5px]">
                <li>
                  If cancellations are made 30 days before the start date of the trip, 50% of the
                  trip cost will be charged as cancellation fees.
                </li>
                <li>
                  If cancellations are made 15–30 days before the start date of the trip, 75% of
                  the trip cost will be charged as cancellation fees.
                </li>
                <li>
                  If cancellations are made within 0–15 days before the start date of the trip,
                  100% of the trip cost will be charged as cancellation fees.
                </li>
              </ul>
            </section>

            {/* 03 Weather & Government Restrictions */}
            <section
              id="weather-restrictions"
              className="mt-10 scroll-mt-28 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12"
            >
              <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                <span className="shrink-0 tabular-nums text-brand-600">03</span>
                <span>Weather &amp; Government Restrictions</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                In the case of unforeseen weather conditions or government restrictions, certain
                activities may be canceled. In such cases, the operator will try their best to
                provide an alternate feasible activity. However, no refund will be provided for the
                same.
              </p>
            </section>

            {/* 04 Rescheduling Policy */}
            <section
              id="rescheduling-policy"
              className="mt-10 scroll-mt-28 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12"
            >
              <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                <span className="shrink-0 tabular-nums text-brand-600">04</span>
                <span>Rescheduling Policy</span>
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.74] text-neutral-600 marker:text-brand-600 sm:text-[16px]">
                <li>
                  If a rescheduling date request comes within 30 days from the trip date, the
                  booking amount can neither be adjusted to your next date nor refunded.
                </li>
                <li>
                  If a rescheduling date request comes prior to 30 days, it can be done without any
                  cancellation charges in the case of domestic trips.
                </li>
              </ul>
            </section>

            {/* Quiet closing link */}
            <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-neutral-200/80 pt-8 sm:flex-row sm:items-center">
              <p className="text-sm text-neutral-500">
                Have questions about a specific trip booking?
              </p>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 transition-colors hover:text-brand-700"
              >
                Get in touch
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
