import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import BlogCard from "../ui/BlogCard";
import { blogs } from "../../data/blogsData";

const BLOGS_PER_PAGE = 8;

export default function ExploreBlogs() {
  const [currentPage, setCurrentPage] = useState(1);
  const sectionRef = useRef(null);

  const totalPages = Math.ceil(blogs.length / BLOGS_PER_PAGE);

  const startIndex = (currentPage - 1) * BLOGS_PER_PAGE;
  const currentBlogs = blogs.slice(
    startIndex,
    startIndex + BLOGS_PER_PAGE
  );

  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [1, "...", totalPages - 2, totalPages - 1, totalPages];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="w-full scroll-mt-24 bg-white px-5 pb-12 sm:px-8 sm:pb-14 lg:px-10 lg:pb-16"
    >
      <div className="mx-auto max-w-[1800px]">

        {/* Section Heading */}
        <div>
          <h2 className="text-xl font-bold tracking-tight text-ink-800 sm:text-2xl">
            Explore Our Blogs
          </h2>

          <p className="mt-1 text-[10px] text-neutral-600 sm:text-xs">
            All other and past blogs will be here
          </p>

          <div className="mt-2 h-px w-full max-w-52 bg-neutral-200" />
        </div>

        {/* Blog Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {currentBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              className="w-full min-w-0 sm:w-full"
            />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">

            {/* Previous */}
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-medium text-ink-800 transition-colors hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-30 sm:text-xs"
            >
              <ChevronLeft size={13} />
              Previous
            </button>

            {/* Page Numbers */}
            {getPageNumbers().map((page, index) => (
              page === "..." ? (
                <span
                  key={`ellipsis-${index}`}
                  className="px-1 text-xs text-neutral-500"
                >
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  type="button"
                  onClick={() => goToPage(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg px-2 text-[11px] font-medium transition-all duration-300 sm:h-9 sm:min-w-9 sm:text-xs ${
                    currentPage === page
                      ? "bg-[#191919] text-white"
                      : "bg-transparent text-ink-800 hover:bg-neutral-100"
                  }`}
                >
                  {page}
                </button>
              )
            ))}

            {/* Next */}
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-medium text-ink-800 transition-colors hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-30 sm:text-xs"
            >
              Next
              <ChevronRight size={13} />
            </button>

          </div>
        )}

      </div>
    </section>
  );
}