import { useState } from "react";
import SearchBar from "../components/ExploreTrips/SearchBar";
import FilterSidebar from "../components/ExploreTrips/FilterSidebar";

export default function ExploreTrips() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    destination: "all",
    priceRange: "",
  });

  return (
    <section className="min-h-screen bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px]">

        {/* Page Heading */}
        <h1 className="text-4xl font-bold tracking-tight text-ink-800 sm:text-5xl">
          Explore all trips
        </h1>

        {/* Search Bar */}
        <div className="mt-8">
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>

        {/* Filters and Trips Layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">

          {/* Filter Sidebar */}
          <FilterSidebar
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
          />

          {/* Trips Content - Coming Next */}
          <div>
            {/* Results toolbar and TripsGrid will go here */}
          </div>

        </div>

      </div>
    </section>
  );
}