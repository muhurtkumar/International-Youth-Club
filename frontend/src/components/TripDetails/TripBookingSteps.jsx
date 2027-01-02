const bookingSteps = [
  {
    title: "Ask us anything",
    description:
      "Call or WhatsApp us about the trip – we answer every question.",
  },
  {
    title: "Fix your price",
    description:
      "Talk to your sales executive and agree the final price.",
  },
  {
    title: "Book on your link",
    description:
      "We send you a booking form link. Fill in your details and pay the booking amount securely on the same link.",
  },
  {
    title: "Log in to your trip app",
    description:
      "Your booking goes into our system and you get an email to log in to app.deshvideshtravels.com – use the same email you booked with.",
  },
  {
    title: "Everything in one place",
    description:
      "Trip details, invoice, trip captain details, day-wise itinerary, important notes and confirmed hotel vouchers. Your trip WhatsApp group opens there 10 days before departure.",
  },
  {
    title: "Add your co-travellers",
    description:
      "Add their details, so they can log in and see everything too.",
  },
  {
    title: "Pay the full balance 30 days before departure",
    description:
      "Our finance team reminds you before it is due – pay it from the trip app in a minute.",
  },
];

export default function TripBookingSteps() {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
      {/* Section Heading */}
      <div>
        <span className="rounded-full bg-brand-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-brand-700">
          Step by Step
        </span>

        <h2 className="mt-2 text-lg font-bold tracking-tight text-ink-800">
          How booking <span className="font-display italic">works</span>
        </h2>
      </div>

      {/* Booking Steps */}
      <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
        {bookingSteps.map((step, index) => (
          <div
            key={step.title}
            className="flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 p-3 sm:p-3.5"
          >
            {/* Step Number */}
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
              {index + 1}
            </div>

            {/* Step Content */}
            <div className="min-w-0">
              <h3 className="text-[11px] font-bold leading-relaxed text-ink-800 sm:text-xs">
                {step.title}
              </h3>

              <p className="mt-1 text-[10px] leading-relaxed text-neutral-600 sm:text-[11px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}