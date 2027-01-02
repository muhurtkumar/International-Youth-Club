import { Calendar, Users, Star, Gift } from "lucide-react";
import { giftCardUseCases } from "../../data/giftCardsData";

const ICONS = {
  calendar: Calendar,
  users: Users,
  star: Star,
  gift: Gift,
};

export default function GiftCardUseCases() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <p className="text-xs font-medium text-neutral-500">Use cases</p>
        <h2
          className="mt-2 font-extrabold tracking-tight text-[#0b1420]"
          style={{ fontSize: "clamp(1.75rem, 3vw, 2.35rem)" }}
        >
          When Our Travel Gift Cards{" "}
          <span className="text-[#2c972c]">Shine</span>
        </h2>
        <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-neutral-600 sm:text-base">
          Tailor the gesture to the relationship—whether you&apos;re rewarding a team, delighting
          a partner, or surprising someone special.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {giftCardUseCases.map((item) => {
            const Icon = ICONS[item.icon] || Gift;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-neutral-200/80 bg-white p-7 shadow-xs sm:p-8"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#0b1420] text-white">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-lg font-bold text-[#0b1420]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
