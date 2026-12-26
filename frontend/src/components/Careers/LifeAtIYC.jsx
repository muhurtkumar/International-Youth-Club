import LifeImage1 from "../../assets/Careers/life-1.jpeg";
import LifeImage2 from "../../assets/Careers/life-2.jpg";
import LifeImage3 from "../../assets/Careers/life-3.jpeg";
import LifeImage4 from "../../assets/Careers/life-4.jpg";
import LifeImage5 from "../../assets/Careers/life-5.jpg";
import LifeImage6 from "../../assets/Careers/life-6.jpg";

const galleryImages = [
  {
    id: 1,
    src: LifeImage1,
    alt: "A look inside the IYC workspace",
  },
  {
    id: 2,
    src: LifeImage2,
    alt: "IYC team members collaborating at work",
  },
  {
    id: 3,
    src: LifeImage3,
    alt: "IYC team members sharing a moment together",
  },
  {
    id: 4,
    src: LifeImage4,
    alt: "A memorable moment with the IYC team",
  },
  {
    id: 5,
    src: LifeImage5,
    alt: "Team activities and experiences at IYC",
  },
  {
    id: 6,
    src: LifeImage6,
    alt: "A glimpse of life and culture at IYC",
  },
];

export default function LifeAtIYC() {
  const activeImages = galleryImages.filter((image) => image.src);

  return (
    <section className="w-full overflow-hidden border-b border-white/70 bg-[#191919] px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-[1800px]">
        {/* Section Heading */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-[11px] font-medium tracking-wide text-white/40 sm:text-xs">
              Culture We Believe In
            </p>

            <h2 className="text-3xl leading-tight font-bold tracking-[-0.045em] sm:text-4xl">
              Life at IYC
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-white/60 sm:text-right">
            Snapshots through the lens of our journeys.
          </p>
        </div>

        {/* Image Gallery */}
        {activeImages.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 px-1 sm:grid-cols-2 sm:gap-4 sm:px-2 lg:grid-cols-3 lg:gap-5 lg:px-3">
            {activeImages.map((image) => (
                <div
                key={image.id}
                className="group relative overflow-hidden bg-white/5"
                >
                <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-[300px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[340px] lg:h-[420px]"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                />
                </div>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-white/50">
            Gallery images will be available soon.
          </p>
        )}
      </div>
    </section>
  );
}