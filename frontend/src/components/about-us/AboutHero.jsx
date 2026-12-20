import heroImage from "../../assets/about-us/hero-banner.jpg";

export default function AboutHero() {
  return (
    <section
      aria-label="About International Youth Club"
      className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#164a46] sm:min-h-[380px] lg:min-h-[430px]"
    >
      <img
        src={heroImage}
        alt="Illustrated group of young travellers walking with a trip captain"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/35 to-black/45"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center text-white">
        <p className="text-sm font-medium tracking-wide text-white/90 sm:text-base">
          About
        </p>
        <h1
          className="mt-2 font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-md"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.75rem)" }}
        >
          International Youth Club
        </h1>
      </div>
    </section>
  );
}
