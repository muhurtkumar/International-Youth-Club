import { giftCardStats } from "../../data/giftCardsData";

export default function GiftCardsStats() {
  return (
    <section className="border-b border-neutral-100 bg-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-x-6 gap-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-4 lg:px-8">
        {giftCardStats.map((stat) => (
          <div key={stat.label}>
            <div className="text-3xl font-extrabold tracking-tight text-slate-950 tabular-nums sm:text-[2.25rem]">
              {stat.value}
            </div>
            <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
