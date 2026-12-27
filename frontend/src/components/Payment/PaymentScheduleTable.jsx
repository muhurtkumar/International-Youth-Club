export default function PaymentScheduleTable({ payments }) {
  return (
    <div className="mt-3 w-full overflow-hidden rounded-xl border border-neutral-200">

      <table className="w-full table-fixed border-collapse text-left">

        {/* Table Header */}
        <thead>
          <tr className="bg-[#F8F9FA]">
            <th className="w-[39%] border-b border-neutral-200 px-2 py-3 text-[9px] font-medium text-neutral-500 sm:px-5 sm:text-[11px]">
              Days Before Departure
            </th>

            <th className="border-b border-neutral-200 px-2 py-3 text-[9px] font-medium text-neutral-500 sm:px-5 sm:text-[11px]">
              Payment Amount
            </th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {payments.map((payment, index) => (
            <tr
              key={payment.days}
              className={
                index !== payments.length - 1
                  ? "border-b border-neutral-100"
                  : ""
              }
            >
              <td className="break-words px-2 py-3 text-[10px] leading-relaxed font-medium text-ink-800 sm:px-5 sm:text-xs">
                {payment.days}
              </td>

              <td className="break-words px-2 py-3 text-[9px] leading-relaxed text-neutral-600 sm:px-5 sm:text-[11px]">
                {payment.amount}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}