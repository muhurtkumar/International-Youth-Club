import { memo, useState } from "react";
import { ChevronLeft, ChevronRight, Star, CalendarDays, Car, Phone, ArrowUpRight, Tag, Compass } from "lucide-react";

const PHONE = "+917827956046";
const formatInr = (n) => "₹" + n.toLocaleString("en-IN");

function TripCard({ trip }) {
  const [i, setI] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState(() => new Set());
  const n = trip.images.length;
  const activeSrc = trip.images[i];
  const hasImageError = failedSrcs.has(activeSrc);
  const d = new Date(trip.date + "T00:00:00");
  const save = trip.oldPrice ? trip.oldPrice - trip.price : 0;
  const showSaveRibbon = save > 0 && trip.showSaveBadge !== false;

  const step = (dir) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    setI((prev) => (prev + dir + n) % n);
  };

  const handleImageError = () => {
    setFailedSrcs((prev) => {
      if (prev.has(activeSrc)) return prev;
      const next = new Set(prev);
      next.add(activeSrc);
      return next;
    });
  };

  return (
    <article className="group w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
      <div className="relative aspect-[4/4.6] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-900">
        {!hasImageError ? (
          <img
            key={activeSrc}
            src={activeSrc}
            alt={trip.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white/90">
            <Compass size={32} className="mb-2 text-brand-200" aria-hidden="true" />
            <p className="text-sm font-medium leading-snug">{trip.destination || trip.title}</p>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 rounded-2xl bg-white px-3.5 py-2 text-center shadow-md tabular-nums">
          <div className="text-2xl font-bold leading-none text-neutral-900">{d.getDate()}</div>
          <div className="mt-1 text-sm font-semibold uppercase leading-none text-brand-600">
            {d.toLocaleDateString("en-GB", { month: "short" })}
          </div>
        </div>

        {showSaveRibbon && (
          <div className="absolute right-0 top-3 flex items-center gap-1.5 rounded-l-md bg-gradient-to-r from-brand-700 to-brand-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm sm:text-sm tabular-nums">
            <Tag size={14} aria-hidden="true" /> Save {formatInr(save)}
          </div>
        )}

        {n > 1 && (
          <>
            <button
              type="button"
              onClick={step(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={step(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronRight size={20} />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5" aria-label="Slide indicators">
              {trip.images.map((_, k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={`View photo ${k + 1}`}
                  className={`h-1.5 rounded-full bg-white transition-all ${k === i ? "w-5" : "w-1.5 opacity-60 hover:opacity-90"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <h3 className="mt-4 line-clamp-2 min-h-[3.3rem] text-lg font-medium leading-snug text-neutral-900">
        {trip.title}
      </h3>

      <div className="mt-3 flex items-center justify-between gap-2 text-sm text-neutral-700 tabular-nums">
        <span className="flex items-center gap-1.5">
          {trip.isNew ? (
            <>
              <Star size={18} className="fill-yellow-400 text-yellow-400" aria-hidden="true" /> <b>New</b>
            </>
          ) : (
            <>
              <Star size={18} className="fill-yellow-400 text-yellow-400" aria-hidden="true" /> <b>{trip.rating}</b>{" "}
              <span className="text-neutral-500">({trip.reviews})</span>
            </>
          )}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays size={17} aria-hidden="true" />
          {d.getDate()} {d.toLocaleDateString("en-GB", { month: "short" })}
          {trip.moreDates > 0 && <span className="text-xs text-neutral-500">(+{trip.moreDates})</span>}
        </span>
        <span className="flex items-center gap-1.5">
          <Car size={17} aria-hidden="true" /> {trip.days} days
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-2xl font-bold text-neutral-900">{formatInr(trip.price)}</span>
            {trip.oldPrice && (
              <span className="text-xs text-neutral-400 line-through">{formatInr(trip.oldPrice)}</span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-neutral-600">{trip.tax}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${PHONE}`}
            aria-label={`Call about ${trip.title}`}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-neutral-900 text-neutral-900 transition hover:bg-neutral-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <Phone size={18} />
          </a>
          <a
            href={`/trips/${trip.slug}`}
            className="flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-neutral-900 px-5 text-[15px] font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <ArrowUpRight size={17} aria-hidden="true" /> Details
          </a>
        </div>
      </div>
    </article>
  );
}

export default memo(TripCard);
