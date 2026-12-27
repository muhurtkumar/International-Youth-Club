import {
  ArrowLeft,
  Share2,
  Eye,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

import { Link } from "react-router-dom";

export default function BlogDetailsHero({ blog }) {
  if (!blog) return null;

  const currentUrl = window.location.href;

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: blog.title,
          url: currentUrl,
        });
      } else {
        await navigator.clipboard.writeText(currentUrl);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Unable to share blog:", error);
      }
    }
  };

  return (
    <section className="w-full border-b border-neutral-200 bg-white px-5 pb-8 pt-6 sm:px-8 sm:pb-10 sm:pt-8 lg:px-10 lg:pb-12 lg:pt-10">
      <div className="mx-auto max-w-[1800px]">

        {/* Back to Blogs */}
        <Link
          to="/travel-blogs"
          className="mb-8 inline-flex cursor-pointer items-center gap-2 text-[10px] font-medium text-ink-800 transition-colors hover:text-brand-600 sm:mb-10 sm:text-xs"
        >
          <ArrowLeft size={15} strokeWidth={1.8} />
          Back to Blogs
        </Link>

        {/* Hero Content */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-14">

          {/* Featured Image */}
          <div className="w-full overflow-hidden rounded-2xl">
            <img
              src={blog.image}
              alt={blog.imageAlt || blog.title}
              className="aspect-[16/9] h-auto w-full object-cover"
              fetchPriority="high"
            />
          </div>

          {/* Blog Information */}
          <div className="flex min-w-0 flex-col">

            {/* Blog Title */}
            <h1 className="text-xl font-bold leading-[1.12] tracking-tight text-ink-900 sm:text-2xl md:text-[26px] lg:text-[28px] xl:text-[34px]">
              {blog.title}
            </h1>

            {/* Date and Reading Time */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-neutral-600 sm:mt-6 sm:text-xs">
              <span>{blog.date}</span>

              <span className="h-1 w-1 rounded-full bg-neutral-500" />

              <span>
                {blog.readTime
                  ? `${blog.readTime} minutes read`
                  : "5 minutes read"}
              </span>
            </div>

            {/* Divider */}
            <div className="mt-6 h-px w-full bg-neutral-200" />

            {/* Social Sharing and Views */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">

              {/* Social Icons */}
              <div className="flex items-center gap-5 sm:gap-7">

                {/* Facebook */}
                <a
                  href={shareLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                  className="cursor-pointer text-[#505B65] transition-colors hover:text-[#1877F2]"
                >
                  <FaFacebookF size={18} />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Instagram"
                  className="cursor-pointer text-[#505B65] transition-colors hover:text-[#E4405F]"
                >
                  <FaInstagram size={19} />
                </a>

                {/* LinkedIn */}
                <a
                  href={shareLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="cursor-pointer text-[#505B65] transition-colors hover:text-[#0A66C2]"
                >
                  <FaLinkedinIn size={19} />
                </a>

                {/* Native Share */}
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share blog"
                  className="cursor-pointer text-[#505B65] transition-colors hover:text-ink-900"
                >
                  <Share2 size={19} strokeWidth={2} />
                </button>

              </div>

              {/* View Count */}
              <div className="flex items-center gap-2 text-[10px] text-ink-800 sm:text-xs">
                <Eye size={15} strokeWidth={2} />

                <span className="font-medium">
                  {blog.viewsLast24Hours ?? 0}
                </span>

                <span className="text-[10px] text-neutral-500 sm:text-xs">
                  Last 24hrs
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}