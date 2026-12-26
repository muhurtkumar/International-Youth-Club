import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BlogCard from "../ui/BlogCard";
import { blogs } from "../../data/blogsData";

export default function TrendingBlogs() {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToBlog = (index) => {
    const container = carouselRef.current;
    const card = container?.children[index];

    if (!container || !card) return;

    container.scrollTo({
      left: card.offsetLeft - container.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  const handleScroll = () => {
    const container = carouselRef.current;
    if (!container) return;

    const cards = Array.from(container.children);

    let closestIndex = 0;
    let smallestDistance = Infinity;

    cards.forEach((card, index) => {
      const distance = Math.abs(
        card.offsetLeft - container.scrollLeft
      );

      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  const handlePrevious = () => {
    scrollToBlog(Math.max(activeIndex - 1, 0));
  };

  const handleNext = () => {
    scrollToBlog(Math.min(activeIndex + 1, blogs.length - 1));
  };

  return (
    <section className="w-full bg-white px-5 pb-10 sm:px-8 sm:pb-12 lg:px-10 lg:pb-14">
      <div className="mx-auto max-w-[1800px]">

        {/* Section Heading */}
        <div>
          <h2 className="text-xl font-bold tracking-tight text-ink-800 sm:text-2xl">
            Trending Blogs
          </h2>

          <p className="mt-1 text-xs text-neutral-600 sm:text-sm">
            Check out our most popular and recently updated travel blogs!
          </p>

          <div className="mt-3 h-px w-full bg-neutral-200" />
        </div>

        {/* Blog Carousel */}
        <div
          ref={carouselRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 sm:mt-6 sm:gap-6 lg:justify-between lg:gap-5"
        >
          {blogs.map((blog) => (
            <div key={blog.id} className="snap-start">
              <BlogCard blog={blog} />
            </div>
          ))}
        </div>

        {/* Carousel Controls */}
        <div className="mt-4 flex items-center justify-between">

          {/* Pagination Dots */}
          <div className="flex items-center gap-1.5">
            {blogs.map((blog, index) => (
              <button
                key={blog.id}
                type="button"
                onClick={() => scrollToBlog(index)}
                aria-label={`Go to blog ${index + 1}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-2 bg-brand-500"
                    : "w-1.5 bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            ))}
          </div>

          {/* Previous / Next */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={activeIndex === 0}
              className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-medium text-neutral-500 transition-colors hover:text-ink-800 disabled:cursor-not-allowed disabled:opacity-30 sm:text-xs"
            >
              <ChevronLeft size={13} />
              Previous
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={activeIndex === blogs.length - 1}
              className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-medium text-ink-800 transition-colors hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-30 sm:text-xs"
            >
              Next
              <ChevronRight size={13} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}