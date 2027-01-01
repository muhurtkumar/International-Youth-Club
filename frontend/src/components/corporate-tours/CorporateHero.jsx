import { memo } from "react";
import { Star } from "lucide-react";

const HERO_STATS = [
  { value: "500+", label: "Group experiences" },
  { value: "100+", label: "Destinations" },
  { value: "4.9", label: "Client rating", icon: true },
  { value: "24/7", label: "Support" },
];

function CorporateHero({ bgImage = "" }) {
  return (
    <div className="bg-white px-2.5 pb-6 sm:px-4 sm:pb-8 lg:px-5">
      <section aria-label="Corporate Travel"
        className="relative flex min-h-[540px] items-center justify-center overflow-hidden rounded-b-[1.5rem] bg-[#18162a] text-white sm:min-h-[600px] sm:rounded-b-[2rem] lg:min-h-[680px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(139,92,246,0.35),transparent_52%),radial-gradient(circle_at_15%_40%,rgba(59,130,246,0.28),transparent_48%),linear-gradient(180deg,#231c3d_0%,#141624_55%,#0c0d14_100%)]"
        />

        {bgImage && (
          <img
            src={bgImage}
            alt=""
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/45 to-black/75"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pb-20 pt-16 text-center sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 lg:pb-28">
          <div className="flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-white/90 sm:gap-4 sm:text-xs">
            <span aria-hidden="true" className="h-px w-8 bg-white/40 sm:w-12" />
            <span className="uppercase">International Youth Club MICE</span>
            <span aria-hidden="true" className="h-px w-8 bg-white/40 sm:w-12" />
          </div>

          <h1
            className="mx-auto mt-5 max-w-4xl font-extrabold leading-[1.04] tracking-tight text-white [text-wrap:balance]"
            style={{ fontSize: "clamp(2.5rem, 6.4vw, 5.25rem)" }}
          >
            Corporate Travel,
            <span className="block text-[#64af63]">Elevated.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-neutral-100/95 sm:mt-6 sm:text-lg">
            Offsites, MICE experiences, and leadership residencies that blend strategic business
            goals with impactful team culture and flawless execution.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <a
              href="/contact-us"
              className="inline-flex min-h-[46px] w-full max-w-[260px] whitespace-nowrap items-center justify-center rounded-md bg-white px-7 py-3 text-xs font-bold uppercase tracking-[0.08em] text-neutral-950 transition-colors duration-150 hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48d1e6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141624] sm:w-auto sm:max-w-none"
            >
              Plan My Offsite
            </a>
            <a
              href="#client-stories"
              className="inline-flex min-h-[46px] w-full max-w-[260px] whitespace-nowrap items-center justify-center rounded-md border border-white/60 bg-black/25 px-7 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:max-w-none"
            >
              Client Stories
            </a>
          </div>

          <dl className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm sm:mt-12 sm:gap-x-7 sm:text-[15px]">
            {HERO_STATS.map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-x-5 sm:gap-x-7">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-4 w-px bg-white/30 sm:block"
                  />
                )}
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="flex items-center gap-1 font-bold tabular-nums text-white">
                    <span>{stat.value}</span>
                    {stat.icon && (
                      <Star size={13} className="fill-white text-white" aria-hidden="true" />
                    )}
                  </dd>
                  <span className="text-neutral-200/90">{stat.label}</span>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}

export default memo(CorporateHero);