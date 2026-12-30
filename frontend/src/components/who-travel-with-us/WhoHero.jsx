export default function WhoHero() {
  return (
    <section
      aria-label="Who Travels With Us"
      className="relative bg-[#050505] px-5 pb-12 pt-16 text-center text-white sm:px-8 sm:pb-16 sm:pt-20 lg:px-12 lg:pt-24"
    >
      <div className="mx-auto max-w-5xl">
        <h1
          className="font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]"
          style={{ fontSize: "clamp(2.25rem, 5.4vw, 4.5rem)" }}
        >
          Trusted by India&apos;s Most Influential Voices
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          From entrepreneurs to trendsetters, here&apos;s who puts their trust in International
          Youth Club.
        </p>
      </div>
    </section>
  );
}
