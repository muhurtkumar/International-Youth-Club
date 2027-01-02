import { Check, X, ArrowRight } from "lucide-react";

export default function TripDetailsGoodToKnow({
  trip,
  onNavigateToAbout,
}) {
  const inclusions = trip.inclusions || [];
  const exclusions = trip.exclusions || [];
  const notes = trip.importantNotes || [];

  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
      {/* Section Heading */}
      <div>
        <span className="rounded-full bg-brand-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-brand-700">
          What's Covered
        </span>

        <h2 className="mt-2 text-lg font-bold tracking-tight text-ink-800">
          Inclusions &{" "}
          <span className="font-display italic">exclusions</span>
        </h2>
      </div>

      {/* Inclusions and Exclusions */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {/* Included */}
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3 sm:p-4">
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-ink-800">
            Included
          </h3>

          {inclusions.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {inclusions.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-[10px] leading-relaxed text-neutral-700 sm:text-xs"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white">
                    <Check size={10} strokeWidth={2.5} />
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-xs text-neutral-500">
              Inclusion details will be available soon.
            </p>
          )}
        </div>

        {/* Not Included */}
        <div className="rounded-xl border border-neutral-200 bg-white p-3 sm:p-4">
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
            Not Included
          </h3>

          {exclusions.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {exclusions.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-[10px] leading-relaxed text-neutral-600 sm:text-xs"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-neutral-500">
                    <X size={10} strokeWidth={2.5} />
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-xs text-neutral-500">
              Exclusion details will be available soon.
            </p>
          )}
        </div>
      </div>

      {/* Important Notes */}
      <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-3 sm:p-4">
        <span className="inline-flex rounded-full bg-brand-700 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
          Important Notes
        </span>

        {notes.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {notes.map((note, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-[10px] leading-relaxed text-neutral-700 sm:text-xs"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-xs text-neutral-500">
            Important travel information will be available soon.
          </p>
        )}
      </div>

      {/* Next Tab */}
      {onNavigateToAbout && (
        <button
          type="button"
          onClick={onNavigateToAbout}
          className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-[10px] font-medium text-brand-700 underline underline-offset-4 hover:text-brand-900"
        >
          Next: about this trip
          <ArrowRight size={12} />
        </button>
      )}
    </section>
  );
}