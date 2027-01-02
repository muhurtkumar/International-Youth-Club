import { Check } from "lucide-react";
import { giftCardEssentials } from "../../data/giftCardsData";

export default function GiftCardEssentials() {
  return (
    <section className="border-t border-neutral-100 bg-white">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-0">
          <div className="lg:pr-12">
            <p className="text-xs font-medium text-neutral-500">House rules</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-[#0b1420]"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.35rem)" }}
            >
              Gift Card Essentials
            </h2>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-neutral-600 sm:text-base">
              Transparent terms so you and your recipients can focus on planning the getaway.
            </p>
          </div>

          <div className="lg:border-l lg:border-neutral-200/80 lg:pl-12">
            <ul className="space-y-4">
              {giftCardEssentials.map((rule) => (
                <li key={rule} className="flex items-start gap-3 text-[15px] leading-relaxed text-neutral-700">
                  <Check
                    size={17}
                    className="mt-1 shrink-0 text-[#2c972c]"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
