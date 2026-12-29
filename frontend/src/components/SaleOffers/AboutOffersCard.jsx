import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import {
  whyBookBullets,
  collectionHighlights,
  whyChooseBullets,
} from "../../data/saleOffersData";

export default function AboutOffersCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="mx-auto max-w-[1320px] px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
      <div className="relative rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-[1.75rem]">
            About Our Exclusive Offers
          </h2>

          {expanded && (
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close expanded offer details"
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-xs transition duration-150 hover:border-neutral-400 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <X size={14} aria-hidden="true" />
              Close
            </button>
          )}
        </div>

        <p className="mt-4 max-w-[105ch] text-[15px] leading-[1.7] text-neutral-600 sm:text-base">
          Discover incredible savings with International Youth Club&apos;s exclusive sale offers.
          We&apos;ve curated a special collection of handpicked group trips across India and around
          the world at unbeatable seasonal prices. Whether you&apos;re dreaming of tropical islands,
          mountain road trips, cultural expeditions, or sacred Himalayan trails, our limited-time
          sale packages make it easy to travel further for less. Don&apos;t miss these seats —
          discounts apply while batch allocations last.
        </p>

        {expanded && (
          <div className="mt-8 space-y-8 border-t border-neutral-100 pt-8 text-[15px] leading-[1.7] text-neutral-600 sm:text-base">
            {/* Why Book With Our Sale Offers */}
            <div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                Why Book With Our Sale Offers?
              </h3>
              <p className="mt-2.5 text-neutral-600">
                Experience unmatched value and consistent trip quality with our exclusive deals:
              </p>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 marker:text-neutral-400">
                {whyBookBullets.map((item) => (
                  <li key={item.label}>
                    <strong className="font-semibold text-neutral-900">{item.label}:</strong>{" "}
                    {item.detail}
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Sale Package Collection */}
            <div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                Our Sale Package Collection
              </h3>
              <div className="mt-4 space-y-4">
                {collectionHighlights.map((item) => (
                  <p key={item.title} className="max-w-[105ch]">
                    <strong className="font-semibold text-neutral-900">{item.title}</strong> —{" "}
                    {item.description}
                  </p>
                ))}
              </div>
            </div>

            {/* Why Choose International Youth Club */}
            <div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                Why Choose International Youth Club?
              </h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 marker:text-neutral-400">
                {whyChooseBullets.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            {/* Limited-Time Offer */}
            <div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                Limited-Time Offer — Book Now
              </h3>
              <p className="mt-2.5 max-w-[105ch]">
                These exclusive sale packages carry limited seats per departure and will return to
                regular pricing once filled. Secure your spot today and explore with{" "}
                <a
                  href="/explore"
                  className="font-medium text-brand-700 underline underline-offset-4 transition-colors hover:text-brand-800"
                >
                  International Youth Club
                </a>
                . Travel smartly, save more, and come home with stories that stay with you.
              </p>
            </div>

            {/* Ready to Begin */}
            <div>
              <h3 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                Ready to Begin Your Adventure?
              </h3>
              <p className="mt-2.5 max-w-[105ch]">
                Wherever your list points next — snowy Himalayan passes, volcanic beaches, historic
                cities, or spiritual valley trails — International Youth Club builds every itinerary
                for smooth logistics and real connection.
              </p>
              <p className="mt-3 max-w-[105ch]">
                With our exclusive sale offers, you experience handpicked stays, trained captains,
                and authentic local moments without the inflated price tag.
              </p>
              <p className="mt-4 font-semibold text-neutral-900">
                Choose{" "}
                <a
                  href="/book-now"
                  className="text-brand-700 underline underline-offset-4 transition-colors hover:text-brand-800"
                >
                  International Youth Club
                </a>
                , explore the world wisely, create lasting memories, and travel big while saving
                more.
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-2 py-1.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            {expanded ? "Show Less" : "Read More"}
            {expanded ? (
              <ChevronUp size={16} aria-hidden="true" />
            ) : (
              <ChevronDown size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
