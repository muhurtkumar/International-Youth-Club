const navigationItems = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "good-to-know", label: "Good to know" },
  { id: "about", label: "About" },
  { id: "payment", label: "Payment" },
  { id: "ask-us", label: "Ask us" },
];

export default function TripDetailsNavigation({
  activeTab,
  onTabChange,
}) {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-[#F7F7F7]">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-10">
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
          {navigationItems.map((item) => {
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`shrink-0 cursor-pointer border-b-2 px-4 py-3 text-xs font-medium transition-colors duration-200 sm:px-5 sm:text-sm ${
                  isActive
                    ? "border-brand-600 bg-white text-brand-700"
                    : "border-transparent text-neutral-600 hover:text-brand-700"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}