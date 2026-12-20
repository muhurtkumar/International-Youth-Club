import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight, Star, CalendarDays, Car, Phone, ArrowUpRight, Tag } from "lucide-react";
import { tripFilters, trips } from "../data/trips";

const PHONE = "+917827956046";
const inr = (n) => "₹" + n.toLocaleString("en-IN");

function TripCard({ trip }) {
  const [i, setI] = useState(0);
  const n = trip.images.length;
  const d = new Date(trip.date + "T00:00:00");
  const save = trip.oldPrice ? trip.oldPrice - trip.price : 0;
  const step = (dir) => (e) => { e.preventDefault(); setI((i + dir + n) % n); };

  return (
    <article className="group w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
      <div className="relative aspect-[4/4.6] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900">
        <img key={trip.images[i]} src={trip.images[i]} alt={trip.title} loading="lazy"
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 rounded-2xl bg-white px-3.5 py-2 text-center shadow-md">
          <div className="text-2xl font-bold leading-none text-neutral-900">{d.getDate()}</div>
          <div className="mt-1 text-sm font-semibold uppercase leading-none text-brand-600">
            {d.toLocaleDateString("en-GB", { month: "short" })}
          </div>
        </div>

        {save > 0 && (
          <div className="absolute right-0 top-3 flex items-center gap-1.5 rounded-l-md bg-gradient-to-r from-red-600 to-brand-500 px-3 py-1.5 text-xs font-semibold text-white sm:text-sm">
            <Tag size={14} /> Save {inr(save)}
          </div>
        )}

        {n > 1 && (
          <>
            <button onClick={step(-1)} aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100">
              <ChevronLeft size={20} />
            </button>
            <button onClick={step(1)} aria-label="Next photo"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100">
              <ChevronRight size={20} />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {trip.images.map((_, k) => (
                <span key={k} className={`h-1.5 rounded-full bg-white transition-all ${k === i ? "w-5" : "w-1.5 opacity-60"}`} />
              ))}
            </div>
          </>
        )}
      </div>

      <h3 className="mt-4 line-clamp-2 min-h-[3.3rem] text-lg font-medium leading-snug text-neutral-900">{trip.title}</h3>

      <div className="mt-3 flex items-center justify-between gap-2 text-sm text-neutral-700">
        <span className="flex items-center gap-1.5">
          {trip.isNew
            ? <><Star size={18} className="fill-yellow-400 text-yellow-400" /> <b>New</b></>
            : <><Star size={18} className="fill-yellow-400 text-yellow-400" /> <b>{trip.rating}</b> <span className="text-neutral-500">({trip.reviews})</span></>}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays size={17} />
          {d.getDate()} {d.toLocaleDateString("en-GB", { month: "short" })}
          {trip.moreDates > 0 && <span className="text-xs text-neutral-500">(+{trip.moreDates})</span>}
        </span>
        <span className="flex items-center gap-1.5"><Car size={17} /> {trip.days} days</span>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-neutral-900">{inr(trip.price)}</span>
            {trip.oldPrice && <span className="text-xs text-neutral-400 line-through">{inr(trip.oldPrice)}</span>}
          </div>
          <p className="mt-0.5 text-xs text-neutral-600">{trip.tax}</p>
        </div>
        <div className="flex items-center gap-2">
          <a href={`tel:${PHONE}`} aria-label={`Call about ${trip.title}`}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-neutral-900 text-neutral-900 transition hover:bg-neutral-900 hover:text-white">
            <Phone size={18} />
          </a>
          <a href={`/trips/${trip.slug}`}
            className="flex h-11 items-center gap-2 rounded-full bg-neutral-900 px-5 text-[15px] font-semibold text-white transition hover:bg-brand-700">
            <ArrowUpRight size={17} /> Details
          </a>
        </div>
      </div>
    </article>
  );
}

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