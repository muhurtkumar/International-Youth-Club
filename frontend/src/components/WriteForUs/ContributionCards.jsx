import {
  Target,
  BookOpen,
  PenTool,
  Image,
} from "lucide-react";

export default function ContributionCards() {
  const benefits = [
    {
      icon: Target,
      title: "Reach Thousands",
      description:
        "Share your stories with our growing community of travel enthusiasts",
    },
    {
      icon: BookOpen,
      title: "Build Authority",
      description:
        "Establish yourself as a travel expert and thought leader",
    },
    {
      icon: PenTool,
      title: "Creative Expression",
      description:
        "Express your unique perspective and writing style",
    },
    {
      icon: Image,
      title: "Showcase Photography",
      description:
        "Feature your travel photos alongside your articles",
    },
  ];

  return (
    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {benefits.map((benefit) => {
        const Icon = benefit.icon;

        return (
          <div
            key={benefit.title}
            className="rounded-2xl border border-neutral-200 bg-white p-3 transition-all duration-300 hover:border-brand-200 hover:shadow-lg sm:p-4"
          >
            {/* Icon */}
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#191919] text-white">
              <Icon size={15} strokeWidth={1.8} />
            </div>

            {/* Card Title */}
            <h3 className="mt-3 text-sm font-bold text-ink-800 sm:text-base">
              {benefit.title}
            </h3>

            {/* Description */}
            <p className="mt-3 text-xs leading-relaxed text-neutral-600 sm:text-sm">
              {benefit.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}