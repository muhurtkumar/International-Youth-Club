import ContributionCards from "./ContributionCards";

export default function WhyContribute() {
  return (
    <section className="w-full border-b border-neutral-200 bg-white px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1800px]">

        {/* Section Introduction */}
        <div>
          <p className="text-[11px] font-medium text-neutral-500 sm:text-xs">
            Why Contribute
          </p>

          <h2 className="mt-3 text-xl leading-tight font-extrabold tracking-[-0.045em] text-ink-800 sm:text-2xl md:text-3xl lg:text-[40px]">
            Join Our Travel Community
          </h2>

          <div className="mt-3 space-y-4 text-xs leading-relaxed text-neutral-600 sm:text-sm md:text-base">
            <p>
              At International Youth Club, we believe every traveler has a unique
              story to tell. Whether you're a seasoned adventurer, a cultural
              enthusiast, or someone who loves discovering hidden gems, we
              want to hear from you. Your experiences can inspire others to
              explore the world and create their own unforgettable memories.
            </p>

            <p>
              As we said, Desh Videsh Travels welcomes original articles, blog
              posts, travel stories, itineraries, photography, and other forms
              of content. If you are interested in contributing, please reach
              out to us at{" "}
              <a
                href="mailto:jatin.singh@deshvideshtravels.com"
                className="cursor-pointer text-ink-800 hover:text-brand-600"
              >
                jatin.singh@deshvideshtravels.com
              </a>{" "}
              or{" "}
              <a
                href="mailto:sourav@deshvideshtravels.com"
                className="cursor-pointer text-ink-800 hover:text-brand-600"
              >
                sourav@deshvideshtravels.com
              </a>
            </p>
          </div>
        </div>

        {/* Contribution Benefits */}
        <ContributionCards />

      </div>
    </section>
  );
}