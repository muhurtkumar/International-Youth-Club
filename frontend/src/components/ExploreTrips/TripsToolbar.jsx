import { ChevronDown, Grid2X2, List } from "lucide-react";

const sortOptions = [
  { label: "Price: High to Low", value: "price-high" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Rating: High to Low", value: "rating" },
  { label: "Duration: Short to Long", value: "duration" },
];

export default function TripsToolbar({
  resultCount,
  totalTrips,
  sortBy,
  setSortBy,
  view,
  setView,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">

      {/* Results Count */}
      <p className="text-sm font-semibold text-ink-800 sm:text-base">
        Showing {resultCount} of {totalTrips} results
      </p>

      {/* Sort and View Controls */}
      <div className="flex items-center gap-3">

        {/* Sort Dropdown */}
        <label className="flex items-center gap-2">
          <span className="hidden text-sm text-neutral-500 sm:block">
            Sort by
          </span>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 w-[175px] cursor-pointer appearance-none rounded-xl border border-neutral-200 bg-white py-2 pl-3 pr-9 text-sm font-medium text-ink-800 outline-none transition hover:border-brand-400 focus:border-brand-500 sm:w-[220px] sm:text-base"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500"
            />
          </div>
        </label>

        {/* Grid / List Toggle */}
        <div className="flex items-center rounded-xl border border-neutral-200 p-1">

          <button
            type="button"
            onClick={() => setView("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={`grid h-9 w-9 cursor-pointer place-items-center rounded-lg transition ${
              view === "grid"
                ? "bg-neutral-900 text-white"
                : "text-neutral-500 hover:bg-neutral-100"
            }`}
          >
            <Grid2X2 size={19} />
          </button>

          <button
            type="button"
            onClick={() => setView("list")}
            aria-label="List view"
            aria-pressed={view === "list"}
            className={`grid h-9 w-9 cursor-pointer place-items-center rounded-lg transition ${
              view === "list"
                ? "bg-neutral-900 text-white"
                : "text-neutral-500 hover:bg-neutral-100"
            }`}
          >
            <List size={20} />
          </button>

        </div>
      </div>
    </div>
  );
}