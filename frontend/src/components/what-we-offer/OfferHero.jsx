import { useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

const reelFrames = [
  {
    src: "/what-we-offer/ganga-aarti.jpg",
    alt: "Ganga Aarti ceremony at Varanasi with glowing brass lamps",
  },
  {
    src: "/what-we-offer/ladakh-milkyway.jpg",
    alt: "Milky Way shining above Ladakh mountains and high-altitude lake",
  },
  {
    src: "/what-we-offer/northern-lights.jpg",
    alt: "Emerald green Northern Lights glowing above Arctic pines",
  },
  {
    src: "/what-we-offer/spiti-winter.jpg",
    alt: "Snow-dusted Himalayan valley in Spiti during winter",
  },
];

function CursorArrow() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-4 -right-5 drop-shadow-md sm:-bottom-5 sm:-right-6 sm:h-7 sm:w-7"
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
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % reelFrames.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <section className="bg-[#050505] px-4 pb-16 pt-14 text-white sm:px-6 sm:pb-20 sm:pt-20 lg:px-10">
      {/* Headline block */}
      <div className="mx-auto max-w-5xl text-center">
        <h1
          className="font-extrabold leading-[1.06] tracking-tight text-white"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.75rem)" }}
        >
          <span className="block">Coolest Experiences</span>
          <span className="relative mt-2 inline-block border border-white/80 px-3 py-0.5 sm:px-5 sm:py-1">
            We&apos;ve Pulled Off
            <CursorArrow />
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          The bucket list experiences people dream of. The adventures we&apos;ve already lived.
        </p>
      </div>

      {/* Featured media reel showcase */}
      <div className="mx-auto mt-12 max-w-[1380px] sm:mt-16">
        <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 sm:max-h-[640px]">
          {reelFrames.map((frame, i) => (
            <img
              key={frame.src}
              src={frame.src}
              alt={frame.alt}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              } ${playing && i === index ? "scale-105" : "scale-100"}`}
            />
          ))}

          {/* Atmospheric dark scrim for control legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25"
          />

          {/* Center play button when paused */}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause experience reel" : "Play experience reel"}
            className={`absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur transition-all duration-200 hover:scale-105 hover:bg-black/75 sm:h-20 sm:w-20 ${
              playing ? "opacity-0 group-hover:opacity-100 focus-visible:opacity-100" : "opacity-100"
            }`}
          >
            {playing ? (
              <Pause size={26} className="fill-white" />
            ) : (
              <Play size={26} className="ml-1 fill-white" />
            )}
          </button>

          {/* Bottom-left play/pause toggle */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause" : "Play"}
                className="grid h-9 w-9 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/75"
              >
                {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
              </button>

              {/* Progress bars */}
              <div className="hidden items-center gap-1.5 sm:flex" aria-label="Reel slides">
                {reelFrames.map((frame, i) => (
                  <button
                    key={frame.src}
                    type="button"
                    aria-label={`Show slide ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1 rounded-full transition-all duration-200 ${
                      i === index ? "w-7 bg-white" : "w-3 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute" : "Mute"}
              className="grid h-9 w-9 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/75"
            >
              {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
