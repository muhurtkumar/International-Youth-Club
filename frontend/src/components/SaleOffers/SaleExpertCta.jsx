import { MessageCircle, ArrowRight } from "lucide-react";
import { SALE_WHATSAPP_BASE } from "../../data/saleOffersData";

const WHATSAPP_URL = `${SALE_WHATSAPP_BASE}?text=${encodeURIComponent(
  "Hi International Youth Club! I'd like to talk to a travel expert about your current sale offers."
)}`;

export default function SaleExpertCta() {
  return (
    <section className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#141414] px-7 py-10 text-white sm:flex-row sm:items-center sm:px-10 sm:py-12">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Need help picking your next batch?
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-300">
            Speak directly with an International Youth Club trip specialist for current seat
            availability, group discounts, and No-Cost EMI options.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-brand-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <a
            href="/contact-us"
            className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            Contact Us
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
