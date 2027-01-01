import { useMemo } from "react";
import {
  Download,
  Star,
  Sparkles,
  CalendarDays,
  MapPin,
} from "lucide-react";

const inr = (amount) => "₹" + amount.toLocaleString("en-IN");

export default function TripDetailsHero({ trip }) {
  const tripDates = useMemo(() => {
    if (!trip?.date || !trip?.days) return null;

    const startDate = new Date(`${trip.date}T00:00:00`);
    const endDate = new Date(startDate);

    endDate.setDate(startDate.getDate() + trip.days - 1);

    const formatDate = (date) =>
      date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      });

    return {
      start: formatDate(startDate),
      end: formatDate(endDate),
      year: endDate.getFullYear(),
    };
  }, [trip?.date, trip?.days]);

  if (!trip) return null;

  const isInternational = trip.tags?.includes("international");

  const destination =
    trip.country ||
    trip.destination ||
    (isInternational ? "International" : "India");

  const discount = trip.oldPrice
    ? Math.round(((trip.oldPrice - trip.price) / trip.oldPrice) * 100)
    : 0;

  const backgroundImage = trip.images?.[0];

  return (
    <section className="relative isolate flex w-full items-start overflow-hidden bg-[#191919] text-white">
      {/* Background Image */}
      {backgroundImage && (
        <img
          src={backgroundImage}
          alt={trip.title}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/65 to-black/20" />

      <div className="mx-auto w-full max-w-[1800px] px-5 pb-8 pt-6 sm:px-8 sm:pb-10 lg:px-10 lg:pb-12">
        {/* Download PDF */}
        {trip.pdfUrl && (
          <a
            href={trip.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <Download size={16} />
            Download PDF
          </a>
        )}

        {/* Trip Category */}
        <p className="text-[11px] font-bold tracking-[0.18em] text-brand-400 sm:text-xs">
          {isInternational ? "INTERNATIONAL" : "INDIA"} GROUP TRIP
        </p>

        {/* Trip Title */}
        <h1 className="mt-4 max-w-[1000px] text-2xl leading-[1.12] font-extrabold tracking-[-0.045em] text-white sm:text-3xl md:text-4xl lg:text-[50px]">
          {trip.title}
        </h1>

        {/* Trip Information Pills */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {/* Destination */}
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
            <MapPin size={14} />
            {destination}
          </span>

          {/* Rating */}
          {trip.isNew ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <Sparkles size={14} className="text-brand-400" />
              New
            </span>
          ) : trip.rating ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <Star size={14} className="fill-yellow-400 text-yellow-400" />
              {trip.rating}
              {trip.reviews != null && (
                <span className="text-neutral-300">({trip.reviews})</span>
              )}
            </span>
          ) : null}
        </div>

        {/* Duration and Departure */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
            {trip.days - 1} Nights / {trip.days} Days
          </span>

          {tripDates && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
              <CalendarDays size={15} />
              {tripDates.start} – {tripDates.end} {tripDates.year}
            </span>
          )}
        </div>

        {/* Pricing */}
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          {trip.oldPrice && (
            <>
              <span className="text-sm text-neutral-400 line-through sm:text-base">
                {inr(trip.oldPrice)}
              </span>

              {discount > 0 && (
                <span className="rounded-full bg-brand-400 px-3 py-1 text-[11px] font-bold text-[#191919] sm:text-xs">
                  {discount}% off
                </span>
              )}
            </>
          )}

          <span className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {inr(trip.price)}
          </span>

          <span className="text-xs text-neutral-300 sm:text-sm">
            {trip.tax || "per person"}
          </span>
        </div>
      </div>
    </section>
  );
}