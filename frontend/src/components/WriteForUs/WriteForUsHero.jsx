export default function WriteForUsHero() {
  return (
    <section className="w-full border-b border-neutral-200 bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto flex max-w-[1800px] flex-col items-center text-center">

        {/* Section Label */}
        <p className="text-[11px] font-medium text-neutral-500 sm:text-xs">
          Guest Contributors
        </p>

        {/* Main Heading */}
        <h1 className="mt-2 text-3xl leading-[1.05] font-extrabold tracking-[-0.055em] text-ink-800 sm:text-4xl md:text-6xl lg:text-[66px]">
          Write for Us
        </h1>

        {/* Description */}
        <p className="mt-3 max-w-[850px] text-xs leading-relaxed text-neutral-600 sm:text-sm md:text-base lg:text-md">
          Share your travel stories, insights, and expertise with our
          community of passionate travelers
        </p>

      </div>
    </section>
  );
}