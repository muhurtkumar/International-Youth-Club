import { AlertTriangle, CalendarDays, Check } from "lucide-react";

export default function PaymentSecurity() {
  const securityPoints = [
    "For secure transactions, please make payments exclusively to the official bank details listed on our website.",
    "Payments made to any other account will not be our responsibility, and we cannot compensate for any losses incurred from such transactions.",
  ];

  const paymentTerms = [
    "Flight ticket issuance requires full airfare payment.",
    "Non-refundable services must be paid in full during booking.",
    "Payment schedules may vary based on events, peak seasons, etc.",
    "Please contact your assigned Sales Executive for exact payment schedule.",
    "Do check our Cancellation Policy, Privacy Policy and Disclaimer on our website for related details.",
  ];

  return (
    <section className="w-full border-b border-neutral-200 bg-white">
      <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-8 md:grid-cols-[1.15fr_1fr] md:gap-8 lg:gap-12">

          {/* Important Security Notice */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#191919] text-white">
                <AlertTriangle size={17} strokeWidth={1.8} />
              </div>

              <h2 className="text-sm font-bold text-ink-800 sm:text-base">
                Important Security Notice
              </h2>
            </div>

            <ul className="mt-6 space-y-4">
              {securityPoints.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-[10px] leading-relaxed text-neutral-600 sm:text-[11px] lg:text-xs"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-800" />
                  {point}
                </li>
              ))}

              <li className="flex items-start gap-3 text-[10px] leading-relaxed text-neutral-600 sm:text-[11px] lg:text-xs">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-800" />
                <span>
                  For any questions or concerns, please contact us at{" "}
                  <a
                    href="tel:+918595376720"
                    className="cursor-pointer font-semibold text-brand-600 hover:underline"
                  >
                    +91 8595376720
                  </a>.
                </span>
              </li>
            </ul>
          </div>

          {/* Vertical Divider */}
          <div className="hidden md:block absolute" />

          {/* Payment Terms & Conditions */}
          <div className="border-t border-neutral-200 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-8 lg:pl-12">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#191919] text-white">
                <CalendarDays size={17} strokeWidth={1.8} />
              </div>

              <h2 className="text-sm font-bold text-ink-800 sm:text-base">
                Payment Terms & Conditions
              </h2>
            </div>

            <ul className="mt-6 space-y-4">
              {paymentTerms.map((term, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-[10px] leading-relaxed text-neutral-600 sm:text-[11px] lg:text-xs"
                >
                  <Check
                    size={15}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-brand-500"
                  />
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}