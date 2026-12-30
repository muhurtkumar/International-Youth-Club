import { capsulePhotos } from "../../data/giftCardsData";

export default function TravelGiftCapsule() {
  return (
    <section className="border-b border-neutral-100 bg-white">
      <div className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-0">
          {/* Left editorial copy — top aligned, single-line heading on desktop */}
          <div className="lg:pr-12 lg:pt-6">
            <h2
              className="font-extrabold leading-[1.12] tracking-tight text-slate-950 lg:whitespace-nowrap"
              style={{ fontSize: "clamp(1.75rem, 2.55vw, 2.3rem)" }}
            >
              Choose Your{" "}
              <span className="text-[#5bc0d8]">Travel Gift Capsule</span>
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-neutral-600 sm:text-base">
              From minimalist e-vouchers to immersive digital story cards, every gift card is a
              personalised experience waiting to be redeemed.
            </p>
          </div>

          {/* Right staggered 2x2 outdoor travel photo collage */}
          <div className="lg:border-l lg:border-neutral-200/80 lg:pl-12">
            <div className="grid grid-cols-2 items-end gap-4 sm:gap-5">
              {/* Left photo stack */}
              <div className="flex flex-col gap-4 sm:gap-5">
                <div className="aspect-[4/3.6] overflow-hidden rounded-2xl bg-neutral-100">
                  <img
                    src={capsulePhotos[0].src}
                    alt={capsulePhotos[0].alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-100">
                  <img
                    src={capsulePhotos[2].src}
                    alt={capsulePhotos[2].alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Right photo stack — top starts lower, bottom aligns evenly */}
              <div className="flex flex-col gap-4 pt-10 sm:gap-5 sm:pt-14">
                <div className="aspect-[16/8.2] overflow-hidden rounded-2xl bg-neutral-100">
                  <img
                    src={capsulePhotos[1].src}
                    alt={capsulePhotos[1].alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3.5] overflow-hidden rounded-2xl bg-neutral-100">
                  <img
                    src={capsulePhotos[3].src}
                    alt={capsulePhotos[3].alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
