import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function BlogCard({ blog, className = "" }) {
  return (
    <article className={`flex h-full w-[280px] shrink-0 flex-col rounded-3xl border border-neutral-200 bg-white p-3 transition-all duration-300 hover:border-neutral-300 hover:shadow-md sm:w-[300px] ${className}`}>

      {/* Blog Image */}
      <Link
        to={`/travel-blogs/${blog.slug}`}
        className="block cursor-pointer overflow-hidden rounded-xl"
      >
        <img
          src={blog.image}
          alt={blog.imageAlt || blog.title}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </Link>

      {/* Blog Content */}
      <div className="flex flex-1 flex-col pt-2">

        {/* Date */}
        <p className="text-[10px] text-neutral-500 sm:text-[11px]">
          {blog.date}
        </p>

        {/* Title */}
        <Link
          to={`/travel-blogs/${blog.slug}`}
          className="mt-2 cursor-pointer text-xs leading-relaxed font-semibold text-ink-800 transition-colors hover:text-brand-600 sm:text-[13px]"
        >
          {blog.title}
        </Link>

        {/* Description */}
        <p className="mt-3 line-clamp-4 text-[10px] leading-relaxed text-neutral-600 sm:text-[11px]">
          {blog.description}
        </p>

        {/* Read More */}
        <Link
          to={`/travel-blogs/${blog.slug}`}
          className="mt-auto inline-flex cursor-pointer items-center gap-1 pt-2 text-[10px] font-medium text-brand-500 transition-colors hover:text-brand-700 sm:text-[11px]"
        >
          Read More
          <ArrowRight size={12} />
        </Link>
      </div>
    </article>
  );
}