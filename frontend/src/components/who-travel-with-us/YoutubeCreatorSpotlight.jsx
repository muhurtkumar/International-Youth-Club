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

export default function YoutubeCreatorSpotlight({ creator }) {
  const [embedActive, setEmbedActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const hasLocalVideo = Boolean(creator.video);
  const hasEmbed = Boolean(creator.youtubeEmbedUrl);

  useEffect(() => {
    if (!hasLocalVideo) return;
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted, hasLocalVideo]);

  useEffect(() => {
    if (!hasLocalVideo) return;
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying, hasLocalVideo]);

  return (
    <article
      aria-labelledby={`creator-${creator.id}`}
      className="relative overflow-hidden bg-[#050505] px-5 text-white sm:px-8  lg:px-12 py-10 sm:py-12 lg:py-14"
    >
      {/* Subtle faint grayscale portrait backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={creator.backdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="mx-auto h-full w-full max-w-[1100px] scale-110 object-cover object-center opacity-[0.1] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/30 to-[#050505]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
        {/* Left column: 16:9 YouTube video card */}
        <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
          {hasLocalVideo ? (
            <>
              <video
                ref={videoRef}
                src={creator.video}
                muted={isMuted}
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? `Pause ${creator.name} video` : `Play ${creator.name} video`}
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
                className="absolute bottom-4 right-4 z-30 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4444]"
              >
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
            </>
          ) : hasEmbed && embedActive ? (
            <iframe
              src={creator.youtubeEmbedUrl}
              title={creator.videoTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : hasEmbed ? (
            <button
              type="button"
              onClick={() => setEmbedActive(true)}
              aria-label={`Play ${creator.videoTitle}`}
              className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4444]"
            >
              <img
                src={creator.thumbnail}
                alt={creator.videoTitle}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>
          ) : (
            <a
              href={creator.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Watch ${creator.videoTitle} on YouTube`}
              className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4444]"
            >
              <img
                src={creator.thumbnail}
                alt={creator.videoTitle}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>
          )}
        </div>

        {/* Right column: circular avatar, name, red role, bio, Instagram button */}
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

          <p className="mt-2.5 text-lg font-semibold text-[#ef4444]">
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
              className="inline-flex min-h-[48px] whitespace-nowrap items-center gap-2.5 rounded-full bg-[#1a1a1c] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#26262a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4444]"
            >
              <InstagramIcon size={18} />
              <span>{creator.handle}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
