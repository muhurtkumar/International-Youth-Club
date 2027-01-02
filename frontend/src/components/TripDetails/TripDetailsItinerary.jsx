import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

export default function TripDetailsItinerary({
  trip,
  onNavigateToGoodToKnow,
}) {
  const itinerary = trip.itinerary || [];

  const [openDays, setOpenDays] = useState(
    itinerary.length > 0 ? [itinerary[0].day] : []
  );

  const allOpen = itinerary.length > 0 &&
    openDays.length === itinerary.length;

  const toggleDay = (day) => {
    setOpenDays((prev) =>
      prev.includes(day)
        ? prev.filter((item) => item !== day)
        : [...prev, day]
    );
  };

  const toggleAll = () => {
    setOpenDays(
      allOpen ? [] : itinerary.map((item) => item.day)
    );
  };

  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">

      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="rounded-full bg-brand-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-brand-700">
            Day by Day
          </span>

          <h2 className="mt-2 text-lg font-bold tracking-tight text-ink-800">
            Day by <span className="font-display italic">day</span>
          </h2>
        </div>

        {itinerary.length > 0 && (
          <button
            type="button"
            onClick={toggleAll}
            className="cursor-pointer rounded-full bg-brand-50 px-3 py-1.5 text-[10px] font-semibold text-brand-700 transition hover:bg-brand-100"
          >
            {allOpen ? "Close all days" : "Open all days"}
          </button>
        )}
      </div>

      {/* Timeline */}
      {itinerary.length > 0 ? (
        <div className="mt-5">
          {itinerary.map((item, index) => {
            const isOpen = openDays.includes(item.day);

            return (
              <div
                key={`${item.day}-${index}`}
                className="relative flex gap-3 sm:gap-4"
              >
                {/* Timeline Indicator */}
                <div className="relative flex shrink-0 flex-col items-center">
                  <div
                    className={`z-10 flex h-8 w-8 items-center justify-center rounded-full border text-xs font-medium transition ${
                      isOpen
                        ? "border-brand-700 bg-white text-brand-700"
                        : "border-neutral-300 bg-white text-neutral-600"
                    }`}
                  >
                    {item.day}
                  </div>

                  {index !== itinerary.length - 1 && (
                    <div className="absolute top-8 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-brand-200" />
                  )}
                </div>

                {/* Day Content */}
                <div className="min-w-0 flex-1 pb-5">
                  <button
                    type="button"
                    onClick={() => toggleDay(item.day)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-start justify-between gap-3 py-0.5 text-left"
                  >
                    <div className="min-w-0">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-brand-700">
                        Day {item.day}
                      </p>

                      <h3 className="mt-0.5 text-xs font-semibold leading-relaxed text-ink-800 sm:text-sm">
                        {item.title}
                      </h3>
                    </div>

                    {isOpen ? (
                      <Minus
                        size={15}
                        className="mt-1 shrink-0 text-neutral-500"
                      />
                    ) : (
                      <Plus
                        size={15}
                        className="mt-1 shrink-0 text-neutral-500"
                      />
                    )}
                  </button>

                  {/* Expanded Details */}
                  {isOpen && (
                    <div className="mt-3 rounded-xl bg-neutral-50 px-3 py-3 sm:px-4">
                      {item.activities?.length > 0 ? (
                        <ul className="space-y-2">
                          {item.activities.map((activity, activityIndex) => (
                            <li
                              key={activityIndex}
                              className="flex items-start gap-2 text-[10px] leading-relaxed text-neutral-700 sm:text-xs"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-700" />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-neutral-500">
                          Details for this day will be available soon.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-5 text-xs text-neutral-500">
          The detailed itinerary will be available soon.
        </p>
      )}

      {/* Next Tab */}
      {onNavigateToGoodToKnow && (
        <button
          type="button"
          onClick={onNavigateToGoodToKnow}
          className="mt-1 inline-flex cursor-pointer items-center gap-1.5 text-[10px] font-medium text-brand-700 underline underline-offset-4 hover:text-brand-900"
        >
          Next: what's included & good to know
          <ArrowRight size={12} />
        </button>
      )}
    </section>
  );
}