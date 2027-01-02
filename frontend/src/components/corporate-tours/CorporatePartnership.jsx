import { memo, useState } from "react";
import { ArrowRight, CheckCircle2, Image as ImageIcon } from "lucide-react";
import partner1 from "../../assets/who-travel-with-us/ashneer (2).avif";
import partner2 from "../../assets/who-travel-with-us/ashneer (1).avif";
import partner3 from "../../assets/who-travel-with-us/ashneer (2).avif";

// Swap in your local photos from frontend/src/assets/corporate-tours/ when ready, e.g.:
// import partner1 from "../../assets/corporate-tours/partner-1.avif";
// import partner2 from "../../assets/corporate-tours/partner-2.avif";
// import partner3 from "../../assets/corporate-tours/partner-3.avif";

const PARTNERSHIP_POINTS = [
  "Programs tailored to leadership OKRs and HR goals",
  "Transparent cost structuring and vendor management",
  "Dedicated on-ground operations managers",
  "Complete GST invoicing and corporate compliance docs",
];

const DEFAULT_PHOTOS = [
  { src: partner1, alt: "Corporate team overlooking Himalayan peaks", label: "Mountain Retreats" },
  { src: partner2, alt: "Team selfie during a corporate offsite", label: "Team Bonding" },
  { src: partner3, alt: "Sunlight filtering through tall pine forest canopy", label: "Nature Escapes" },
];

function CollageTile({ src, alt, label, className }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-brand-200/80 bg-brand-50 ${className}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_75%_25%,rgba(34,197,94,0.16),transparent_55%),linear-gradient(135deg,#f0fdf4_0%,#dcfce7_100%)] p-4 text-center"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-200 bg-white text-brand-600"
          >
            <ImageIcon size={17} strokeWidth={1.75} />
          </span>
          <p className="mt-2 text-xs font-semibold text-brand-800">{label}</p>
        </div>
      )}
    </div>
  );
}

function CorporatePartnership({ photos = DEFAULT_PHOTOS }) {
  const [topLeft, bottomLeft, rightCenter] = photos;

  return (
    <section
      aria-labelledby="corporate-partnership-heading"
      className="border-t border-brand-100 bg-white py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline, intro, checklist & CTA */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
              <span aria-hidden="true" className="h-px w-8 bg-brand-600" />
              <span>Strategic Partnership</span>
            </div>

            <h2
              id="corporate-partnership-heading"
              className="mt-3 font-extrabold leading-[1.08] tracking-tight text-ink-800 [text-wrap:balance]"
              style={{ fontSize: "clamp(1.9rem, 2.6vw, 2.5rem)" }}
            >
              Engineer Your <span className="block">Next Corporate</span>{" "}
              <span className="block text-brand-600">Milestone</span>
            </h2>

            <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-neutral-600">
              Provide us with your key objectives, estimated headcount, and budget parameters. Our
              enterprise team will return a structured proposal within 24 hours.
            </p>

            <ul className="mt-6 space-y-3">
              {PARTNERSHIP_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14px] leading-snug text-neutral-700"
                >
                  <CheckCircle2
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-brand-600"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <a
              href="#execution-playbook"
              className="group mt-7 inline-flex min-h-[44px] w-fit items-center gap-2 whitespace-nowrap rounded-md border border-brand-600 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-700 transition-colors duration-150 hover:bg-brand-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              <span>How We Work</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </a>

            <p className="mt-6 text-xs text-neutral-500">
              24/7 dedicated travel desk · Compliant billing · Proactive updates
            </p>
          </div>

          {/* Right column: Compact staggered 3-photo collage */}
          <div className="grid grid-cols-2 items-center gap-3.5 sm:gap-4 lg:col-span-7">
            <div className="flex flex-col gap-3.5 sm:gap-4">
              {topLeft && (
                <CollageTile
                  {...topLeft}
                  className="h-[165px] sm:h-[195px] lg:h-[205px]"
                />
              )}
              {bottomLeft && (
                <CollageTile
                  {...bottomLeft}
                  className="h-[165px] sm:h-[195px] lg:h-[205px]"
                />
              )}
            </div>

            {rightCenter && (
              <CollageTile
                {...rightCenter}
                className="h-[175px] sm:h-[205px] lg:h-[225px]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(CorporatePartnership);