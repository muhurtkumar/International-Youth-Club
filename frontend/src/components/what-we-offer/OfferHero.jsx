import { useState, useEffect } from "react";
import { Play } from "lucide-react";
import OFFER_VIDEO_SRC from "../../assets/what-we-offer/offer-video.mp4";
import OFFER_VIDEO_POSTER from "../../assets/what-we-offer/thumbnail-1.avif";

function CursorArrow() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-full -mt-1 ml-0.5 drop-shadow-md sm:h-7 sm:w-7"
    >
      <path
        d="M4 3 L20 11.2 L12.4 13.4 L9.6 21 Z"
        fill="#4ade80"
        stroke="#050505"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function OfferHero() {
  const [swept, setSwept] = useState(false);
  const [faded, setFaded] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const instant = setTimeout(() => {
        setSwept(true);
        setFaded(true);
      }, 0);
      return () => clearTimeout(instant);
    }

    const sweepTimer = setTimeout(() => setSwept(true), 180);
    const fadeTimer = setTimeout(() => setFaded(true), 1250);
    return () => {
      clearTimeout(sweepTimer);
      clearTimeout(fadeTimer);
    };
  }, []);

  return (
    <section className="bg-[#050505] px-4 pb-16 pt-14 text-white sm:px-6 sm:pb-20 sm:pt-20 lg:px-10">
      {/* Headline block */}
      <div className="mx-auto max-w-5xl text-center">
        <h1
          className="font-extrabold leading-[1.06] tracking-tight text-white"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.75rem)" }}
        >
          <span className="block">Coolest Experiences</span>
          <span className="relative mt-2 inline-block px-3 py-0.5 sm:px-5 sm:py-1">
            {/* Static white selection frame */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border border-white/85"
            />
            {/* Translucent sweep highlight that drags across on load and fades out */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out ${
                faded ? "opacity-0" : "opacity-90"
              }`}
            >
              <span
                className={`block h-full bg-brand-400/20 transition-[width] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  swept ? "w-full" : "w-0"
                }`}
              />
            </span>
            {/* Cursor arrow + soft vertical edge sweeping from left to right */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 w-0 transition-[left] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                swept ? "left-full" : "left-0"
              }`}
            >
              <span
                className={`absolute inset-y-0 left-0 w-[2px] bg-brand-400 shadow-[0_0_12px_2px_rgba(74,222,128,0.6)] transition-opacity duration-500 ease-out ${
                  faded ? "opacity-0" : "opacity-100"
                }`}
              />
              <CursorArrow />
            </span>
            <span className="relative z-10">We&apos;ve Pulled Off</span>
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          The bucket list experiences people dream of. The adventures we&apos;ve already lived.
        </p>
      </div>

      {/* Lazy-loaded video showcase: renders only the thumbnail until clicked */}
      <div className="mx-auto mt-12 max-w-[1380px] sm:mt-16">
        <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 sm:max-h-[640px]">
          {showVideo ? (
            <video
              src={OFFER_VIDEO_SRC}
              poster={OFFER_VIDEO_POSTER}
              controls
              autoPlay
              playsInline
              preload="none"
              onError={() => setShowVideo(false)}
              className="h-full w-full bg-black object-cover"
            />
          ) : (
            <button
              type="button"
              onClick={() => setShowVideo(true)}
              aria-label="Play experience video"
              className="relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <img
                src={OFFER_VIDEO_POSTER}
                alt="Ganga Aarti ceremony at Varanasi with glowing brass lamps"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-black/20"
              />
              <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/35 bg-black/50 text-white backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-black/70 sm:h-20 sm:w-20">
                <Play size={28} className="ml-1 fill-white" />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
