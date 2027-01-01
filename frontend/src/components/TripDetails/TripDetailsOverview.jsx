import {
  CalendarDays,
  MapPin,
  PlaneTakeoff,
  Star,
} from "lucide-react";

export default function TripDetailsOverview({
  trip,
  onNavigateToItinerary,
}) {
  const isInternational = trip.tags?.includes("international");

  const destination =
    trip.country ||
    trip.destination ||
    (isInternational ? "International" : "India");

  const pickupDrop = trip.pickupDrop || "Not specified";

  const date = new Date(`${trip.date}T00:00:00`);

  const departure = date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });

  const facts = [
    {
      icon: CalendarDays,
      label: "Duration",
      value: `${trip.days - 1} Nights / ${trip.days} Days`,
    },
    {
      icon: MapPin,
      label: "Destination",
      value: destination,
    },
    {
      icon: PlaneTakeoff,
      label: "Pickup / Drop",
      value: pickupDrop,
    },
    {
      icon: CalendarDays,
      label: "Next Departure",
      value: departure,
    },
    {
      icon: Star,
      label: "Rating",
      value: trip.isNew
        ? "New"
        : `${trip.rating || "—"}${trip.reviews ? ` (${trip.reviews})` : ""}`,
    },
  ];

  const itinerary = trip.itinerary || [];

  return (
    <div className="space-y-5">
      {/* Quick Facts */}
      <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
        <div>
          <span className="rounded-full bg-brand-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-brand-700">
            Key Details
          </span>

          <h2 className="mt-2 text-lg font-bold tracking-tight text-ink-800">
            Quick <span className="font-display italic">Facts</span>
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
          {facts.map((fact) => {
            const Icon = fact.icon;

            return (
              <div
                key={fact.label}
                className="flex min-h-[76px] flex-col items-center justify-center rounded-lg border border-neutral-200 px-2 py-3 text-center"
              >
                <Icon
                  size={15}
                  strokeWidth={1.7}
                  className="text-brand-700"
                />

                <p className="mt-2 text-[8px] font-medium uppercase tracking-wider text-neutral-500">
                  {fact.label}
                </p>

                <p className="mt-1 text-[10px] font-semibold text-ink-800">
                  {fact.value}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trip at a Glance */}
      <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
        <span className="rounded-full bg-brand-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-brand-700">
          Sketch Itinerary
        </span>

        <h2 className="mt-2 text-lg font-bold tracking-tight text-ink-800">
          Trip at a <span className="font-display italic">glance</span>
        </h2>

        {itinerary.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
            {itinerary.map((item, index) => (
              <div
                key={`${item.day}-${index}`}
                className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2"
              >
                <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider text-brand-700">
                  Day {item.day}
                </span>

                <span className="text-[10px] text-neutral-700">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-xs text-neutral-500">
            The detailed itinerary will be available soon.
          </p>
        )}

        <button
            type="button"
            onClick={onNavigateToItinerary}
            className="mt-4 cursor-pointer text-[10px] font-medium text-brand-700 underline underline-offset-4 hover:text-brand-900"
        >
            See the full day-by-day plan →
        </button>
      </section>
    </div>
  );
}