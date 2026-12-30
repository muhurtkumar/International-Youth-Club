import { giftCardStats } from "../../data/giftCardsData";

export default function GiftCardsStats() {
  return (
    <section className="border-b border-neutral-100 bg-white">
      <div className="mx-auto grid max-w-[1380px] grid-cols-2 gap-x-8 gap-y-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-4 lg:px-10">
        {giftCardStats.map((stat) => (
          <div key={stat.label}>
            <div className="text-[2rem] font-extrabold leading-none tracking-tight text-[#0b1420] tabular-nums sm:text-[2.65rem] lg:text-[2.9rem]">
              {stat.value}
            </div>
            <p className="mt-2.5 text-[13px] font-normal text-slate-600 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
