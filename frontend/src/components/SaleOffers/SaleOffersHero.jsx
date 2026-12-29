import { ArrowDown, MessageCircle } from "lucide-react";
import { SALE_HERO_IMAGE, SALE_WHATSAPP_BASE } from "../../data/saleOffersData";

const EXPERT_WHATSAPP_URL = `${SALE_WHATSAPP_BASE}?text=${encodeURIComponent(
  "Hi International Youth Club! I'd like help choosing a package from your Exclusive Sale Offers."
)}`;

export default function SaleOffersHero() {
  const scrollToPackages = () => {
    const el = document.getElementById("sale-packages");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#101816] text-white">
      <img
        src={SALE_HERO_IMAGE}
        alt="Misty terraced mountain valleys under low morning clouds"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75"
      />

      <div className="relative mx-auto flex min-h-[340px] max-w-[1200px] flex-col items-center justify-center px-5 py-16 text-center sm:min-h-[400px] sm:px-8 sm:py-24 lg:min-h-[440px]">
        <h1
          className="text-balance font-extrabold leading-[1.08] tracking-tight text-white"
          style={{ fontSize: "clamp(2.25rem, 4.8vw, 3.85rem)" }}
        >
          Exclusive Sale Offers
        </h1>

        <p className="mt-4 max-w-2xl text-balance text-base font-normal leading-relaxed text-neutral-100 sm:text-lg md:text-xl">
          Save up to ₹20,000 on Handpicked Tour Packages — Limited Time Offers!
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={scrollToPackages}
            className="inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-white/75 bg-white/15 px-7 text-sm font-semibold text-white backdrop-blur-sm transition duration-150 hover:border-white hover:bg-white hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            Explore Packages
            <ArrowDown size={16} aria-hidden="true" />
          </button>

          <a
            href={EXPERT_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-6 text-sm font-semibold text-white transition duration-150 hover:text-brand-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            <MessageCircle size={16} aria-hidden="true" />
            Talk to a Travel Expert
          </a>
        </div>
      </div>
    </section>
  );
}
