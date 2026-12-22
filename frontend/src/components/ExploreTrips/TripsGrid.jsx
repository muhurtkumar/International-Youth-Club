import { useEffect, useState } from "react";
import TripCard from "./TripCard";
import TripsPagination from "./TripsPagination";

const PAGE_SIZE = 8;

// FILTERING LOGIC

function matchesTrip(trip, searchQuery, selectedFilters) {
  const query = searchQuery.trim().toLowerCase();

  // Search
  if (query) {
    const searchableText = [
      trip.title,
      trip.slug,
      ...(trip.tags || []),
      trip.country,
      trip.destination,
      trip.continent,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    if (!searchableText.includes(query)) {
      return false;
    }
  }

  // Destination
  const destination = selectedFilters.destination;

  if (destination === "international") {
    if (!trip.tags?.includes("international")) return false;
  }

  if (destination === "domestic") {
    if (!trip.tags?.includes("india")) return false;
  }

  // Price Range
  const price = trip.price;
  const priceRange = selectedFilters.priceRange;

  if (priceRange) {
    const ranges = {
      "under-20000": [0, 20000],
      "20000-50000": [20000, 50000],
      "50000-100000": [50000, 100000],
      "100000-plus": [100000, Infinity],
    };

    const range = ranges[priceRange];

    if (range && !(price >= range[0] && price < range[1])) {
      return false;
    }
  } else if (
    selectedFilters.maxPrice !== undefined &&
    price > selectedFilters.maxPrice
  ) {
    return false;
  }

  // Rating
  const rating = selectedFilters.rating;

  if (rating && rating !== "all") {
    if (!trip.rating || trip.rating < Number(rating)) {
      return false;
    }
  }

  // Travel Month
  const month = selectedFilters.travelMonth;

  if (month) {
    const tripMonth = String(
      new Date(trip.date + "T00:00:00").getMonth() + 1
    );

    if (tripMonth !== month) return false;
  }

  // Additional Filters
  const additionalFields = [
    "packageType",
    "tripStyle",
    "continent",
    "country",
    "activities",
    "ageGroup",
    "difficulty",
  ];

  for (const key of additionalFields) {
    const selected = selectedFilters[key];

    if (!selected || selected.length === 0) continue;

    const tripValue = trip[key];

    if (!tripValue) return false;

    const values = Array.isArray(tripValue)
      ? tripValue
      : [tripValue];

    const matches = selected.some((value) =>
      values.some(
        (item) =>
          String(item).toLowerCase() === String(value).toLowerCase()
      )
    );

    if (!matches) return false;
  }

  return true;
}

// ------------------------------------
// MAIN TRIPS GRID
// ------------------------------------

export default function TripsGrid({
  trips = [],
  searchQuery = "",
  selectedFilters = {},
  sortBy = "price-high",
  view = "grid",
  setResultCount,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  // Filter trips
  const filteredTrips = trips.filter((trip) =>
    matchesTrip(trip, searchQuery, selectedFilters)
  );

  // Sort trips
  const sortedTrips = [...filteredTrips].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;

      case "rating":
        return (b.rating || 0) - (a.rating || 0);

      case "duration":
        return a.days - b.days;

      case "price-high":
      default:
        return b.price - a.price;
    }
  });

    // Pagination calculations
    const totalPages = Math.ceil(sortedTrips.length / PAGE_SIZE);

    const safeCurrentPage = Math.min(
        currentPage,
        Math.max(1, totalPages)
    );

    const startIndex = (safeCurrentPage - 1) * PAGE_SIZE;

    const currentTrips = sortedTrips.slice(
        startIndex,
        startIndex + PAGE_SIZE
    );

    // Change page
    const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
      setCurrentPage(page);
    };

    // Reset page when filters or search change
    useEffect(() => {
      setCurrentPage(1);
    }, [searchQuery, selectedFilters]);

  // Update result count in parent component
  useEffect(() => {
    setResultCount?.(sortedTrips.length);
  }, [sortedTrips.length, setResultCount]);

  return (
    <div className="w-full min-w-0">

      {/* Trip Cards */}
      {sortedTrips.length === 0 ? (
        <div className="py-20 text-center">
          <h3 className="text-xl font-semibold text-ink-800">
            No trips found
          </h3>

          <p className="mt-2 text-sm text-neutral-500">
            Try changing your search or filters to find more trips.
          </p>
        </div>
      ) : (
        <div
          className={
            view === "grid"
              ? "grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-2 2xl:grid-cols-3"
              : "flex flex-col gap-6"
          }
        >
          {currentTrips.map((trip) => (
            <TripCard
                key={trip.slug}
                trip={trip}
                view={view}
            />
          ))}

        </div>
      )}

      {/* Pagination */}
      {sortedTrips.length > 0 && (
        <TripsPagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
        />
     )}

    </div>
  );
}