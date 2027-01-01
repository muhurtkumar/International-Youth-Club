import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { trips } from "../data/trips";
import TripDetailsHero from "../components/TripDetails/TripDetailsHero";

export default function TripDetails() {
  const { slug } = useParams();

  // Find the selected trip
  const trip = trips.find((item) => item.slug === slug);

  // Trip not found
  if (!trip) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-5 text-center">
        <h1 className="text-2xl font-bold text-ink-800 sm:text-3xl">
          Trip Not Found
        </h1>

        <p className="mt-3 text-sm text-neutral-500">
          The trip you're looking for doesn't exist or may have been removed.
        </p>

        <Link
          to="/trips"
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#191919] px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <ArrowLeft size={16} />
          Explore All Trips
        </Link>
      </main>
    );
  }

  return (
    <main className="w-full bg-white">
      {/* Trip Hero */}
      <TripDetailsHero trip={trip} />
    </main>
  );
}