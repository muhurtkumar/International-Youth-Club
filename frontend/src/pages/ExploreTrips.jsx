import { useState } from "react";
import SearchBar from "../components/ExploreTrips/SearchBar";
import FilterSidebar from "../components/ExploreTrips/FilterSidebar";
import TripsToolbar from "../components/ExploreTrips/TripsToolbar";
import TripsGrid from "../components/ExploreTrips/TripsGrid";
import DestinationBannerCarousel from "../components/home/DestinationBannerCarousel";

import { trips } from "../data/trips";

export default function ExploreTrips() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedFilters, setSelectedFilters] = useState({
    destination: "all",
    priceRange: "",
  });

  const [sortBy, setSortBy] = useState("price-high");
  const [view, setView] = useState("grid");
  const [resultCount, setResultCount] = useState(trips.length);

  return (
    <>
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

        {/* Results Toolbar */}
        <div className="mt-10 mb-6">
          <TripsToolbar
            resultCount={resultCount}
            totalTrips={trips.length}
            sortBy={sortBy}
            setSortBy={setSortBy}
            view={view}
            setView={setView}
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            onOpenFilters={() => setIsFilterOpen(true)}
          />
        </div>

        {/* Filters and Trips */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">

          {/* Filter Sidebar */}
          <FilterSidebar
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            resultCount={resultCount}
          />

          {/* Trips Grid */}
          <TripsGrid
            trips={trips}
            searchQuery={searchQuery}
            selectedFilters={selectedFilters}
            sortBy={sortBy}
            view={view}
            setResultCount={setResultCount}
          />

        </div>
      </div>
    </section>
    <DestinationBannerCarousel />
    </>
  );
}