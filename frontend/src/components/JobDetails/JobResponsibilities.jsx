export default function JobResponsibilities({ role }) {
  const responsibilities = role.responsibilities || [];

  const midpoint = Math.ceil(responsibilities.length / 2);

  const columns = [
    responsibilities.slice(0, midpoint),
    responsibilities.slice(midpoint),
  ];

  return (
    <section className="w-full bg-[#191919] px-5 py-10 text-white sm:px-8 sm:py-12 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-[1800px]">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-[11px] font-medium tracking-wide text-white/45 sm:text-xs">
              What you'll drive
            </p>

            <h2 className="text-xl leading-[1.08] font-extrabold tracking-[-0.045em] text-white sm:text-2xl lg:text-[42px]">
              Make Every Departure{" "}
              <span className="text-brand-500">
                Unforgettable
              </span>
            </h2>
          </div>

          <p className="shrink-0 text-xs text-white/60 lg:pb-2">
            {responsibilities.length} priority{" "}
            {responsibilities.length === 1 ? "motion" : "motions"}
          </p>
        </div>

        {/* Responsibilities Grid */}
        {responsibilities.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            {columns.map((column, columnIndex) => (
              <div key={columnIndex} className="flex flex-col gap-3 md:gap-4">
                {column.map((item, index) => {
                  const itemNumber =
                    columnIndex === 0
                      ? index + 1
                      : midpoint + index + 1;

                  return (
                    <div
                      key={`${itemNumber}-${item}`}
                      className="flex min-h-[62px] items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 transition-all duration-300 hover:border-brand-500/40 hover:bg-white/[0.03] sm:min-h-[68px] sm:px-5 sm:py-3"
                    >
                      <span className="shrink-0 text-[10px] font-bold tabular-nums text-white/40">
                        {String(itemNumber).padStart(2, "0")}
                      </span>

                      <p className="text-[11px] leading-relaxed text-white/90 sm:text-xs">
                        {item}
                      </p>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <p className="py-10 text-center text-xs text-white/50">
            Responsibilities will be updated soon.
          </p>
        )}

      </div>
    </section>
  );
}