const stats = [
  { value: "01", label: "OPEN ROLES" },
  { value: "01", label: "TEAMS HIRING" },
  { value: "Full Time", label: "WORK MODES" },
  { value: "On-Site", label: "BASES" },
];

export default function CareersStats() {
  return (
    <section className="w-full border-y border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-[1800px] grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`
              flex min-h-[190px] flex-col items-start
              px-6 py-7 sm:min-h-[210px] sm:px-9 sm:py-8
              lg:min-h-[230px] lg:px-10 lg:py-9
              ${index % 2 !== 0 ? "border-l border-neutral-200" : ""}
              ${index >= 2 ? "border-t border-neutral-200 lg:border-t-0" : ""}
              ${index > 0 && index % 2 === 0 ? "lg:border-l lg:border-neutral-200" : ""}
            `}
          >
            {/* Label */}
            <div>
              <p className="text-xs leading-5 font-medium tracking-[0.12em] text-neutral-500 sm:text-sm">
                {stat.label}
              </p>

              <div className="mt-2 h-[2px] w-14 bg-brand-600" />
            </div>

            {/* Value */}
            <h3 className="mt-12 whitespace-nowrap text-[clamp(2rem,3.5vw,4rem)] leading-none font-normal tracking-[-0.045em] text-brand-700 sm:mt-14">
              {stat.value}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}