import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

export default function TripDetailsAbout({
  trip,
  onNavigateToPayment,
}) {
  const [expanded, setExpanded] = useState(false);

  const highlights = trip.highlights || [];
  const description = trip.about || "";

  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
      {/* Heading */}
      <div>
        <span className="rounded-full bg-brand-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-brand-700">
          Why You'll Love It
        </span>

        <h2 className="mt-2 text-lg font-bold tracking-tight text-ink-800">
          About this{" "}
          <span className="font-display italic">trip</span>
        </h2>
      </div>

      {/* Introduction */}
      {description && (
        <p className="mt-4 text-xs leading-[1.9] text-neutral-700 sm:text-sm">
          {description}
        </p>
      )}

      {/* Major Destinations & Highlights */}
      {highlights.length > 0 && (
        <div className="mt-6">
          <h3 className="text-base font-bold text-ink-800 sm:text-lg">
            Major Destinations & Highlights
          </h3>

          <div
            className={`relative mt-4 overflow-hidden transition-all duration-300 ${
              expanded ? "max-h-none" : "max-h-16"
            }`}
          >
            <ul className="space-y-2">
              {highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-xs leading-relaxed text-neutral-700 sm:text-sm"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />

                  <span>
                    {typeof highlight === "string"
                      ? highlight
                      : (
                        <>
                          {highlight.title && (
                            <strong className="font-semibold text-ink-800">
                              {highlight.title}
                            </strong>
                          )}
                          {highlight.description && (
                            <> – {highlight.description}</>
                          )}
                        </>
                      )}
                  </span>
                </li>
              ))}
            </ul>

            {!expanded && highlights.length > 2 && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent" />
            )}
          </div>

          {highlights.length > 2 && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 text-xs font-semibold text-ink-800 transition hover:text-brand-700"
            >
              {expanded ? "Read Less" : "Read More"}
              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>
      )}

      {/* Next Tab */}
      {onNavigateToPayment && (
        <button
          type="button"
          onClick={onNavigateToPayment}
          className="mt-7 inline-flex cursor-pointer items-center gap-1.5 text-[10px] font-medium text-brand-700 underline underline-offset-4 transition hover:text-brand-900"
        >
          Next: prices, booking & payment
          <ArrowRight size={12} />
        </button>
      )}
    </section>
  );
}