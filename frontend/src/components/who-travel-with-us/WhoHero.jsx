export default function WhoHero() {
  return (
    <section
      aria-label="Who Travels With Us"
      className="relative bg-[#050505] px-5 pb-8 pt-8 text-center text-white sm:px-8 sm:pb-12 sm:pt-12 lg:px-12 lg:pt-14"
    >
      <div className="mx-auto">
        <h1
          className="font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]"
          style={{ fontSize: "clamp(2rem, 4.2vw, 3.5rem)" }}
        >
          Trusted by India&apos;s Most Influential Voices
        </h1>

        <p className="mx-auto mt-4 text-base leading-relaxed text-neutral-400 sm:text-lg">
          From entrepreneurs to trendsetters, here&apos;s who puts their trust in International
          Youth Club.
        </p>
      </div>
    </section>
  );
}