import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import milkyWayImage from "../../assets/what-we-offer/milky_way.avif";
import northernLightsImage from "../../assets/what-we-offer/northern-lights.avif";
import spitiWinterImage from "../../assets/what-we-offer/spitiWinter.avif";
import scubaDivingImage from "../../assets/what-we-offer/scubaDiving.avif";
import laTomatinaImage from "../../assets/what-we-offer/LaTomatina.avif";
import musicFestivalImage from "../../assets/what-we-offer/musicFestival.avif";
import gangaAartiImage from "../../assets/what-we-offer/ganga-aarti.avif";
import kashmirSnowfallImage from "../../assets/what-we-offer/kashmir.avif";
import rainfallImage from "../../assets/what-we-offer/rainfall.avif";
import banarasBoatImage from "../../assets/what-we-offer/banaras-boat.avif";
import gangaAartiCloseupImage from "../../assets/what-we-offer/gangaAarti.avif";
import ladakhRidersImage from "../../assets/what-we-offer/ladakh-riders.avif";
import ladakhPassImage from "../../assets/what-we-offer/ladakh-pass.avif";
import spitiBikersImage from "../../assets/what-we-offer/spitibikers.avif";
import trailsImage from "../../assets/what-we-offer/trails.avif";
import mountainsImage from "../../assets/what-we-offer/mountains.avif";
import randomImage from "../../assets/what-we-offer/random.avif";

const experiences = [
  {
    id: "ladakh",
    title: "Conquered the Highest Motorable Roads and saw the Milky Way in Ladakh",
    description:
      "Navigating the highest motorable passes, we found ourselves closer to the stars than ever before. The Milky Way wasn't just above us; it felt like we were driving through it.",
    image: milkyWayImage,
    alt: "Milky Way arching above high-altitude Ladakh peaks and lake",
    reverse: false,
    glimpses: [
      { src: ladakhRidersImage, alt: "Solo rider on Ladakh canyon highway" },
      { src: ladakhPassImage, alt: "Winding mountain switchbacks in Ladakh" },
      { src: spitiBikersImage, alt: "Bikers riding through Spiti Valley" },
      { src: trailsImage, alt: "Scenic hiking trails in the mountains" },
      { src: mountainsImage, alt: "Snow-capped mountains under a blue sky" },
      { src: randomImage, alt: "Random scenic landscape" },
    ],
  },
  {
    id: "northern-lights",
    title: "Witnessed the Northern Lights dance above Arctic skies.",
    description:
      "Standing beneath the dancing green and purple lights of the Aurora Borealis, time seemed to stand still. A celestial performance that defies description.",
    image: northernLightsImage,
    alt: "Green Northern Lights aurora borealis above dark pine forest",
    reverse: true,
    glimpses: [],
  },
  {
    id: "spiti-winter",
    title: "Drove a 4×4 convoy through Spiti's extreme winter terrain",
    description:
      "In the heart of winter, Spiti transforms into a white wonderland. Our 4×4 convoy conquered the snow-laden trails, revealing the raw, frozen beauty of the Himalayas.",
    image: spitiWinterImage,
    alt: "Frozen winter slopes and river bend in Spiti Valley",
    reverse: false,
    glimpses: [],
  },
  {
    id: "scuba-diving",
    title: "Dived deep and met the underwater world face-to-face.",
    description:
      "Descending into the blue, we entered a silent world teeming with life. Face-to-face with vibrant coral reefs and marine giants, we discovered a universe beneath the waves.",
    image: scubaDivingImage,
    alt: "Two scuba divers holding hands underwater surrounded by bubbles",
    reverse: true,
    glimpses: [],
  },
  {
    id: "la-tomatina",
    title: "Joined the world's biggest tomato fight at La Tomatina.",
    description:
      "Paint the town red took on a literal meaning. Amidst the chaos of flying tomatoes, we found laughter, camaraderie, and a memory that will last a lifetime.",
    image: laTomatinaImage,
    alt: "Travelers laughing covered in tomatoes during La Tomatina festival",
    reverse: false,
    glimpses: [],
  },
  {
    id: "ziro-valley",
    title: "Grooved at India's most iconic open-air music festival in Ziro Valley.",
    description:
      "Music echoed through the lush hills of Arunachal Pradesh. At Ziro, we didn't just listen to music; we lived it, surrounded by nature and good vibes.",
    image: musicFestivalImage,
    alt: "Vocalist performing live on an open-air mountain music festival stage",
    reverse: true,
    glimpses: [],
  },
  {
    id: "dev-deepawali",
    title: "Lit diyas at Banaras's iconic Dev Deepawali",
    description:
      "As millions of diyas illuminated the ghats of Banaras, the river Ganges reflected a sky full of stars. A spiritual spectacle that warms the soul.",
    image: gangaAartiImage,
    alt: "Priests performing evening Ganga Aarti during Dev Deepawali in Varanasi",
    reverse: false,
    glimpses: [
      { src: banarasBoatImage, alt: "Wooden boat crossing the misty Ganges at Varanasi dusk" },
      { src: gangaAartiCloseupImage, alt: "Evening aarti lamps glowing at Varanasi ghats" },
    ],
  },
  {
    id: "kashmir-snowfall",
    title: "Witnessed dreamy snowfall in the valleys of Kashmir.",
    description:
      "Soft flakes falling on pine trees, turning the valley into a scene from a fairytale. Kashmir in winter is not just a destination; it's an emotion.",
    image: kashmirSnowfallImage,
    alt: "Snow-covered pine forest and wooden cottages in Kashmir valley",
    reverse: true,
    glimpses: [],
  },
  {
    id: "mawsynram-rain",
    title: "Experienced rainfall in the wettest place on Earth.",
    description:
      "Embracing the relentless rains of Mawsynram. Here, rain isn't an inconvenience; it's the lifeblood of the lush, green landscapes.",
    image: rainfallImage,
    alt: "Heavy monsoon rainfall pouring over dense green hills of Mawsynram",
    reverse: false,
    glimpses: [],
  },
];

function GlimpsesRow({ items }) {
  const scrollerRef = useRef(null);
  const [edges, setEdges] = useState({ left: false, right: false, overflow: false });

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth <= 0) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setEdges({
      overflow: maxScroll > 4,
      left: el.scrollLeft > 4,
      right: el.scrollLeft < maxScroll - 4,
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(updateEdges, 0);
    window.addEventListener("resize", updateEdges);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateEdges);
    };
  }, [items.length, updateEdges]);

  const scrollByDir = (dir) => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth <= 0) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: "smooth" });
  };

  return (
    <div className="mt-6 sm:mt-8 lg:mt-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400 sm:text-xs">
        Glimpses
      </p>
      <div className="group relative mt-3 lg:mt-4">
        <div
          ref={scrollerRef}
          onScroll={updateEdges}
          className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:gap-4 sm:px-8 lg:mx-0 lg:gap-5 lg:px-0"
        >
          {items.map((item) => (
            <div
              key={item.src}
              className="relative aspect-[16/10] w-[52%] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-neutral-900 sm:w-[44%] lg:w-[29%] lg:rounded-2xl"
            >
              <img
                src={item.src}
                alt={item.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-[scale,transform] duration-500 ease-out hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>

        {edges.overflow && (
          <>
            <button
              type="button"
              onClick={() => scrollByDir(-1)}
              disabled={!edges.left}
              aria-label="Scroll glimpses left"
              className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/15 bg-black/70 text-white opacity-0 backdrop-blur-sm transition-all duration-200 hover:bg-black/90 focus-visible:opacity-100 disabled:cursor-default group-hover:opacity-100 disabled:group-hover:opacity-40 sm:grid"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollByDir(1)}
              disabled={!edges.right}
              aria-label="Scroll glimpses right"
              className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/15 bg-black/70 text-white opacity-0 backdrop-blur-sm transition-all duration-200 hover:bg-black/90 focus-visible:opacity-100 disabled:cursor-default group-hover:opacity-100 disabled:group-hover:opacity-40 sm:grid"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function OfferExperiences() {
  return (
    <section className="bg-[#050505] px-5 pb-20 pt-8 text-white sm:px-8 lg:px-8 lg:pb-24 lg:pt-10">
      <div className="mx-auto max-w-[1440px] space-y-14 sm:space-y-20 lg:space-y-28">
        {experiences.map((exp) => (
          <article key={exp.id}>
            <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-2 lg:gap-12">
              {/* Image column */}
              <div className={exp.reverse ? "lg:order-2" : "lg:order-1"}>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">
                  <img
                    src={exp.image}
                    alt={exp.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-[scale,transform] duration-500 ease-out hover:scale-[1.02]"
                  />
                  {/* Mobile-only bottom scrim and overlaid title */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent lg:hidden"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 bottom-4 text-left text-[18px] font-extrabold leading-[1.2] tracking-tight text-white sm:inset-x-5 sm:bottom-5 sm:text-[22px] lg:hidden"
                  >
                    {exp.title}
                  </span>
                </div>
              </div>

              {/* Text column */}
              <div className={exp.reverse ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-2"}>
                <h2 className="sr-only font-extrabold leading-[1.16] tracking-tight text-white lg:not-sr-only lg:block lg:text-[34px] xl:text-[40px]">
                  {exp.title}
                </h2>
                <p className="max-w-2xl text-[13.5px] leading-[1.55] text-neutral-300 sm:text-[15px] lg:mt-5 lg:text-[17px] lg:leading-[1.6] xl:text-[19px]">
                  {exp.description}
                </p>
              </div>
            </div>

            {/* Optional Glimpses horizontal scrollable row */}
            {exp.glimpses.length > 0 && <GlimpsesRow items={exp.glimpses} />}
          </article>
        ))}
      </div>

      {/* Closing CTA */}
      <div className="mx-auto max-w-3xl pb-6 pt-20 text-center sm:pt-24 lg:pb-8 lg:pt-28">
        <p className="text-base italic text-neutral-400 sm:text-lg lg:text-xl">
          ...and many more unforgettable experiences as we continue our journey.
        </p>
        <p className="mt-5 text-base font-medium text-white sm:text-lg lg:text-xl">
          interested? to travel with us{" "}
          <Link
            to="/contact-us"
            className="text-brand-400 underline underline-offset-4 transition-colors hover:text-brand-300"
          >
            get in touch
          </Link>{" "}
          asap!
        </p>
      </div>
    </section>
  );
}