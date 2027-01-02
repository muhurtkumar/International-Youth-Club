import { useState } from "react";
import {
  CalendarDays,
  Users,
  MapPin,
  Star,
  ChevronUp,
  ChevronDown,
  Download,
  Phone,
  MessageCircle,
  Headphones,
} from "lucide-react";

const PHONE = "+919821114436";

const inr = (amount) => "₹" + amount.toLocaleString("en-IN");

export default function TripBookingSidebar({ trip }) {
  const [selectedDeparture, setSelectedDeparture] = useState(0);
  const [selectedOption, setSelectedOption] = useState("Double Sharing");

  const departures = [
    {
      date: new Date(`${trip.date}T00:00:00`),
      label: new Date(`${trip.date}T00:00:00`).toLocaleDateString(
        "en-GB",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      ),
    },
  ];

  const selectedDate = departures[selectedDeparture];

  const tourOptions = [
    {
      name: "Double Sharing",
      price: trip.price,
    },
  ];

  const selectedTour = tourOptions.find(
    (option) => option.name === selectedOption
  );

  const price = selectedTour?.price ?? trip.price;

  const endDate = selectedDate
    ? new Date(selectedDate.date)
    : null;

  if (endDate) {
    endDate.setDate(endDate.getDate() + trip.days - 1);
  }

  const formatDate = (date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
    });

  const departureRange =
    selectedDate && endDate
      ? `${formatDate(selectedDate.date)} – ${formatDate(endDate)} ${endDate.getFullYear()}`
      : "Departure date unavailable";

  return (
    <aside className="w-full self-start overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm lg:sticky lg:top-20">
      <div className="p-4">
        {/* Price */}
        <p className="text-[9px] font-medium uppercase tracking-wider text-neutral-500">
          Price per person
        </p>

        <h2 className="text-2xl font-extrabold tracking-tight text-ink-800">
          {inr(price)}
        </h2>

        <p className="text-[9px] text-neutral-500">
          {trip.tax || "per person"}
        </p>

        {/* Trip Summary */}
        <div className="mt-3 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50">
          <div className="flex items-center justify-between border-b border-neutral-200 px-3 py-2 text-[10px]">
            <span className="flex items-center gap-2 text-neutral-600">
              <CalendarDays size={12} />
              Duration
            </span>
            <span className="font-semibold text-ink-800">
              {trip.days - 1} Nights / {trip.days} Days
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-neutral-200 px-3 py-2 text-[10px]">
            <span className="flex items-center gap-2 text-neutral-600">
              <Users size={12} />
              Departures
            </span>
            <span className="font-semibold text-ink-800">
              {trip.moreDates + 1} dates
            </span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 text-[10px]">
            <span className="flex items-center gap-2 text-neutral-600">
              <MapPin size={12} />
              Pickup / Drop
            </span>
            <span className="font-semibold text-ink-800">
              {trip.pickupDrop || "Not specified"}
            </span>
          </div>
        </div>

        {/* Departures */}
        <div className="mt-4">
          <p className="mb-2 text-[9px] font-semibold uppercase tracking-wider text-neutral-500">
            Departures
          </p>

          <div className="space-y-2">
            {departures.map((departure, index) => {
              const isSelected = selectedDeparture === index;

              return (
                <button
                  key={departure.date.toISOString()}
                  type="button"
                  onClick={() => setSelectedDeparture(index)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-[10px] transition ${
                    isSelected
                      ? "border-brand-600 bg-brand-50"
                      : "border-neutral-200 hover:border-brand-300"
                  }`}
                >
                  <span className="font-medium text-ink-800">
                    {departureRange}
                  </span>

                  <span className="text-[8px] text-neutral-500">
                    Select
                  </span>
                </button>
              );
            })}
          </div>

          {trip.moreDates > 0 && (
            <p className="mt-2 text-[9px] text-neutral-500">
              +{trip.moreDates} additional departures. Dates to be announced.
            </p>
          )}
        </div>

        {/* Tour Options */}
        <div className="mt-4">
          <p className="mb-2 text-[9px] font-semibold uppercase tracking-wider text-neutral-500">
            Tour Option
          </p>

          {tourOptions.map((option) => (
            <button
              key={option.name}
              type="button"
              onClick={() => setSelectedOption(option.name)}
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-[10px] ${
                selectedOption === option.name
                  ? "border-brand-600 bg-brand-50"
                  : "border-neutral-200"
              }`}
            >
              <span className="flex items-center gap-2 font-medium text-ink-800">
                <span className="h-3 w-3 rounded-full border border-brand-600 p-[2px]">
                  {selectedOption === option.name && (
                    <span className="block h-full w-full rounded-full bg-brand-600" />
                  )}
                </span>
                {option.name}
              </span>

              <span className="font-bold text-ink-800">
                {inr(option.price)}
              </span>
            </button>
          ))}
        </div>

        {/* Booking Button */}
        <a
          href="/book-now"
          className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-700 px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-brand-800"
        >
          I want to book this →
        </a>

        {/* Call */}
        <a
          href={`tel:${PHONE}`}
          className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-[10px] font-medium text-ink-800 transition hover:bg-neutral-50"
        >
          <Phone size={11} />
          Call +91 98211 14436
        </a>

        {/* WhatsApp and PDF */}
        <div className="mt-2 grid grid-cols-2 gap-2">
          <a
            href={`https://wa.me/${PHONE.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex cursor-pointer items-center justify-center gap-1 rounded-full border border-neutral-300 px-2 py-2 text-[9px] font-medium text-ink-800 hover:bg-neutral-50"
          >
            <MessageCircle size={11} className="text-brand-600" />
            WhatsApp us
          </a>

          {trip.pdfUrl ? (
            <a
              href={trip.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex cursor-pointer items-center justify-center gap-1 rounded-full border border-neutral-300 px-2 py-2 text-[9px] font-medium text-ink-800 hover:bg-neutral-50"
            >
              <Download size={11} />
              Itinerary PDF
            </a>
          ) : (
            <span className="flex items-center justify-center gap-1 rounded-full border border-neutral-200 px-2 py-2 text-[9px] text-neutral-400">
              <Download size={11} />
              PDF unavailable
            </span>
          )}
        </div>
      </div>

      {/* Trust Information */}
      <div className="grid grid-cols-2 border-t border-neutral-200 bg-neutral-50">
        <div className="flex items-center justify-center gap-2 border-r border-neutral-200 py-3 text-[9px] text-neutral-600">
          <Headphones size={12} />
          24×7 support
        </div>

        <div className="flex items-center justify-center gap-2 py-3 text-[9px] text-neutral-600">
          <Star size={12} />
          4.9+ rated
        </div>
      </div>
    </aside>
  );
}