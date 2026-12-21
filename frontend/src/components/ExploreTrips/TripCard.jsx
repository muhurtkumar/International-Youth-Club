import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, CalendarDays, Car, Phone, ArrowUpRight, Tag } from "lucide-react";

const PHONE = "+917827956046";

const inr = (n) => "₹" + n.toLocaleString("en-IN");

export default function TripCard({ trip, view = "grid" }) {
  const [imageIndex, setImageIndex] = useState(0);

  const images = trip.images || [];
  const imageCount = images.length;

  const date = new Date(trip.date + "T00:00:00");

  const save = trip.oldPrice
    ? trip.oldPrice - trip.price
    : 0;

  const changeImage = (direction) => {
    setImageIndex(
      (prev) => (prev + direction + imageCount) % imageCount
    );
  };

  return (
    <article
      className={`group min-w-0 ${
        view === "list"
          ? "flex flex-col gap-4 rounded-2xl border border-neutral-200 p-3 sm:flex-row"
          : "flex flex-col"
      }`}
    >
      {/* Trip Image */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 ${
          view === "list"
            ? "aspect-[4/3] w-full shrink-0 sm:w-[280px]"
            : "aspect-[4/3] w-full"
        }`}
      >
        {imageCount > 0 && (
          <img
            key={images[imageIndex]}
            src={images[imageIndex]}
            alt={trip.title}
            loading="lazy"
            decoding="async"
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
        )}

        <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />

        {/* Departure Date */}
        <div className="absolute left-3 top-3 rounded-2xl bg-white px-3.5 py-2 text-center shadow-md">
          <div className="text-2xl font-bold leading-none text-neutral-900">
            {date.getDate()}
          </div>

          <div className="mt-1 text-sm font-semibold uppercase leading-none text-brand-600">
            {date.toLocaleDateString("en-GB", { month: "short" })}
          </div>
        </div>

        {/* Discount Badge */}
        {save > 0 && (
          <div className="absolute right-0 top-3 flex items-center gap-1.5 rounded-l-md bg-gradient-to-r from-red-600 to-brand-500 px-3 py-1.5 text-xs font-semibold text-white sm:text-sm">
            <Tag size={14} />
            Save {inr(save)}
          </div>
        )}

        {/* Image Navigation */}
        {imageCount > 1 && (
          <>
            <button
              type="button"
              onClick={() => changeImage(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => changeImage(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/80 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100"
            >
              <ChevronRight size={20} />
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((_, index) => (
                <span
                  key={index}
                  className={`h-1.5 rounded-full bg-white transition-all ${
                    index === imageIndex
                      ? "w-5"
                      : "w-1.5 opacity-60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Trip Information */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Title */}
        <h3 className="mt-3 line-clamp-2 min-h-[3.3rem] text-lg font-medium leading-snug text-neutral-900">
          {trip.title}
        </h3>

        {/* Trip Metadata */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-neutral-700">
          <span className="flex items-center gap-1.5">
            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />

            {trip.isNew ? (
              <b>New</b>
            ) : (
              <>
                <b>{trip.rating}</b>
                <span className="text-neutral-500">
                  ({trip.reviews})
                </span>
              </>
            )}
          </span>

          <span className="flex items-center gap-1.5">
            <CalendarDays size={17} />

            {date.getDate()}{" "}
            {date.toLocaleDateString("en-GB", { month: "short" })}

            {trip.moreDates > 0 && (
              <span className="text-xs text-neutral-500">
                (+{trip.moreDates})
              </span>
            )}
          </span>

          <span className="flex items-center gap-1.5">
            <Car size={17} />
            {trip.days} days
          </span>
        </div>

        {/* Price and Actions */}
        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-neutral-900">
                {inr(trip.price)}
              </span>

              {trip.oldPrice && (
                <span className="text-xs text-neutral-400 line-through">
                  {inr(trip.oldPrice)}
                </span>
              )}
            </div>

            <p className="mt-0.5 text-xs text-neutral-600">
              {trip.tax}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${PHONE}`}
              aria-label={`Call about ${trip.title}`}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border-2 border-neutral-900 text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
            >
              <Phone size={18} />
            </a>

            <a
              href={`/trips/${trip.slug}`}
              className="flex h-11 cursor-pointer items-center gap-2 rounded-full bg-neutral-900 px-5 text-[15px] font-semibold text-white transition hover:bg-brand-700"
            >
              <ArrowUpRight size={17} />
              Details
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}