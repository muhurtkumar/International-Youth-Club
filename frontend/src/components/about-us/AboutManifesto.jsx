import founder from "../../assets/about-us/founder.png"; 
const manifestoLines = [
  "We are creators first, operators second.",
  "We believe itineraries should feel like zines.",
  "We travel to move cultures, not just bodies.",
  "We design for the curious, the bold, the restless.",
  "India's New Generation of Travelers",
  "Experiences beyond the ordinary.",
];

export default function AboutManifesto() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2
            className="font-extrabold leading-[1.1] tracking-tight text-neutral-950"
            style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)" }}
          >
            Young. <span className="text-brand-600">Wild.</span> Goated.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-neutral-600 sm:text-[17px]">
            We built International Youth Club as a creative studio disguised as a travel company.
            Our team left boardrooms, picked up cameras, and started capturing culture on the
            road. Every departure is choreographed: limited seats, sharp storytelling, new
            friendships.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl bg-[#141414] p-6 text-white sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.95fr_1fr] lg:gap-12">
            {/* Monochrome studio photo */}
            <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-neutral-800 sm:min-h-[380px]">
              <img
                src={founder}
                alt="International Youth Club founders reviewing trip plans in the studio"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover grayscale"
              />
            </div>

            {/* Manifesto statements */}
            <div className="flex flex-col justify-between py-2">
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-[28px]">
                  Our Manifesto
                </h3>
                <ul className="mt-6 space-y-5 text-[16px] leading-relaxed text-neutral-200 sm:text-[17px]">
                  {manifestoLines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-12 space-y-1 text-sm text-neutral-400">
                <p>Founded 2024 · Base New Delhi · Trips Across India &amp; Abroad</p>
                <p>Made By Creators · Powered By Community</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
