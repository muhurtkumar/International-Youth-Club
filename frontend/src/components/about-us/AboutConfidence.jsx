import { ArrowRight } from "lucide-react";

export default function AboutConfidence() {
  return (
    <section className="border-t border-neutral-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-0">
          {/* Left CTA column */}
          <div className="lg:pr-14">
            <h2
              className="font-extrabold leading-[1.1] tracking-tight text-neutral-950"
              style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)" }}
            >
              Travel With <span className="text-brand-600">Confidence</span>
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-neutral-600">
              International Youth Club exists for travellers who value clarity, community, and
              well-planned experiences — without losing the joy of discovery.
            </p>
            <p className="mt-4 text-[16px] text-neutral-600">
              Your next journey deserves more than guesswork.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/upcoming"
                className="inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-[#141414] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                Explore Trips
                <ArrowRight size={15} />
              </a>
              <a
                href="/who"
                className="inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-full border border-neutral-300 bg-white px-7 py-3 text-sm font-semibold text-neutral-900 transition-colors duration-150 hover:border-brand-600 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                Who Travel With Us
              </a>
            </div>
          </div>

          {/* Right quick links column */}
          <div className="space-y-8 border-t border-neutral-200 pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-2">
            <div>
              <a
                href="/upcoming"
                className="text-base font-bold text-neutral-900 transition-colors duration-150 hover:text-brand-700"
              >
                Upcoming trips
              </a>
              <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-neutral-600">
                Browse upcoming community group trips across India and international destinations.
              </p>
            </div>

            <div>
              <a
                href="/testimonials"
                className="text-base font-bold text-neutral-900 transition-colors duration-150 hover:text-brand-700"
              >
                Read experiences
              </a>
              <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-neutral-600">
                Hear directly from travellers who have been on the road with us.
              </p>
            </div>

            <div>
              <a
                href="/contact-us"
                className="inline-flex items-center gap-1.5 text-base font-bold text-brand-600 transition-colors duration-150 hover:text-brand-700"
              >
                Get in touch
                <ArrowRight size={15} />
              </a>
              <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-neutral-600">
                Questions, custom plans, or just want to say hi — we are here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
