import { useState } from "react";
import { Backpack, Users, Sparkles, Compass, BedDouble, Map, HeartHandshake } from "lucide-react";

const featuredItem = {
  title: "Welcome to the Inner Circle",
  description:
    "Travel once, and you're in. From secret pop-ups to future collabs, we build a real community. Some even find love. True story.",
  image: "/trips/meghalaya-1.jpg",
  alt: "Travelers smiling together on a lush living root bridge in Meghalaya",
  icon: HeartHandshake,
};

const revolutionItems = [
  {
    title: "From Tourist to Traveller",
    description:
      "You won't come back the same. We teach you how to backpack, travel solo, and see places like a local, not a checklist-ticking tourist.",
    icon: Backpack,
  },
  {
    title: "People You'll Click With",
    description:
      "We don't fill buses. We handpick travellers, solo explorers, chill creatives, full-time funmakers. You'll find your kind, not just company.",
    icon: Users,
  },
  {
    title: "Personality Upgrade, Guaranteed",
    description:
      "Our trips shift something in you — your mindset, your confidence, your curiosity. You'll return a better storyteller, observer, and human.",
    icon: Sparkles,
  },
  {
    title: "Trip Captains You'd Call Friends",
    description:
      "Cool, kind, and clued-in. They hype you up, make space for everyone, and know how to turn strangers into squads.",
    icon: Compass,
  },
  {
    title: "Iconic Stays, Always",
    description:
      "We're known for our stays. They're aesthetic, central, and vibe-checked for content and comfort. The kind you don't want to leave.",
    icon: BedDouble,
  },
  {
    title: "Experiences, Not Itineraries",
    description:
      'We explore every destination ourselves, so you don\'t just "go", you experience. Want to swap a shopping stop for cliff jumping? We got you.',
    icon: Map,
  },
];

export default function TravelRevolution() {
  const [imgFailed, setImgFailed] = useState(false);
  const FeaturedIcon = featuredItem.icon;

  return (
    <section
      aria-labelledby="travel-revolution-title"
      className="bg-white px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-[1600px]">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="travel-revolution-title"
            className="text-balance text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl"
          >
            Join the{" "}
            <span className="font-display font-semibold italic text-brand-700">
              Travel Revolution
            </span>
          </h2>
          <p className="mt-3 text-base text-neutral-600 sm:text-lg">
            Crafted for the Curious, the Wild &amp; the Real
          </p>
        </header>

        {/* Balanced asymmetric editorial grid: 1 photographic anchor + 6 crisp cards (zero orphans) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Featured photographic card */}
          <article className="group relative min-h-[380px] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 to-brand-950 lg:col-span-5">
            {!imgFailed && (
              <img
                src={featuredItem.image}
                alt={featuredItem.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15"
            />
            <div className="relative flex h-full flex-col justify-end p-7 text-white sm:p-9">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-brand-200 backdrop-blur-sm">
                <FeaturedIcon size={21} strokeWidth={1.85} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-2xl font-bold leading-snug sm:text-[1.75rem]">
                {featuredItem.title}
              </h3>
              <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-white/85">
                {featuredItem.description}
              </p>
            </div>
          </article>

          {/* Symmetrical 2x3 feature grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {revolutionItems.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-brand-50/25 p-6 transition-colors duration-200 hover:border-brand-400 hover:bg-brand-50/50"
                >
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
                      <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold leading-snug text-neutral-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
