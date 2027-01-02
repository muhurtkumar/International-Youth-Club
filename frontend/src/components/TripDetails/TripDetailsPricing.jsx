const inr = (amount) =>
  "₹" + Number(amount || 0).toLocaleString("en-IN");

const formatDate = (value) => {
  if (!value) return "TBA";

  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function TripDetailsPricing({ trip }) {
  const packages = trip.tourOptions || [];
  const departures = trip.departures || [];

  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">

      {/* Package Prices */}
      <div>
        <span className="rounded-full bg-brand-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-brand-700">
          Pricing
        </span>

        <h2 className="mt-2 text-lg font-bold tracking-tight text-ink-800">
          Package <span className="font-display italic">prices</span>
        </h2>

        <div className="mt-4 overflow-hidden rounded-xl border border-neutral-200">
          <table className="w-full table-fixed text-left">
            <thead className="bg-neutral-50">
              <tr className="text-[9px] font-semibold text-ink-800 sm:text-[10px]">
                <th className="w-[27%] px-3 py-3 sm:px-4">Package Type</th>
                <th className="px-2 py-3 sm:px-4">Original Price</th>
                <th className="px-2 py-3 sm:px-4">Discounted Price</th>
                <th className="px-2 py-3 sm:px-4">You Save</th>
              </tr>
            </thead>

            <tbody>
              {packages.length > 0 ? (
                packages.map((option, index) => {
                  const originalPrice =
                    option.originalPrice ?? option.price;

                  const discountedPrice = option.price;

                  const savings = Math.max(
                    0,
                    originalPrice - discountedPrice
                  );

                  return (
                    <tr
                      key={option.id || index}
                      className="border-t border-neutral-200 text-[9px] text-neutral-700 sm:text-[10px]"
                    >
                      <td className="break-words px-3 py-4 font-medium text-ink-800 sm:px-4">
                        {option.name}
                      </td>

                      <td className="break-words px-2 py-4 sm:px-4">
                        {inr(originalPrice)}
                      </td>

                      <td className="break-words px-2 py-4 font-semibold text-ink-800 sm:px-4">
                        {inr(discountedPrice)}
                      </td>

                      <td className="break-words px-2 py-4 text-brand-700 sm:px-4">
                        {savings > 0 ? inr(savings) : "—"}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-6 text-center text-xs text-neutral-500"
                  >
                    Package pricing will be available soon.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upcoming Batches */}
      <div className="mt-7">
        <span className="rounded-full bg-brand-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-brand-700">
          Departures
        </span>

        <h2 className="mt-2 text-lg font-bold tracking-tight text-ink-800">
          Upcoming <span className="font-display italic">batches</span>
        </h2>

        <div className="mt-4 overflow-hidden rounded-xl border border-neutral-200">
          <table className="w-full table-fixed text-left">
            <thead className="bg-neutral-50">
              <tr className="text-[9px] font-semibold text-ink-800 sm:text-[10px]">
                <th className="w-[38%] px-3 py-3 sm:px-4">Dates</th>
                <th className="w-[28%] px-2 py-3 sm:px-4">Duration</th>
                <th className="px-2 py-3 sm:px-4">Type</th>
              </tr>
            </thead>

            <tbody>
              {departures.length > 0 ? (
                departures.map((departure, index) => (
                  <tr
                    key={departure.id || index}
                    className="border-t border-neutral-200 text-[9px] text-neutral-700 sm:text-[10px]"
                  >
                    <td className="px-3 py-3 sm:px-4">
                      <p className="font-medium text-ink-800">
                        {formatDate(departure.startDate)}
                      </p>

                      <p className="mt-0.5 text-neutral-500">
                        to {formatDate(departure.endDate)}
                      </p>
                    </td>

                    <td className="px-2 py-3 sm:px-4">
                      {departure.duration || trip.days + " days"}
                    </td>

                    <td className="px-2 py-3 sm:px-4">
                      <span className="inline-flex rounded-full bg-brand-700 px-2 py-0.5 text-[8px] font-medium text-white sm:text-[9px]">
                        {departure.type || "Community"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-6 text-center text-xs text-neutral-500"
                  >
                    Upcoming departures will be announced soon.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}