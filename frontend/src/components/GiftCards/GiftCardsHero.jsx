import giftCardBannerBg from "../../assets/giftCards/giftcard-banner-bg.png";

export default function GiftCardsHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0a4d50]">
      <div className="relative flex min-h-[240px] w-full items-center justify-center sm:min-h-[320px] md:min-h-[370px] lg:min-h-[410px]">
        <img
          src={giftCardBannerBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Responsive centered brand mark & larger title */}
        <div className="relative z-10 mx-auto flex max-w-[1100px] flex-col items-center px-5 py-10 text-center sm:px-16 md:px-28 lg:px-36">
          <img
            src="/logo.png"
            alt="International Youth Club"
            className="mb-3 h-12 w-12 rounded-full bg-white p-0.5 object-contain shadow-md sm:mb-4 sm:h-16 sm:w-16 md:h-[72px] md:w-[72px]"
          />
          <h1 className="font-extrabold uppercase leading-[0.96] tracking-tight">
            <span
              className="block text-balance text-white lg:whitespace-nowrap"
              style={{
                fontSize: "clamp(1.25rem, 3.15vw, 3.1rem)",
                textShadow: "0 3px 12px rgba(0, 0, 0, 0.55)",
              }}
            >
              International Youth Club&apos;s
            </span>
            <span
              className="mt-1.5 block text-[#ffc20e]"
              style={{
                fontSize: "clamp(2.15rem, 5.4vw, 5.15rem)",
                textShadow: "0 4px 16px rgba(0, 0, 0, 0.6)",
              }}
            >
              Gift Cards
            </span>
          </h1>
        </div>

        {/* Darker overall moody gradient wash matching reference tone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-black/50 via-black/38 to-black/55"
        />
      </div>
    </section>
  );
}
