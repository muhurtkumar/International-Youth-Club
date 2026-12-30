import ContentGuidelineCards from "./ContentGuidelineCards";

export default function ContentGuidelines() {
  return (
    <section className="w-full border-b border-neutral-200 bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1800px]">
        {/* Section Introduction */}
        <div>
          <p className="text-[11px] font-medium text-neutral-500 sm:text-xs">
            Guidelines
          </p>

          <h2 className="mt-3 text-xl leading-tight font-extrabold tracking-[-0.045em] text-ink-800 sm:text-2xl md:text-3xl lg:text-[40px]">
            Content Guidelines
          </h2>
        </div>

        {/* Content Guidelines */}
        <ContentGuidelineCards />
      </div>
    </section>
  );
}