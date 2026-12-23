import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight, ChevronDown, Check } from "lucide-react";
import TripCard from "./TripCard";
import { upcomingCommunityTrips, priceRanges } from "../../data/trips";

export default function UpcomingCommunityTrips() {
  const [destination, setDestination] = useState("all");
  const [priceRangeId, setPriceRangeId] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const scrollerRef = useRef(null);
  const dropdownRef = useRef(null);
  const rafRef = useRef(null);

  const destinations = useMemo(() => {
    const unique = Array.from(new Set(upcomingCommunityTrips.map((t) => t.destination)));
    return unique.sort();
  }, []);

  const activeRange = useMemo(
    () => priceRanges.find((r) => r.id === priceRangeId) || null,
    [priceRangeId]
  );

  const filteredTrips = useMemo(() => {
    return upcomingCommunityTrips.filter((trip) => {
      if (destination !== "all" && trip.destination !== destination) return false;
      if (activeRange && (trip.price < activeRange.min || trip.price > activeRange.max)) return false;
      return true;
    });
  }, [destination, activeRange]);

  const updatePagination = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = scrollerRef.current;
      if (!el) return;
      const totalPages = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
      setPages(totalPages);
      setPage(Math.min(totalPages - 1, Math.round(el.scrollLeft / el.clientWidth)));
    });
  }, []);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 });
    updatePagination();
    window.addEventListener("resize", updatePagination, { passive: true });
    return () => {
      window.removeEventListener("resize", updatePagination);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [destination, priceRangeId, updatePagination]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [dropdownOpen]);

  const goTo = (p) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(pages - 1, p));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
  };

  const togglePriceRange = (id) => {
    setPriceRangeId((prev) => (prev === id ? null : id));
  };

  const resetFilters = () => {
    setDestination("all");
    setPriceRangeId(null);
  };

  return (
    <section
      aria-labelledby="upcoming-community-title"
      className="bg-white px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12"
    >
      <div className="mx-auto max-w-[1600px]">
        <header className="text-center">
          <h2
            id="upcoming-community-title"
            className="text-balance text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl"
          >
            <span className="font-display font-semibold italic">Upcoming Community</span> Trips
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600 sm:text-lg">
            reserve your seat on the next departures with confirmed dates and limited spots
          </p>
        </header>

        <div className="mt-10 flex flex-wrap items-center gap-3 px-1 pb-2">
          {/* Destinations dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-[15px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                destination !== "all"
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-neutral-200 bg-white text-neutral-800 hover:border-brand-400"
              }`}
            >
              <span>{destination === "all" ? "All Destinations" : destination}</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <ul
                role="listbox"
                aria-label="Filter by destination"
                className="absolute left-0 top-[calc(100%+0.5rem)] z-30 min-w-[210px] rounded-2xl border border-neutral-200 bg-white py-2 shadow-lg"
              >
                <li>
                  <button
                    type="button"
                    role="option"
                    aria-selected={destination === "all"}
                    onClick={() => {
                      setDestination("all");
                      setDropdownOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition ${
                      destination === "all"
                        ? "bg-brand-50 font-semibold text-brand-700"
                        : "text-neutral-700 hover:bg-neutral-50"
                    }`}
                  >
                    <span>All Destinations</span>
                    {destination === "all" && <Check size={15} aria-hidden="true" />}
                  </button>
                </li>
                {destinations.map((dest) => (
                  <li key={dest}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={destination === dest}
                      onClick={() => {
                        setDestination(dest);
                        setDropdownOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition ${
                        destination === dest
                          ? "bg-brand-50 font-semibold text-brand-700"
                          : "text-neutral-700 hover:bg-neutral-50"
                      }`}
                    >
                      <span>{dest}</span>
                      {destination === dest && <Check size={15} aria-hidden="true" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Price range filters */}
          {priceRanges.map((range) => {
            const active = priceRangeId === range.id;
            return (
              <button
                key={range.id}
                type="button"
                aria-pressed={active}
                onClick={() => togglePriceRange(range.id)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-[15px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 tabular-nums ${
                  active
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-neutral-200 bg-white text-neutral-800 hover:border-brand-400"
                }`}
              >
                {range.label}
              </button>
            );
          })}

          <a
            href="/upcoming"
            className="shrink-0 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-[15px] font-medium text-neutral-800 transition hover:border-brand-400 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            All Upcoming Trips
          </a>
        </div>

        {filteredTrips.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-neutral-600">No upcoming trips match the selected filters.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full border border-brand-500 bg-brand-50 px-5 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            ref={scrollerRef}
            onScroll={updatePagination}
            className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2"
          >
            {filteredTrips.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2" aria-label="Pages">
            {Array.from({ length: pages }).map((_, p) => (
              <button
                key={p}
                type="button"
                onClick={() => goTo(p)}
                aria-label={`Go to page ${p + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  p === page ? "bg-brand-500" : "bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-6 pr-16 sm:pr-20">
            <button
              type="button"
              onClick={() => goTo(page - 1)}
              disabled={page === 0}
              className="flex items-center gap-1 whitespace-nowrap font-medium text-neutral-900 transition hover:text-brand-700 disabled:text-neutral-400 disabled:hover:text-neutral-400"
            >
              <ChevronLeft size={18} aria-hidden="true" /> Previous
            </button>
            <button
              type="button"
              onClick={() => goTo(page + 1)}
              disabled={page >= pages - 1}
              className="flex items-center gap-1 whitespace-nowrap font-medium text-neutral-900 transition hover:text-brand-700 disabled:text-neutral-400 disabled:hover:text-neutral-400"
            >
              Next <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
