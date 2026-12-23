import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Exclusivity, Not Volume",
    description:
      "We don't accept everyone. We curate our travellers like we curate our experiences: with care, instinct, and intention. That's what makes our community feel like magic.",
  },
  {
    number: "02",
    title: "Escape the Ordinary",
    description:
      "From plans, pressure, and people who don't get it. Travel with a crew that actually vibes like you. We don't do touristy, we do immersive, raw, and real — jungles, bonfires, tuk-tuks, night markets, unplanned adventures.",
  },
  {
    number: "03",
    title: "Experiences That Change You",
    description:
      "This isn't tourism. This is evolution. Every trip is designed to spark something in you: confidence, connection, courage. We'll help you return as someone new.",
  },
  {
    number: "04",
    title: "Evolve on the Way",
    description:
      "You won't just see new places; you'll discover new parts of yourself. Learn to backpack, to wander without fear, to speak up, to slow down. You'll stop following the itinerary and start trusting your own.",
  },
  {
    number: "05",
    title: "You Come First, Always",
    description:
      "We go beyond itineraries. Want to extend your trip? Add on solo experiences? Celebrate your birthday mid-journey? Consider it done. You're not just a slot in a batch, you're the story we care about.",
  },
  {
    number: "06",
    title: "Find Your People",
    description:
      "Our community doesn't end at the airport. Join our Inner Circle, featured faces, secret popups, after-trip meets. Some joined solo. Some found soulmates. All found something they didn't know they needed.",
  },
  {
    number: "07",
    title: "Captains Who Actually Care",
    description:
      "They're not guides, they're your friends. They break the ice, hold space, and make sure no one feels left out. They notice the quiet ones, include everyone, and lead without ever making it feel like a tour.",
  },
];

export default function UnspokenAgreement() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = principles[activeIndex];
  const total = principles.length;

  const step = (delta) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  return (
    <section
      aria-labelledby="unspoken-agreement-title"
      className="bg-brand-50/50 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1600px]">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="unspoken-agreement-title"
            className="text-balance text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl"
          >
            Our{" "}
            <span className="font-display font-semibold italic text-brand-700">
              Unspoken Agreement
            </span>
          </h2>
          <p className="mt-3 text-base text-neutral-600 sm:text-lg">
            Not everyone gets in. And that&apos;s what makes it magical.
          </p>
        </header>

        {/* Clean interactive showcase: selector on left + solid typographic card on right */}
        <div className="mt-12 grid grid-cols-1 gap-6 rounded-3xl bg-white p-4 ring-1 ring-neutral-200/80 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-8">
          {/* Left clickable list of the 7 promises */}
          <div
            role="tablist"
            aria-label="Our unspoken agreement principles"
            className="flex flex-col justify-between divide-y divide-neutral-100 lg:col-span-5"
          >
            {principles.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:py-4 ${
                    isActive
                      ? "bg-brand-900 text-white"
                      : "text-neutral-800 hover:bg-brand-50 hover:text-brand-900"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        isActive ? "text-brand-400" : "text-brand-600"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="truncate text-[15px] font-semibold sm:text-base">
                      {item.title}
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-200 ${
                      isActive
                        ? "translate-x-0 text-brand-300 opacity-100"
                        : "-translate-x-1 text-neutral-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right clean solid editorial card (no image, no gradient) */}
          <div
            role="tabpanel"
            className="flex min-h-[340px] flex-col justify-between rounded-2xl border border-brand-200/80 bg-brand-50 p-7 sm:min-h-[420px] sm:p-10 lg:col-span-7 lg:p-12"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-[0.16em] text-brand-700 tabular-nums">
                {active.number} / 0{total}
              </p>
            </div>

            <div className="my-10">
              <h3 className="font-display text-3xl font-semibold italic leading-tight text-brand-900 sm:text-4xl lg:text-[2.75rem]">
                {active.title}
              </h3>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-700 sm:text-lg">
                {active.description}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-brand-200/70 pt-5">
              <div className="flex items-center gap-1.5" aria-label="Principle progress">
                {principles.map((p, idx) => (
                  <button
                    key={p.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View principle ${idx + 1}: ${p.title}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-6 bg-brand-700"
                        : "w-1.5 bg-brand-200 hover:bg-brand-400"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous principle"
                  className="grid h-10 w-10 place-items-center rounded-full border border-brand-200 bg-white text-brand-900 transition hover:border-brand-900 hover:bg-brand-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next principle"
                  className="grid h-10 w-10 place-items-center rounded-full border border-brand-200 bg-white text-brand-900 transition hover:border-brand-900 hover:bg-brand-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
