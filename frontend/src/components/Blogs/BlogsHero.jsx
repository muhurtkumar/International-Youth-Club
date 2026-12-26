import { Search } from "lucide-react";

export default function BlogsHero() {
  return (
    <section className="w-full bg-white px-5 pt-6 pb-6 sm:px-8 sm:pt-8 sm:pb-8 lg:px-10 lg:pt-10 lg:pb-10">
      <div className="mx-auto max-w-[1800px]">

        {/* Page Heading */}
        <div>
          <h1 className="text-2xl leading-tight font-extrabold tracking-[-0.035em] text-ink-800 sm:text-3xl lg:text-4xl">
            Travel Blogs
          </h1>

          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-neutral-600 sm:text-sm">
            Explore our curated collection of travel guides, insider tips,
            and inspiring stories from destinations around the world.
            Find your perfect journey today.
          </p>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={(event) => event.preventDefault()}
          className="mt-6 flex w-full items-center gap-3 rounded-full border border-neutral-200 bg-white p-1.5 pl-4 transition-all duration-300 focus-within:border-neutral-400 sm:mt-7 sm:pl-5"
        >
          <Search
            size={17}
            strokeWidth={1.8}
            className="hidden shrink-0 text-neutral-600 sm:block"
          />

          <input
            type="search"
            placeholder="Search blogs by title, summary, or content..."
            className="min-w-0 flex-1 bg-transparent py-2 text-xs text-ink-800 outline-none placeholder:text-neutral-400 sm:text-sm"
          />

          <button
            type="submit"
            className="cursor-pointer rounded-full bg-[#191919] px-5 py-2.5 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-brand-600 sm:px-6 sm:text-xs"
          >
            Search
          </button>
        </form>

      </div>
    </section>
  );
}