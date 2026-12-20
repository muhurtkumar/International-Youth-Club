const pillars = [
  {
    title: "Minimal Chaos",
    description:
      "We strip itineraries down to what matters — immersive experiences, grounded interactions, and razor-sharp logistics.",
  },
  {
    title: "Bold Expression",
    description:
      "Trips that feel like editorials. High-contrast aesthetics, louder energy, and memories that stay in grayscale and gold.",
  },
  {
    title: "Human Stories",
    description:
      "Every route is driven by people. Hosts who are community builders, and travellers who become collaborators.",
  },
];

export default function AboutIntro() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-0">
          {/* Left story column */}
          <div className="lg:pr-14">
            <h2
              className="max-w-lg font-extrabold leading-[1.12] tracking-tight text-neutral-900"
              style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)", textWrap: "balance" }}
            >
              India&apos;s New Age <span className="text-brand-600">Youth</span> Travel Brand
            </h2>

            <div className="mt-7 max-w-lg space-y-5 text-[16px] leading-relaxed text-neutral-600">
              <p>Travel isn&apos;t a checkbox, it&apos;s culture.</p>
              <p>
                We craft journeys with a monochrome lens — minimal, bold, unforgettable,
                immersive.
              </p>
              <p>Our storytelling lives in the moments between departure and arrival.</p>
              <p>
                We believe in the power of travel to transform perspectives, to create
                connections, and to inspire change.
              </p>
            </div>
          </div>

          {/* Right pillars column */}
          <div className="space-y-9 border-t border-neutral-200 pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-2">
            {pillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-xl font-bold tracking-tight text-neutral-900">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-neutral-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
