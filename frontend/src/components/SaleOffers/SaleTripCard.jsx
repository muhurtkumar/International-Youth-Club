import { memo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  CalendarDays,
  Car,
  Phone,
  ArrowUpRight,
  Tag,
  Compass,
} from "lucide-react";
import { SALE_PHONE_HREF } from "../../data/saleOffersData";

const formatInr = (n) => "₹" + n.toLocaleString("en-IN");

function SaleTripCard({ trip }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState(() => new Set());
  const images = trip.images || [];
  const totalImages = images.length;
  const activeSrc = images[imgIdx];
  const hasError = !activeSrc || failedSrcs.has(activeSrc);

  const dateObj = trip.date ? new Date(trip.date + "T00:00:00") : null;
  const save = trip.oldPrice ? trip.oldPrice - trip.price : 0;

  const stepImage = (dir) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((prev) => (prev + dir + totalImages) % totalImages);
  };

  const handleImageError = () => {
    if (!activeSrc) return;
    setFailedSrcs((prev) => {
      if (prev.has(activeSrc)) return prev;
      const next = new Set(prev);
      next.add(activeSrc);
      return next;
    });
  };

  return (
    <article className="group flex h-full flex-col">
      {/* Image frame */}
      <div className="relative aspect-[4/3.65] w-full overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 to-neutral-900">
        {!hasError ? (
          <img
            key={activeSrc}
            src={activeSrc}
            alt={trip.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white/90">
            <Compass size={32} className="mb-2 text-brand-200" aria-hidden="true" />
            <p className="text-sm font-medium leading-snug">{trip.destination || trip.title}</p>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
        />

        {/* Top-left departure date badge */}
        {dateObj && (
          <div className="absolute left-3 top-3 rounded-2xl bg-white px-3.5 py-2 text-center shadow-md tabular-nums">
            <div className="text-2xl font-bold leading-none text-neutral-950">
              {String(dateObj.getDate()).padStart(2, "0")}
            </div>
            <div className="mt-1 text-xs font-bold uppercase leading-none text-sky-600">
              {dateObj.toLocaleDateString("en-GB", { month: "short" })}
            </div>
          </div>
        )}

        {/* Top-right save & early bird badges */}
        {save > 0 && (
          <div className="absolute right-0 top-3 flex flex-col items-end gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-l-md bg-gradient-to-r from-rose-600 to-sky-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm tabular-nums sm:text-[13px]">
              <Tag size={13} aria-hidden="true" />
              Save {formatInr(save)}
            </span>

            {trip.earlyBird && (
              <span className="rounded-l-md bg-amber-100 px-3 py-1 text-xs font-semibold text-neutral-900 shadow-sm">
                Early Bird Saving
              </span>
            )}
          </div>
        )}

        {/* Multi-image controls */}
        {totalImages > 1 && (
          <>
            <button
              type="button"
              onClick={stepImage(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur-xs transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={stepImage(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur-xs transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              <ChevronRight size={18} />
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setImgIdx(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`h-1.5 cursor-pointer rounded-full bg-white transition-all ${
                    idx === imgIdx ? "w-5" : "w-1.5 opacity-60 hover:opacity-90"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Title */}
      <h3 className="mt-4 line-clamp-2 min-h-[3.1rem] text-[17px] font-medium leading-snug text-neutral-900 sm:text-lg">
        {trip.title}
      </h3>

      {/* Metadata row */}
      <div className="mt-2.5 flex items-center justify-between gap-2 text-sm text-neutral-700 tabular-nums">
        <span className="inline-flex items-center gap-1.5">
          <Star size={16} className="fill-amber-400 text-amber-400" aria-hidden="true" />
          <b className="text-neutral-900">{trip.rating}</b>
          <span className="text-neutral-500">({trip.reviews})</span>
        </span>

        <span className="inline-flex items-center gap-1.5">
          <CalendarDays size={16} aria-hidden="true" />
          {dateObj ? (
            <>
              {dateObj.getDate()} {dateObj.toLocaleDateString("en-GB", { month: "short" })}
              {trip.moreDates > 0 && (
                <span className="text-xs text-neutral-500">(+{trip.moreDates})</span>
              )}
            </>
          ) : (
            <span>Request</span>
          )}
        </span>

        <span className="inline-flex items-center gap-1.5">
          <Car size={16} aria-hidden="true" />
          {trip.days} days
        </span>
      </div>

      {/* Price & actions */}
      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[22px] font-bold text-neutral-950">
              {formatInr(trip.price)}
            </span>
            {trip.oldPrice && (
              <span className="text-xs text-neutral-400 line-through">
                {formatInr(trip.oldPrice)}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-neutral-600">{trip.tax}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={SALE_PHONE_HREF}
            aria-label={`Call about ${trip.title}`}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-neutral-900 text-neutral-900 transition hover:bg-neutral-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <Phone size={18} />
          </a>
          <a
            href={`/trips/${trip.slug}`}
            className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-neutral-900 px-5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <ArrowUpRight size={17} aria-hidden="true" />
            Details
          </a>
        </div>
      </div>
    </article>
  );
}

export default memo(SaleTripCard);
