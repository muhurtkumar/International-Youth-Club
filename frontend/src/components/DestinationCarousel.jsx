import { memo, useState, useRef, useEffect, useCallback } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Compass } from "lucide-react";

const formatInr = (n) => "₹" + n.toLocaleString("en-IN");

function GhatsArtwork() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-b from-[#1e3d33] via-[#2c5242] to-[#132920]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(233,196,106,0.28),transparent_55%)]" />
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full opacity-35"
        fill="none"
      >
        <path d="M0 230 H400 V300 H0 Z" fill="#0b1d16" />
        <path
          d="M25 230 V165 L48 125 L71 165 V230 Z M95 230 V140 L125 90 L155 140 V230 Z M180 230 V158 L206 118 L232 158 V230 Z M265 230 V135 L298 78 L331 135 V230 Z M348 230 V172 L372 138 L396 172 V230 Z"
          fill="#d9a441"
          fillOpacity="0.4"
        />
        <path
          d="M0 245 Q100 235 200 245 T400 245"
          stroke="#e9c46a"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <path
          d="M0 264 Q100 254 200 264 T400 264"
          stroke="#86efac"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

const DestinationCard = memo(function DestinationCard({ item }) {
  const [failed, setFailed] = useState(false);

  const badgeStyle =
    item.badgeTone === "warm"
      ? "bg-amber-200/95 text-amber-950"
      : "bg-brand-100/95 text-brand-900";

  return (
    <a
      href={`/destinations/${item.slug}`}
      className="group relative block aspect-[4/3.05] w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 to-brand-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:w-[46%] lg:w-[23%]"
    >
      {item.image && !failed ? (
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
            item.imgClass || "object-center"
          }`}
        />
      ) : item.fallbackVariant === "ghats" ? (
        <GhatsArtwork />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-700 to-brand-950 text-white/30">
          <Compass size={48} aria-hidden="true" />
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10"
      />

      {item.badge && (
        <span
          className={`absolute left-3.5 top-3.5 rounded-md px-2.5 py-1 text-xs font-semibold leading-none shadow-sm ${badgeStyle}`}
        >
          {item.badge}
        </span>
      )}

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold leading-snug text-white sm:text-xl">
            {item.title}
          </h3>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white/80 sm:text-[11px]">
            Starting from
          </p>
          <p className="mt-0.5 text-lg font-bold leading-none text-white sm:text-xl tabular-nums">
            {formatInr(item.price)}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/80 text-white transition duration-200 group-hover:border-brand-500 group-hover:bg-brand-600 group-hover:text-white"
        >
          <ArrowUpRight size={18} />
        </span>
      </div>
    </a>
  );
});

export default function DestinationCarousel({
  id,
  titlePrefix,
  titleRest,
  subtitle,
  items,
  viewAllHref = "/explore",
  viewAllLabel = "View All",
}) {
  const scrollerRef = useRef(null);
  const rafRef = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const updatePagination = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = scrollerRef.current;
      if (!el) return;
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      if (maxScroll === 0) {
        setPages(1);
        setPage(0);
        return;
      }
      const stepSize = Math.max(1, el.clientWidth * 0.65);
      const totalPages = Math.max(2, Math.ceil(maxScroll / stepSize) + 1);
      const current = Math.round((el.scrollLeft / maxScroll) * (totalPages - 1));
      setPages(totalPages);
      setPage(Math.max(0, Math.min(totalPages - 1, current)));
    });
  }, []);

  useEffect(() => {
    updatePagination();
    window.addEventListener("resize", updatePagination, { passive: true });
    return () => {
      window.removeEventListener("resize", updatePagination);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [items, updatePagination]);

  const goToPage = (p) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(pages - 1, p));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = pages <= 1 ? 0 : (clamped / (pages - 1)) * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  if (!items || items.length === 0) return null;

  return (
    <section aria-labelledby={id} className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <header className="text-center">
          <h2
            id={id}
            className="text-balance text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl"
          >
            <span className="font-display font-semibold italic">{titlePrefix}</span>
            {titleRest}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-3 max-w-xl text-base text-neutral-600 sm:text-lg">
              {subtitle}
            </p>
          )}
        </header>
      </div>

      <div className="mx-auto mt-10 max-w-[1600px]">
        <div
          ref={scrollerRef}
          onScroll={updatePagination}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-2 sm:gap-6 sm:px-6"
        >
          {items.map((item) => (
            <DestinationCard key={item.slug} item={item} />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2" aria-label="Carousel pages">
          {Array.from({ length: pages }).map((_, p) => (
            <button
              key={p}
              type="button"
              onClick={() => goToPage(p)}
              aria-label={`Go to page ${p + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                p === page ? "bg-brand-500" : "bg-neutral-300 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-6 pr-14 sm:pr-20">
          <a
            href={viewAllHref}
            className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-neutral-900 transition hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:text-[15px]"
          >
            <ArrowUpRight size={17} aria-hidden="true" /> {viewAllLabel}
          </a>
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page === 0}
            className="flex items-center gap-1 whitespace-nowrap text-sm font-medium text-neutral-900 transition hover:text-brand-700 disabled:text-neutral-400 disabled:hover:text-neutral-400 sm:text-[15px]"
          >
            <ChevronLeft size={18} aria-hidden="true" /> Previous
          </button>
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page >= pages - 1}
            className="flex items-center gap-1 whitespace-nowrap text-sm font-medium text-neutral-900 transition hover:text-brand-700 disabled:text-neutral-400 disabled:hover:text-neutral-400 sm:text-[15px]"
          >
            Next <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}