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

export default function TravelerSpotlight({ traveler }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [frameIndex, setFrameIndex] = useState(0);
  const videoRef = useRef(null);

  const frames = traveler.reelFrames ?? [];
  const hasVideo = Boolean(traveler.reelVideo);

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

  useEffect(() => {
    if (hasVideo || !isPlaying || frames.length <= 1) return;
    const timer = setInterval(() => {
      setFrameIndex((i) => (i + 1) % frames.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [isPlaying, frames.length, hasVideo]);

  return (
    <article
      aria-labelledby={`traveler-${traveler.id}`}
      className="relative px-5 pb-20 pt-8 text-white sm:px-8 sm:pb-24 sm:pt-12 lg:px-12 lg:pb-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
        {/* Left column: circular avatar, name, blue role, bio, Instagram button */}
        <div className="max-w-xl">
          <div className="h-32 w-32 overflow-hidden rounded-full border border-white/10 bg-neutral-900 sm:h-36 sm:w-36">
            <img
              src={traveler.avatar}
              alt={traveler.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <h2
            id={`traveler-${traveler.id}`}
            className="mt-7 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
          >
            {traveler.name}
          </h2>

          <p className="mt-2.5 text-lg font-semibold text-[#3b9eff]">
            {traveler.role}
          </p>

          <p className="mt-6 max-w-[540px] text-[15px] leading-[1.7] text-neutral-300 sm:text-base">
            {traveler.bio}
          </p>

          <div className="mt-9">
            <a
              href={traveler.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] whitespace-nowrap items-center gap-2.5 rounded-full bg-[#1a1a1c] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#26262a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b9eff]"
            >
              <InstagramIcon size={18} />
              <span>{traveler.handle}</span>
            </a>
          </div>
        </div>

        {/* Right column: tilted left photo + notched phone reel + tilted right photo */}
        <div className="relative mx-auto flex w-full max-w-[760px] items-center justify-center py-2">
          {/* Left tilted photo card */}
          <div className="relative z-10 -mr-10 hidden aspect-[4/4.6] w-[34%] -rotate-2 overflow-hidden rounded-[1.5rem] border border-white/10 bg-neutral-900 shadow-2xl sm:block">
            <img
              src={traveler.leftPhoto.src}
              alt={traveler.leftPhoto.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Centerpiece phone-frame reel */}
          <div className="group relative z-20 w-[275px] shrink-0 overflow-hidden rounded-[2.6rem] border-[6px] border-[#262629] bg-[#0a0a0c] shadow-[0_30px_80px_rgba(0,0,0,0.85)] sm:w-[310px] lg:w-[330px]">
            {/* Top phone notch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 z-30 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-[#262629]"
            />

            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[2.15rem] bg-neutral-950">
              {hasVideo ? (
                <video
                  ref={videoRef}
                  src={traveler.reelVideo}
                  muted={isMuted}
                  loop
                  playsInline
                  preload="auto"
                  className="h-full w-full object-cover"
                />
              ) : (
                frames.map((frame, i) => (
                  <img
                    key={frame.src}
                    src={frame.src}
                    alt={frame.alt}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                      i === frameIndex
                        ? `${isPlaying ? "scale-105" : "scale-100"} opacity-100`
                        : "pointer-events-none scale-100 opacity-0"
                    }`}
                  />
                ))
              )}

              {/* Play / Pause button overlay */}
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? `Pause ${traveler.name} video` : `Play ${traveler.name} video`}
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

              {/* Sound toggle (mute / unmute) */}
              {hasVideo && (
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="absolute bottom-4 right-4 z-30 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b9eff]"
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              )}
            </div>
          </div>

          {/* Right tilted photo card */}
          <div className="relative z-10 -ml-10 hidden aspect-[4/4.6] w-[34%] rotate-3 overflow-hidden rounded-[1.5rem] border border-white/10 bg-neutral-900 shadow-2xl sm:block">
            <img
              src={traveler.rightPhoto.src}
              alt={traveler.rightPhoto.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
