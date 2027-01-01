import { Gift, Mail, Star } from "lucide-react";
import { giftCardSteps } from "../../data/giftCardsData";

const ICONS = {
  gift: Gift,
  mail: Mail,
  star: Star,
};

export default function HowItWorks() {
  return (
    <section className="bg-[#141414] text-white">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <p className="text-xs font-medium text-neutral-400">No guesswork</p>
        <h2
          className="mt-2 font-extrabold tracking-tight text-white"
          style={{ fontSize: "clamp(1.75rem, 3vw, 2.35rem)" }}
        >
          How We Bring Your Gift Card to Life
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:max-w-[1060px]">
          {giftCardSteps.map((step) => {
            const Icon = ICONS[step.icon] || Gift;
            return (
              <div
                key={step.number}
                className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold text-white tabular-nums">
                    {step.number}
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-neutral-200">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-6 text-base font-bold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
