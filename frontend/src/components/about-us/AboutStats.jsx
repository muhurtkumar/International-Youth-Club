const stats = [
  { value: "100%", label: "Satisfaction rate" },
  { value: "20+", label: "Destinations scouted" },
  { value: "10,000+", label: "Travellers hosted" },
  { value: "4.9/5", label: "Google rating" },
  { value: "20.5K+", label: "Community" },
];

export default function AboutStats() {
  return (
    <section aria-label="Key milestones" className="border-y border-neutral-200 bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((item) => (
            <div key={item.label}>
              <p className="text-3xl font-extrabold tracking-tight text-neutral-950 tabular-nums sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm text-neutral-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
