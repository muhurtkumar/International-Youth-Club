import {
  FileText,
  PenTool,
  Image,
  Link,
  Shield,
  Target,
} from "lucide-react";

export default function ContentGuidelineCards() {
  const guidelines = [
    {
      icon: FileText,
      title: "Word Count & Length",
      description:
        "Articles should be between 1,000–2,500 words. Aim for comprehensive coverage while maintaining reader engagement. Quality over quantity is our priority.",
    },
    {
      icon: PenTool,
      title: "Writing Style",
      description:
        "Write in a conversational, engaging tone. Use first-person experiences, practical tips, and storytelling elements. Make it personal and relatable.",
    },
    {
      icon: Image,
      title: "Images & Visuals",
      description:
        "Include 2–5 high-quality, original images. Images should enhance your story and provide visual context. Ensure you own the rights to all images. If you need royalty-free images, consider using Unsplash or similar platforms.",
    },
    {
      icon: Link,
      title: "Links & References",
      description:
        "Include relevant internal links to our destinations/trips when applicable. External links should add value and link to authoritative sources only.",
    },
    {
      icon: Shield,
      title: "Copyright & Originality",
      description:
        "All content must be 100% original and unpublished elsewhere. Respect copyrights, provide proper attributions, and ensure all images are royalty-free or your own.",
    },
    {
      icon: Target,
      title: "Content Types",
      description:
        "We accept destination guides, travel tips, cultural experiences, adventure stories, food & culture articles, and sustainable travel content.",
    },
  ];

  return (
    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
      {guidelines.map((guideline) => {
        const Icon = guideline.icon;

        return (
          <div
            key={guideline.title}
            className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-3 transition-all duration-300 hover:border-brand-200 hover:shadow-lg sm:gap-4 sm:p-4"
          >
            {/* Icon */}
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#191919] text-white">
              <Icon size={15} strokeWidth={1.8} />
            </div>

            {/* Content */}
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-ink-800 sm:text-base">
                {guideline.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                {guideline.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}