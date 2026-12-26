import { destinations } from "../../data/navData";

export default function TripCategories() {
  return (
    <section className="w-full bg-white px-5 py-4 sm:px-8 sm:py-6 lg:px-10 lg:py-8">
      <div className="mx-auto max-w-[1800px] space-y-7">

        {/* Domestic Trips */}
        <div>
          <h2 className="text-sm font-bold tracking-tight text-ink-800 sm:text-base">
            Domestic Trips
          </h2>

          <div className="mt-2 h-px w-full bg-neutral-200" />

          <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">
            {destinations.domestic.map((destination) => (
              <button
                key={destination.slug}
                type="button"
                className="cursor-pointer rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[9px] font-medium text-ink-800 transition-all duration-300 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700 sm:px-4 sm:py-2 sm:text-[10px]"
              >
                {destination.name} Tour Packages
              </button>
            ))}
          </div>
        </div>

        {/* International Trips */}
        <div>
          <h2 className="text-sm font-bold tracking-tight text-ink-800 sm:text-base">
            International Trips
          </h2>

          <div className="mt-2 h-px w-full bg-neutral-200" />

          <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">
            {destinations.international.map((destination) => (
              <button
                key={destination.slug}
                type="button"
                className="cursor-pointer rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[9px] font-medium text-ink-800 transition-all duration-300 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700 sm:px-4 sm:py-2 sm:text-[10px]"
              >
                {destination.name} Tour Packages
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}