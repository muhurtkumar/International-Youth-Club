import { Check } from "lucide-react";
import CareersTeamImage from "../../assets/Careers/careers-team.avif";

export default function CareersCulture() {
  const highlights = [
    "Let's move fast, think big, and make travel unforgettable—together.",
    "Take ownership of your work and drive impact; we value initiative and proactivity.",
  ];

  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-10">

        {/* Left Content */}
        <div className="flex flex-col">
          <h2 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.045em] text-ink-900 sm:text-5xl lg:text-[50px]">
            Creative Studio Vibes.{" "}
            <span className="inline text-brand-500">
                Operational Discipline.
            </span>
          </h2>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
            <p>
              At International Youth Club, we believe travel has the power to inspire, connect, and transform lives. We’re looking for passionate, creative, and driven individuals who want to build meaningful careers in the travel industry.
            </p>

            <p>
              Whether you’re in marketing, sales, operations, developer, content, or trip management, you’ll be part of a collaborative team where your ideas are valued, your growth is supported, and your work helps create unforgettable travel experiences.
            </p>

            <p>
              Join International Youth Club and grow your career while inspiring thousands of journeys across India.
            </p>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col border-l-0 border-neutral-200 lg:border-l lg:pl-10">
          <span className="mb-6 text-xs font-medium text-neutral-500 sm:text-sm">
            How we move
          </span>

          <div className="overflow-hidden rounded-2xl">
            <img
              src={CareersTeamImage}
              alt="Our team collaborating in the office"
              className="aspect-[4/3] w-full object-cover object-center"
              loading="lazy"
            />
          </div>

          {/* Highlights */}
          <div className="mt-6 space-y-4">
            {highlights.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <Check
                  size={17}
                  strokeWidth={2}
                  className="mt-1 shrink-0 text-brand-500"
                />
                <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}