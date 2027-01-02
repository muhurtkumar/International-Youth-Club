import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { trips } from "../data/trips";
import TripDetailsHero from "../components/TripDetails/TripDetailsHero";
import TripDetailsNavigation from "../components/TripDetails/TripDetailsNavigation";
import TripDetailsOverview from "../components/TripDetails/TripDetailsOverview";
import TripBookingSidebar from "../components/TripDetails/TripBookingSidebar";
import TripDetailsItinerary from "../components/TripDetails/TripDetailsItinerary";
import TripDetailsGoodToKnow from "../components/TripDetails/TripDetailsGoodToKnow";
import TripDetailsAbout from "../components/TripDetails/TripDetailsAbout";
import TripDetailsPricing from "../components/TripDetails/TripDetailsPricing";
import TripBookingSteps from "../components/TripDetails/TripBookingSteps";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "good-to-know", label: "Good to know" },
  { id: "about", label: "About" },
  { id: "payment", label: "Payment" },
  { id: "ask-us", label: "Ask us" },
];

export default function TripDetails() {
  const { slug } = useParams();
  const [activeTab, setActiveTab] = useState("overview");

  const trip = trips.find((item) => item.slug === slug);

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
          to="/explore"
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#191919] px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          <ArrowLeft size={16} />
          Explore All Trips
        </Link>
      </main>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
            <TripDetailsOverview
                trip={trip}
                onNavigateToItinerary={() => setActiveTab("itinerary")}
            />
        );

      case "itinerary":
        return (
            <TripDetailsItinerary
                trip={trip}
                onNavigateToGoodToKnow={() => setActiveTab("good-to-know")}
            />
        );
      case "good-to-know":
        return (
            <TripDetailsGoodToKnow
                trip={trip}
                onNavigateToAbout={() => setActiveTab("about")}
            />
        );
      case "about":
        return (
            <TripDetailsAbout
                trip={trip}
                onNavigateToPayment={() => setActiveTab("payment")}
            />
        );
      case "payment":
        return (
            <div className="space-y-5">
                <TripDetailsPricing trip={trip} />
                <TripBookingSteps />
            </div>
        );
      case "ask-us":
        return (
          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-bold text-ink-800">
              {tabs.find((tab) => tab.id === activeTab)?.label}
            </h2>
            <p className="mt-2 text-xs text-neutral-500">
              Information coming soon.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="w-full bg-white">
      <TripDetailsHero trip={trip} />

      <TripDetailsNavigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="mx-auto grid max-w-[1800px] grid-cols-1 items-start gap-5 px-5 py-5 sm:px-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,0.95fr)] lg:gap-6 lg:px-10">
        {/* Changing Left Content */}
        <div className="min-w-0">
          {renderTabContent()}
        </div>

        {/* Persistent Right Booking Sidebar */}
        <TripBookingSidebar trip={trip} />
      </div>
    </main>
  );
}