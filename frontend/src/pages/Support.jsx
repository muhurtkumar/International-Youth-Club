import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const BRAND = "International Youth Club";
const CONTACT_EMAIL = "bookings@internationalyouthclub.org";
const PHONE_DISPLAY = "+91 78279 56046";
const PHONE_HREF = "tel:+917827956046";

const navItems = [
  { id: "commitment", label: "Customer Success Commitment" },
  { id: "escalation", label: "Escalation & Redressal" },
  { id: "how-to-file", label: "How to File a Complaint" },
  { id: "mechanism", label: "Grievance Mechanism" },
];

export default function Support() {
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
            Customer Success &amp; Support
          </h1>
          <p className="mt-3 text-sm text-neutral-500">Last updated: August 2026</p>
        </div>
      </header>

      {/* Main editorial layout */}
      <section className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[230px_1fr] lg:gap-20">
          {/* Quiet sticky section index on desktop */}
          <aside className="hidden lg:block">
            <nav aria-label="Support sections" className="sticky top-28">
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
                  Need direct assistance with a booking?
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
            {/* 01 Commitment */}
            <section id="commitment" className="scroll-mt-28">
              <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                <span className="shrink-0 tabular-nums text-brand-600">01</span>
                <span>{BRAND}&apos;s Customer Success Commitment</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                At {BRAND}, client satisfaction is central to how we operate. We have put in place
                a structured, multi-level grievance redressal process so that every concern —
                before, during, or after your trip — is acknowledged promptly and resolved fairly.
              </p>
            </section>

            {/* 02 Escalation & Final Redressal */}
            <section
              id="escalation"
              className="mt-10 scroll-mt-28 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12"
            >
              <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                <span className="shrink-0 tabular-nums text-brand-600">02</span>
                <span>Escalation and Final Redressal</span>
              </h2>

              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
                    Head of Grievance Redressal
                  </dt>
                  <dd className="mt-1.5 text-[15.5px] font-semibold text-neutral-950">
                    Grievance Redressal Desk
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
                    Resolution Timeline
                  </dt>
                  <dd className="mt-1.5 text-[15.5px] font-medium text-neutral-900">
                    Within 30 days of filing
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
                    Phone
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={PHONE_HREF}
                      className="text-[15.5px] font-medium text-neutral-900 tabular-nums transition-colors hover:text-brand-700"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
                    Email
                  </dt>
                  <dd className="mt-1.5 break-all">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-[15.5px] font-medium text-brand-700 underline decoration-brand-200 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
              </dl>
            </section>

            {/* 03 How to File a Complaint */}
            <section
              id="how-to-file"
              className="mt-10 scroll-mt-28 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12"
            >
              <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                <span className="shrink-0 tabular-nums text-brand-600">03</span>
                <span>How to File a Complaint</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                You may raise a grievance with us through any of the following channels:
              </p>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.72] text-neutral-600 marker:text-brand-600 sm:text-[16px]">
                <li>
                  <strong className="font-semibold text-neutral-900">Email</strong> — send details
                  of your complaint to the designated officer for the relevant stage at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-medium text-brand-700 underline decoration-brand-200 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-neutral-900">Helpline</strong> — call our
                  Grievance Officer on{" "}
                  <a
                    href={PHONE_HREF}
                    className="font-medium text-neutral-900 tabular-nums transition-colors hover:text-brand-700"
                  >
                    {PHONE_DISPLAY}
                  </a>{" "}
                  during business hours (Monday – Saturday, 11:00 AM – 7:00 PM).
                </li>
              </ul>
            </section>

            {/* 04 Grievance Redressal Mechanism */}
            <section
              id="mechanism"
              className="mt-10 scroll-mt-28 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12"
            >
              <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                <span className="shrink-0 tabular-nums text-brand-600">04</span>
                <span>Grievance Redressal Mechanism</span>
              </h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-[15.5px] leading-[1.74] text-neutral-600 marker:text-brand-600 sm:text-[16px]">
                <li>Every complaint is acknowledged within 48 hours of being received.</li>
                <li>
                  We aim to resolve all grievances within 15 days, and in no case will this exceed
                  the statutory period of 30 days.
                </li>
                <li>
                  Our escalation framework ensures that unresolved complaints are reviewed at a
                  senior level for timely redressal.
                </li>
                <li>
                  {BRAND} respects and upholds all consumer rights under the Consumer Protection
                  Act, 2019.
                </li>
              </ul>
            </section>

            {/* Quiet closing link */}
            <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-neutral-200/80 pt-8 sm:flex-row sm:items-center">
              <p className="text-sm text-neutral-500">
                Looking to reach our support team directly?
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
