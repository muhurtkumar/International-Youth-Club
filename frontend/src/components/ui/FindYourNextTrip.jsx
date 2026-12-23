import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TripCard from "./TripCard";
import { tripFilters, trips } from "../../data/trips";

export default function FindYourNextTrip() {
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const scroller = useRef(null);

  const list = useMemo(() => trips.filter((t) =>
    filter === "all" ? true : filter === "under50k" ? t.price < 50000 : t.tags.includes(filter)), [filter]);

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const p = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(p);
    setPage(Math.min(p - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ left: 0 });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [filter, update]);

  const goTo = (p) => scroller.current?.scrollTo({ left: p * scroller.current.clientWidth, behavior: "smooth" });

  return (
    <section aria-labelledby="next-trip-title" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1600px]">
        <header className="text-center">
          <h2 id="next-trip-title" className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
            <span className="font-display font-semibold italic">Find Your</span> Next Trip
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-neutral-600 sm:text-lg">
            handpicked group trips across India and abroad, filtered the way you travel
          </p>
        </header>

        <div role="tablist" aria-label="Trip filters" className="no-scrollbar mt-10 flex gap-3 overflow-x-auto px-1 pb-2">
          {tripFilters.map((f) => (
            <button key={f.id} role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-[15px] font-medium transition ${
                filter === f.id ? "border-brand-500 bg-brand-50 text-brand-700" : "border-neutral-200 text-neutral-800 hover:border-brand-400"}`}>
              {f.emoji && <span className="mr-1.5">{f.emoji}</span>}{f.label}
            </button>
          ))}
          <a href="/upcoming" className="shrink-0 whitespace-nowrap rounded-full border border-neutral-200 px-5 py-2.5 text-[15px] font-medium text-neutral-800 transition hover:border-brand-400">
            All Upcoming
          </a>
        </div>

        {list.length === 0 ? (
          <p className="py-20 text-center text-neutral-500">No trips match this filter yet. Try another one.</p>
        ) : (
          <div ref={scroller} onScroll={update}
            className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2">
            {list.map((t) => <TripCard key={t.slug} trip={t} />)}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2" aria-label="Pages">
            {Array.from({ length: pages }).map((_, p) => (
              <button key={p} onClick={() => goTo(p)} aria-label={`Go to page ${p + 1}`}
                className={`h-2.5 rounded-full transition-all ${p === page ? "w-2.5 bg-brand-500" : "w-2.5 bg-neutral-300 hover:bg-neutral-400"}`} />
            ))}
          </div>
          <div className="flex items-center gap-6 pr-16 sm:pr-20">
            <button onClick={() => goTo(page - 1)} disabled={page === 0}
              className="flex items-center gap-1 font-medium text-neutral-900 disabled:text-neutral-400">
              <ChevronLeft size={18} /> Previous
            </button>
            <button onClick={() => goTo(page + 1)} disabled={page >= pages - 1}
              className="flex items-center gap-1 font-medium text-neutral-900 disabled:text-neutral-400">
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}