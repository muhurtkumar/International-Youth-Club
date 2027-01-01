import { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ReelPhone({ reel, tiltClass, visibilityClass = "" }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const hasVideo = Boolean(reel.video);

  useEffect(() => {
    if (!hasVideo) return;
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted, hasVideo]);

  useEffect(() => {
    if (!hasVideo) return;
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying, hasVideo]);

  return (
    <div
      className={`group relative w-[265px] shrink-0 overflow-hidden rounded-[2.6rem] border-[6px] border-[#262629] bg-[#0a0a0c] shadow-[0_30px_80px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:z-30 hover:rotate-0 sm:w-[275px] xl:w-[310px] ${tiltClass} ${visibilityClass}`}
    >
      {/* Top phone notch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-30 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-[#262629]"
      />

      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[2.15rem] bg-neutral-950">
        {hasVideo ? (
          <>
            <video
              ref={videoRef}
              src={reel.video}
              muted={isMuted}
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover"
            />

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? `Pause ${reel.alt}` : `Play ${reel.alt}`}
              className={`absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-200 focus-visible:opacity-100 focus-visible:outline-none ${
                isPlaying
                  ? "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                  : "opacity-100"
              }`}
            >
              <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-white/90 bg-black/45 text-white backdrop-blur-sm transition-transform duration-150 hover:scale-105">
                {isPlaying ? (
                  <Pause size={24} className="fill-white" />
                ) : (
                  <Play size={24} className="ml-1 fill-white" />
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="absolute bottom-4 right-4 z-30 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f472b6]"
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </>
        ) : (
          <img
            src={reel.poster}
            alt={reel.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        )}
      </div>
    </div>
  );
}

export default function DualReelSpotlight({ creator }) {
  const [firstReel, secondReel] = creator.reels ?? [];

  return (
    <article
      aria-labelledby={`creator-${creator.id}`}
      className="relative overflow-hidden bg-[#050505] px-5 text-white sm:px-8 lg:px-12  py-10 sm:py-12 lg:py-14"
    >
      {/* Subtle faint grayscale portrait backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={creator.backdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="mx-auto h-full w-full max-w-[1100px] scale-110 object-cover object-center opacity-[0.08] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/30 to-[#050505]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] lg:gap-10">
        {/* Left column: circular avatar, name, pink role, bio, Instagram button */}
        <div className="max-w-xl">
          <div className="h-32 w-32 overflow-hidden rounded-full border border-white/10 bg-neutral-900 sm:h-36 sm:w-36">
            <img
              src={creator.avatar}
              alt={creator.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <h2
            id={`creator-${creator.id}`}
            className="mt-7 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
          >
            {creator.name}
          </h2>

          <p className="mt-2.5 text-lg font-semibold text-[#f472b6]">
            {creator.role}
          </p>

          <p className="mt-6 max-w-[540px] text-[15px] leading-[1.7] text-neutral-300 sm:text-base">
            {creator.bio}
          </p>

          <div className="mt-9">
            <a
              href={creator.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] whitespace-nowrap items-center gap-2.5 rounded-full bg-[#1a1a1c] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#26262a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f472b6]"
            >
              <InstagramIcon size={18} />
              <span>{creator.handle}</span>
            </a>
          </div>
        </div>

        {/* Right column: two tilted phone-frame reels side-by-side */}
        <div className="relative mx-auto flex w-full items-center justify-center gap-4 py-4 sm:gap-5">
          {firstReel && (
            <ReelPhone
              reel={firstReel}
              tiltClass="sm:rotate-[3deg]"
            />
          )}
          {secondReel && (
            <ReelPhone
              reel={secondReel}
              tiltClass="-rotate-[2deg]"
              visibilityClass="hidden sm:block"
            />
          )}
        </div>
      </div>
    </article>
  );
}
