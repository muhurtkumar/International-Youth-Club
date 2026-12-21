import { ChevronDown, Grid2X2, List, X, SlidersHorizontal } from "lucide-react";
import { filterOptions } from "../../data/filterOptions";

const sortOptions = [
  { label: "Price: High to Low", value: "price-high" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Rating: High to Low", value: "rating" },
  { label: "Duration: Short to Long", value: "duration" },
];

// Get labels for all currently selected filters
function getActiveFilters(selectedFilters) {
  const activeFilters = [];

  filterOptions.forEach((filter) => {
    const selected = filter.id === "price"
      ? selectedFilters.priceRange
      : selectedFilters[filter.id];

    if (!selected) return;

    // Price range
    if (filter.type === "price") {
      const option = filter.options.find(
        (item) => item.value === selectedFilters.priceRange
      );

      if (option) {
        activeFilters.push({
          key: "priceRange",
          value: option.value,
          label: option.label,
          type: "single",
        });
      }

      return;
    }

    // Checkbox filters
    if (filter.type === "checkbox" && Array.isArray(selected)) {
      selected.forEach((value) => {
        const option = filter.options.find(
          (item) => item.value === value
        );

        if (option) {
          activeFilters.push({
            key: filter.id,
            value,
            label: option.label,
            type: "checkbox",
          });
        }
      });

      return;
    }

    // Radio and chip filters
    if (
      (filter.type === "radio" || filter.type === "chips") &&
      selected !== filter.defaultValue &&
      selected !== "all" &&
      selected !== ""
    ) {
      const option = filter.options.find(
        (item) => item.value === selected
      );

      if (option) {
        activeFilters.push({
          key: filter.id,
          value: selected,
          label: option.label,
          type: "single",
        });
      }
    }
  });

  // Custom maximum price slider
  if (selectedFilters.maxPrice !== undefined) {
    activeFilters.push({
      key: "maxPrice",
      value: selectedFilters.maxPrice,
      label: `Up to ₹${selectedFilters.maxPrice.toLocaleString("en-IN")}`,
      type: "single",
    });
  }

  return activeFilters;
}

export default function TripsToolbar({
  resultCount,
  totalTrips,
  sortBy,
  setSortBy,
  view,
  setView,
  selectedFilters,
  setSelectedFilters,
  onOpenFilters,
}) {
  const activeFilters = getActiveFilters(selectedFilters);

  // Remove an individual filter
  const removeFilter = (filter) => {
    setSelectedFilters((prev) => {
      if (filter.type === "checkbox") {
        return {
          ...prev,
          [filter.key]: (prev[filter.key] || []).filter(
            (value) => value !== filter.value
          ),
        };
      }

      if (filter.key === "priceRange") {
        return {
          ...prev,
          priceRange: "",
        };
      }

      if (filter.key === "maxPrice") {
        return {
          ...prev,
          maxPrice: undefined,
        };
      }

      const option = filterOptions.find(
        (item) => item.id === filter.key
      );

      return {
        ...prev,
        [filter.key]: option?.defaultValue ?? "",
      };
    });
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">

      {/* Results Count and Active Filters */}
      <div className="flex flex-wrap items-center gap-3">

        <p className="text-sm font-semibold text-ink-800 sm:text-base">
          Showing {resultCount} of {totalTrips} results
        </p>

        {/* Active Filter Chips */}
        {activeFilters.map((filter) => (
          <span
            key={`${filter.key}-${filter.value}`}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700"
          >
            {filter.label}

            <button
              type="button"
              onClick={() => removeFilter(filter)}
              aria-label={`Remove ${filter.label} filter`}
              className="cursor-pointer text-neutral-400 transition hover:text-neutral-900"
            >
              <X size={16} />
            </button>
          </span>
        ))}

      </div>

      {/* Sort and View Controls */}
      <div className="flex items-center gap-3">

        {/* Filters Button - Medium and Small Screens */}
        <button
            type="button"
            onClick={onOpenFilters}
            className="flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2.5 text-sm font-medium text-ink-800 hover:bg-neutral-50 lg:hidden"
            >
            <SlidersHorizontal size={17} />
            Filters
        </button>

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