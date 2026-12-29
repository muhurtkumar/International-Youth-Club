import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SaleTripCard from "./SaleTripCard";

export default function SaleTripCarousel({ section }) {
  const scrollRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);
  const [maxDot, setMaxDot] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const firstCard = el.firstElementChild;
    const stepSize = firstCard ? firstCard.getBoundingClientRect().width + 24 : el.clientWidth;

    const totalSteps = maxScroll > 4 ? Math.max(1, Math.round(maxScroll / stepSize)) : 0;
    setMaxDot(totalSteps);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    setActiveDot(totalSteps > 0 ? Math.min(totalSteps, Math.round(el.scrollLeft / stepSize)) : 0);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState, section.trips.length]);

  const scrollByCards = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const stepSize = firstCard ? firstCard.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: dir * stepSize, behavior: "smooth" });
  };

  const scrollToDot = (idx) => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const stepSize = firstCard ? firstCard.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollTo({ left: idx * stepSize, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-[1320px] px-4 pt-14 sm:px-6 sm:pt-16 lg:px-8">
      <div className="mb-6">
        <h2
          className="font-bold tracking-tight text-neutral-950"
          style={{ fontSize: "clamp(1.65rem, 2.8vw, 2.25rem)" }}
        >
          {section.title}
        </h2>
        <p className="mt-1.5 text-[15px] text-neutral-600 sm:text-base">{section.subtitle}</p>
      </div>

      {/* Horizontal snap track showing 3 cards on desktop */}
      <div
        ref={scrollRef}
        onScroll={updateScrollState}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
      >
        {section.trips.map((trip) => (
          <div
            key={trip.slug}
            className="w-[86%] shrink-0 snap-start sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
          >
            <SaleTripCard trip={trip} />
          </div>
        ))}
      </div>

      {/* Pagination dots & Previous / Next controls */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5" aria-label={`${section.title} slides`}>
          {maxDot > 0 &&
            Array.from({ length: maxDot + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToDot(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === activeDot ? "true" : undefined}
                className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-colors ${
                  idx === activeDot ? "bg-sky-400" : "bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            ))}
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => scrollByCards(-1)}
            className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
              canPrev
                ? "cursor-pointer text-neutral-800 hover:text-neutral-950"
                : "cursor-not-allowed text-neutral-300"
            }`}
          >
            <ChevronLeft size={16} aria-hidden="true" />
            Previous
          </button>

          <button
            type="button"
            disabled={!canNext}
            onClick={() => scrollByCards(1)}
            className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
              canNext
                ? "cursor-pointer text-neutral-800 hover:text-neutral-950"
                : "cursor-not-allowed text-neutral-300"
            }`}
          >
            Next
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
