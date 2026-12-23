import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";
import { featuredBanners } from "../../data/banners";

const CLONES_PER_SIDE = 2;
const AUTO_INTERVAL_MS = 2000;
const TRANSITION_MS = 850;
const EASE_CURVE = "cubic-bezier(0.4, 0, 0.2, 1)";

export default function DestinationBannerCarousel({ items = featuredBanners }) {
  const count = items.length;
  const extended = useMemo(() => {
    if (items.length === 0) return [];
    const head = items.slice(-CLONES_PER_SIDE);
    const tail = items.slice(0, CLONES_PER_SIDE);
    return [...head, ...items, ...tail];
  }, [items]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [slidePct, setSlidePct] = useState(88);
  const [failedImages, setFailedImages] = useState(() => new Set());

  const trackRef = useRef(null);
  const indexRef = useRef(CLONES_PER_SIDE);
  const slidePctRef = useRef(88);
  const lockRef = useRef(false);
  const autoTimerRef = useRef(null);
  const fallbackTimerRef = useRef(null);

  const applyTransform = useCallback((idx, pct, animate) => {
    const el = trackRef.current;
    if (!el) return;
    const peekPct = (100 - pct) / 2;
    const offsetPct = peekPct - idx * pct;
    el.style.transition = animate ? `transform ${TRANSITION_MS}ms ${EASE_CURVE}` : "none";
    el.style.transform = `translate3d(${offsetPct}%, 0, 0)`;
    if (!animate) {
      // Force synchronous layout flush so the non-animated jump commits before any next transition
      void el.getBoundingClientRect();
    }
  }, []);

  const stopAuto = useCallback(() => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const normalizeIndex = useCallback(() => {
    let idx = indexRef.current;
    let jumped = false;

    if (idx >= CLONES_PER_SIDE + count) {
      idx -= count;
      jumped = true;
    } else if (idx < CLONES_PER_SIDE) {
      idx += count;
      jumped = true;
    }

    if (jumped) {
      indexRef.current = idx;
      applyTransform(idx, slidePctRef.current, false);
    }

    setActiveSlide((idx - CLONES_PER_SIDE + count) % count);
    lockRef.current = false;
  }, [count, applyTransform]);

  const scheduleNextRef = useRef(null);

  const step = useCallback(
    (delta, isManual = false) => {
      if (count <= 1) return;

      // Cancel any scheduled auto step before advancing
      stopAuto();

      // If clicked while mid-transition, finish/snap current position first so rapid clicks never break
      if (lockRef.current) {
        if (fallbackTimerRef.current) {
          clearTimeout(fallbackTimerRef.current);
          fallbackTimerRef.current = null;
        }
        normalizeIndex();
      }

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      const nextIdx = indexRef.current + delta;
      indexRef.current = nextIdx;
      lockRef.current = !prefersReduced;

      applyTransform(nextIdx, slidePctRef.current, !prefersReduced);

      if (prefersReduced) {
        normalizeIndex();
        if (!isManual) scheduleNextRef.current?.();
        return;
      }

      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = setTimeout(() => {
        fallbackTimerRef.current = null;
        normalizeIndex();
        scheduleNextRef.current?.();
      }, TRANSITION_MS + 80);
    },
    [count, stopAuto, normalizeIndex, applyTransform]
  );

  // Schedule the next auto-advance AFTER the current slide settles (never stops on cursor hover)
  const scheduleNext = useCallback(() => {
    stopAuto();
    if (count <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    autoTimerRef.current = setTimeout(() => {
      if (document.hidden) {
        scheduleNextRef.current?.();
        return;
      }
      step(1, false);
    }, AUTO_INTERVAL_MS);
  }, [count, stopAuto, step]);

  useEffect(() => {
    scheduleNextRef.current = scheduleNext;
  }, [scheduleNext]);

  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    normalizeIndex();
    scheduleNext();
  };

  // Sync responsive slide width and keep track positioned cleanly
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      const nextPct = mq.matches ? 88 : 90;
      slidePctRef.current = nextPct;
      setSlidePct(nextPct);
      applyTransform(indexRef.current, nextPct, false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [applyTransform]);

  // Start infinite auto-advance loop on mount, never paused by cursor movement
  useEffect(() => {
    applyTransform(indexRef.current, slidePctRef.current, false);
    scheduleNext();
    return () => {
      stopAuto();
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };
  }, [applyTransform, scheduleNext, stopAuto]);

  if (count === 0) return null;

  const handleImgError = (src) => {
    setFailedImages((prev) => {
      if (prev.has(src)) return prev;
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  };

  return (
    <section
      aria-label="Featured destinations banner"
      aria-roledescription="carousel"
      className="bg-white py-8 sm:py-12"
    >
      <div className="relative w-full overflow-hidden">
        <div
          ref={trackRef}
          onTransitionEnd={handleTransitionEnd}
          style={{ backfaceVisibility: "hidden" }}
          className="flex will-change-transform"
        >
          {extended.map((banner, i) => {
            const isFailed = failedImages.has(banner.image);
            const isClone = i < CLONES_PER_SIDE || i >= CLONES_PER_SIDE + count;
            const isActive = !isClone && i - CLONES_PER_SIDE === activeSlide;

            return (
              <div
                key={`${banner.id}-${i}`}
                style={{ width: `${slidePct}%` }}
                className="shrink-0 px-1.5 sm:px-2.5"
                aria-hidden={isClone ? "true" : undefined}
              >
                <a
                  href={`/trips/${banner.slug}`}
                  tabIndex={isActive ? 0 : -1}
                  className="group relative block h-[220px] w-full overflow-hidden rounded-xl bg-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:h-[300px] sm:rounded-2xl lg:h-[360px]"
                >
                  {!isFailed ? (
                    <img
                      src={banner.image}
                      alt={banner.alt}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => handleImgError(banner.image)}
                      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-end bg-gradient-to-br from-brand-700 to-brand-900 pr-16 text-white/30">
                      <Compass size={120} aria-hidden="true" />
                    </div>
                  )}

                  {/* Scrim overlay for crisp legibility and green-white harmony */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${banner.overlayClass}`}
                  />

                  {/* Editorial banner typography */}
                  <div className="relative flex h-full flex-col justify-center px-6 sm:px-12 lg:px-20">
                    {banner.kicker && (
                      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.28em] text-[#f4d58d] sm:mb-2 sm:text-sm">
                        {banner.kicker}
                      </p>
                    )}

                    <div className="relative inline-flex w-fit items-center">
                      <h3
                        className={`text-[3rem] leading-[0.95] sm:text-[5rem] lg:text-[7rem] ${banner.titleClass}`}
                      >
                        {banner.title}
                      </h3>

                      {banner.stickers?.length > 0 && (
                        <div className="ml-2 flex flex-col items-start gap-1 sm:-ml-4 sm:mt-8 lg:-ml-6 lg:mt-12">
                          {banner.stickers.map((word, idx) => (
                            <span
                              key={word}
                              className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] shadow-sm sm:px-3 sm:py-1 sm:text-sm lg:text-lg ${
                                idx === 0 ? "-rotate-3" : "-rotate-2 translate-x-1"
                              } ${banner.stickerClass}`}
                            >
                              {word}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <p className="mt-2 max-w-[260px] text-[10px] font-semibold uppercase tracking-[0.26em] text-white/95 sm:mt-3 sm:max-w-none sm:text-sm lg:text-base lg:tracking-[0.34em]">
                      {banner.subtitle}
                    </p>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom right Previous / Next controls */}
      <div className="mx-auto mt-5 flex max-w-[1600px] items-center justify-end gap-6 px-4 pr-16 sm:mt-6 sm:px-6 sm:pr-20">
        <button
          type="button"
          onClick={() => step(-1, true)}
          className="flex items-center gap-1 whitespace-nowrap text-sm font-medium text-neutral-900 transition hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:text-[15px]"
        >
          <ChevronLeft size={18} aria-hidden="true" /> Previous
        </button>
        <button
          type="button"
          onClick={() => step(1, true)}
          className="flex items-center gap-1 whitespace-nowrap text-sm font-medium text-neutral-900 transition hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:text-[15px]"
        >
          Next <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
