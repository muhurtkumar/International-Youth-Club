import { useEffect, useState } from "react";
import { X } from "lucide-react";

const experiences = [
  {
    id: "ladakh",
    title: "Conquered the Highest Motorable Roads and saw the Milky Way in Ladakh",
    description:
      "Navigating the highest motorable passes, we found ourselves closer to the stars than ever before. The Milky Way wasn't just above us; it felt like we were driving through it.",
    image: "/what-we-offer/ladakh-milkyway.jpg",
    alt: "Milky Way arching above high-altitude Ladakh peaks and lake",
    reverse: false,
    glimpses: [
      { src: "/what-we-offer/ladakh-riders.jpg", alt: "Solo rider on Ladakh canyon highway" },
      { src: "/what-we-offer/ladakh-pass.jpg", alt: "Winding mountain switchbacks in Ladakh" },
      { src: "/what-we-offer/ladakh-milkyway.jpg", alt: "Starry Milky Way night over Ladakh lake" },
      { src: "/what-we-offer/spiti-winter.jpg", alt: "High-altitude Himalayan winter valley" },
    ],
  },
  {
    id: "northern-lights",
    title: "Witnessed the Northern Lights dance above Arctic skies.",
    description:
      "Standing beneath the dancing green and purple lights of the Aurora Borealis, time seemed to stand still. A celestial performance that defies description.",
    image: "/what-we-offer/northern-lights.jpg",
    alt: "Green Northern Lights aurora borealis above dark pine forest",
    reverse: true,
    glimpses: [],
  },
  {
    id: "spiti-winter",
    title: "Drove a 4×4 convoy through Spiti's extreme winter terrain",
    description:
      "In the heart of winter, Spiti transforms into a white wonderland. Our 4×4 convoy conquered the snow-laden trails, revealing the raw, frozen beauty of the Himalayas.",
    image: "/what-we-offer/spiti-winter.jpg",
    alt: "Frozen winter slopes and river bend in Spiti Valley",
    reverse: false,
    glimpses: [],
  },
];

export default function OfferExperiences() {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  return (
    <section className="bg-[#050505] px-5 pb-24 pt-10 text-white sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1400px] space-y-24 sm:space-y-32">
        {experiences.map((exp) => (
          <article key={exp.id}>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Image column */}
              <div className={exp.reverse ? "lg:order-2" : "lg:order-1"}>
                <button
                  type="button"
                  onClick={() => setLightbox({ src: exp.image, alt: exp.alt })}
                  aria-label={`View larger photo: ${exp.title}`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <img
                    src={exp.image}
                    alt={exp.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </div>

              {/* Text column */}
              <div className={exp.reverse ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-6"}>
                <h2
                  className="max-w-xl font-extrabold leading-[1.12] tracking-tight text-white"
                  style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)", textWrap: "balance" }}
                >
                  {exp.title}
                </h2>
                <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-neutral-300 sm:text-[17px]">
                  {exp.description}
                </p>
              </div>
            </div>

            {/* Optional Glimpses horizontal gallery row */}
            {exp.glimpses.length > 0 && (
              <div className="mt-12 sm:mt-14">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-400">
                  Glimpses
                </p>
                <div className="no-scrollbar mt-4 flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
                  {exp.glimpses.map((item) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setLightbox(item)}
                      aria-label={`View glimpse: ${item.alt}`}
                      className="group relative aspect-[16/10] w-[78%] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 sm:w-[46%] lg:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Lightbox modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close photo viewer"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X size={22} />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[86vh] max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
