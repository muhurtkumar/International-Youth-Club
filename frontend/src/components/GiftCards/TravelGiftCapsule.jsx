import { capsulePhotos } from "../../data/giftCardsData";

export default function TravelGiftCapsule() {
  return (
    <section className="border-b border-neutral-100 bg-white">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-0">
          {/* Left editorial copy */}
          <div className="lg:pr-12">
            <h2
              className="text-balance font-extrabold leading-[1.12] tracking-tight text-slate-950"
              style={{ fontSize: "clamp(1.85rem, 3vw, 2.35rem)" }}
            >
              Choose Your{" "}
              <span className="text-sky-500">Travel Gift Capsule</span>
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-neutral-600 sm:text-base">
              From minimalist e-vouchers to immersive digital story cards, every gift card is a
              personalised experience waiting to be redeemed.
            </p>
          </div>

          {/* Right staggered 2x2 photo collage */}
          <div className="lg:border-l lg:border-neutral-100 lg:pl-12">
            <div className="grid grid-cols-2 items-center gap-4 sm:gap-5">
              <div className="flex flex-col gap-4 sm:gap-5">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
                  <img
                    src={capsulePhotos[0].src}
                    alt={capsulePhotos[0].alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
                  <img
                    src={capsulePhotos[2].src}
                    alt={capsulePhotos[2].alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:mt-12 sm:gap-5">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-100">
                  <img
                    src={capsulePhotos[1].src}
                    alt={capsulePhotos[1].alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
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
