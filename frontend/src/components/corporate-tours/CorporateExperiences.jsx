import { memo, useCallback, useState } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon, MapPin, Users } from "lucide-react";
import { featuredStory, secondaryStories } from "../../data/corporateStories";

function ClientMark({ logo, name, initials }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (logo && !imgFailed) {
    return (
      <div className="inline-flex h-8 w-fit items-center rounded-md border border-brand-100 bg-brand-50/50 px-2.5">
        <img
          src={logo}
          alt={`${name} logo`}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-5 w-auto max-w-[110px] object-contain"
        />
      </div>
    );
  }

  return (
    <span className="inline-flex h-8 items-center rounded-md border border-brand-200/80 bg-brand-50 px-2.5 text-[11px] font-bold tracking-[0.08em] text-brand-700">
      {initials}
    </span>
  );
}

function MediaPlaceholder({ location, label }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_75%_25%,rgba(34,197,94,0.16),transparent_55%),linear-gradient(135deg,#f0fdf4_0%,#dcfce7_100%)] p-6 text-center"
    >
      <span
        aria-hidden="true"
        className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-brand-200 bg-white text-brand-600"
      >
        <ImageIcon size={22} strokeWidth={1.75} />
      </span>
      <p className="mt-3 text-sm font-semibold text-brand-800">{location}</p>
      <p className="mt-1 text-xs text-brand-700/75">Add trip photo in corporateStories.js</p>
    </div>
  );
}

function StoryMeta({ location, groupSize }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs text-neutral-500">
      <span className="inline-flex items-center gap-1 whitespace-nowrap">
        <MapPin size={13} className="shrink-0 text-brand-600" aria-hidden="true" />
        <span>{location}</span>
      </span>
      <span className="inline-flex items-center gap-1 whitespace-nowrap">
        <Users size={13} className="shrink-0 text-brand-600" aria-hidden="true" />
        <span>{groupSize}</span>
      </span>
    </div>
  );
}

function FeaturedStoryCard({ story }) {
  const images = story.images ?? [];
  const hasMultiple = images.length > 1;
  const [index, setIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState({});

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const activeSlide = images[index];
  const showImage = activeSlide?.src && !failedSrcs[activeSlide.src];

  const handleError = useCallback((src) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  }, []);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-200/80 bg-white lg:col-span-7">
      {/* Photo carousel stage */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50 sm:aspect-[16/11] lg:aspect-auto lg:min-h-[280px] lg:flex-1">
        {showImage ? (
          <img
            src={activeSlide.src}
            alt={activeSlide.alt || story.name}
            loading="lazy"
            decoding="async"
            onError={() => handleError(activeSlide.src)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <MediaPlaceholder location={story.location} label={`${story.name} — ${story.location}`} />
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous ${story.name} photo`}
              className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ink-800 backdrop-blur-sm transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next ${story.name} photo`}
              className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ink-800 backdrop-blur-sm transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>

            {/* Pagination dots */}
            <div
              className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1.5 backdrop-blur-sm"
              role="tablist"
              aria-label={`${story.name} gallery slides`}
            >
              {images.map((img, i) => (
                <button
                  key={`${story.id}-dot-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Slide ${i + 1} of ${images.length}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 cursor-pointer rounded-full transition-[width,background-color] duration-200 ${
                    i === index ? "w-5 bg-brand-400" : "w-1.5 bg-white/65 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Light-mode card details */}
      <div className="border-t border-brand-100 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ClientMark logo={story.logo} name={story.name} initials={story.initials} />
          <StoryMeta location={story.location} groupSize={story.groupSize} />
        </div>

        <h3 className="mt-3.5 text-lg font-bold tracking-tight text-ink-800 sm:text-xl">
          {story.name}
        </h3>
        <p className="mt-1.5 text-[14px] leading-relaxed text-neutral-600">{story.description}</p>
      </div>
    </article>
  );
}

function SecondaryStoryCard({ story }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = story.image && !imgFailed;

  return (
    <article className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-brand-200/80 bg-white">
      <div className="aspect-[16/9] w-full overflow-hidden bg-brand-50">
        {showImage ? (
          <img
            src={story.image}
            alt={story.imageAlt || story.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <MediaPlaceholder location={story.location} label={`${story.name} — ${story.location}`} />
        )}
      </div>

      <div className="flex flex-1 flex-col border-t border-brand-100 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <ClientMark logo={story.logo} name={story.name} initials={story.initials} />
          <StoryMeta location={story.location} groupSize={story.groupSize} />
        </div>

        <h3 className="mt-3 text-base font-bold tracking-tight text-ink-800 sm:text-lg">
          {story.name}
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-neutral-600">
          {story.description}
        </p>
      </div>
    </article>
  );
}

function CorporateExperiences() {
  return (
    <section
      id="client-stories"
      aria-labelledby="corporate-experiences-heading"
      className="scroll-mt-20 border-t border-brand-100 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
            <span aria-hidden="true" className="h-px w-8 bg-brand-600" />
            <span>Proven Success</span>
          </div>

          <h2
            id="corporate-experiences-heading"
            className="mt-3 font-extrabold leading-[1.08] tracking-tight text-ink-800 [text-wrap:balance]"
            style={{ fontSize: "clamp(1.85rem, 3.8vw, 2.9rem)" }}
          >
            Experiences We&apos;ve <span className="text-brand-600">Curated</span>
          </h2>
        </div>

        {/* Asymmetric bento showcase */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:grid-cols-12">
          <FeaturedStoryCard story={featuredStory} />

          <div className="flex flex-col gap-5 lg:col-span-5">
            {secondaryStories.map((story) => (
              <SecondaryStoryCard key={story.id} story={story} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(CorporateExperiences);