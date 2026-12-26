export default function JobRoleSnapshot({ role, team }) {
  const details = [
    {
      label: "Department",
      value: team,
    },
    {
      label: "Mode",
      value: role.type,
    },
    {
      label: "Base",
      value: role.location,
    },
    {
      label: "Experience",
      value: role.experience,
    },
    {
      label: "Posted",
      value: role.postedDate,
    },
    {
      label: "Seats",
      value: `${role.seats} open`,
    },
  ];

  return (
    <section className="w-full bg-white px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-8 lg:grid-cols-[0.85fr_2.3fr] lg:gap-10">

        {/* Role Description */}
        <div>
          <p className="text-xs font-medium text-neutral-500 sm:text-sm">
            Role snapshot
          </p>

          <p className="mt-5 text-base leading-[1.65] text-neutral-700 sm:text-lg">
            This full time role lives inside our {team} pod. You operate out
            of {role.location} and stay plugged into every trip drop to keep
            experiences sharp.
          </p>
        </div>

        {/* Role Information Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {details.map((detail) => (
            <div
              key={detail.label}
              className="flex min-h-[105px] flex-col justify-center rounded-2xl border border-neutral-200 bg-white px-5 py-4 transition-all duration-300 hover:border-brand-200 hover:shadow-lg sm:min-h-[110px] sm:px-6"
            >
              <p className="text-xs text-neutral-500 sm:text-sm">
                {detail.label}
              </p>

              <h3 className="mt-2 text-lg font-bold tracking-tight text-ink-800 sm:text-xl">
                {detail.value}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}