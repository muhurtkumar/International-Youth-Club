import PaymentScheduleTable from "./PaymentScheduleTable";

export default function PaymentSchedule() {
  const shortHaulPayments = [
    {
      days: "At Booking",
      amount:
        "25% of Full Tour Cost or Cancellation Charges, Which Ever is Higher",
    },
    {
      days: "45 Days Prior (from Date of Departure)",
      amount: "50% or Cancellation Charges, Which Ever is Higher",
    },
    {
      days: "30 Days Prior (from Date of Departure)",
      amount: "75% or Cancellation Charges, Which Ever is Higher",
    },
    {
      days: "20 Days Prior (from Date of Departure)",
      amount: "100% of Full Tour Cost",
    },
  ];

  const longHaulPayments = [
    {
      days: "At Booking",
      amount:
        "INR 40,000 per person or Cancellation Charges, Which Ever is Higher",
    },
    {
      days: "60 Days Prior (from Date of Departure)",
      amount: "50% or Cancellation Charges, Which Ever is Higher",
    },
    {
      days: "45 Days Prior (from Date of Departure)",
      amount: "75% or Cancellation Charges, Which Ever is Higher",
    },
    {
      days: "30 Days Prior (from Date of Departure)",
      amount: "100% of Full Tour Cost",
    },
  ];

  return (
    <section className="w-full border-b border-neutral-200 bg-white">
      <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="mx-auto max-w-[1800px]">

          {/* Section Heading */}
          <div>
            <p className="text-[12px] font-medium text-neutral-500 sm:text-[13px]">
              Payment Schedule
            </p>

            <h2 className="mt-2 text-xl leading-tight font-extrabold tracking-[-0.045em] text-ink-800 sm:text-2xl md:text-3xl lg:text-[35px]">
              Flexible Payment Plans
            </h2>

            <p className="mt-2 text-[11px] text-neutral-500 sm:text-xs">
              Flexible payment plans for different destinations
            </p>
          </div>

          {/* Short Haul Packages */}
          <div className="mt-7">
            <h3 className="text-sm font-bold text-ink-800 sm:text-[15px]">
              Short Haul Packages
            </h3>

            <p className="mt-0.5 text-[10px] text-neutral-500 sm:text-[11px]">
              Weekend, Domestic Trips, Bhutan, Nepal, Sri Lanka, Thailand,
              Singapore, Bali, Kazakhstan, Azerbaijan, Vietnam, Dubai, etc.
            </p>

            <PaymentScheduleTable payments={shortHaulPayments} />
          </div>

          {/* Long Haul Packages */}
          <div className="mt-7">
            <h3 className="text-sm font-bold text-ink-800 sm:text-[15px]">
              Long Haul Packages
            </h3>

            <p className="mt-0.5 text-[10px] text-neutral-500 sm:text-[11px]">
              Europe, UK, USA, Canada, Japan, South Korea, Australia, etc.
            </p>

            <PaymentScheduleTable payments={longHaulPayments} />
          </div>

        </div>
      </div>
    </section>
  );
}