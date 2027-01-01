import { Check } from "lucide-react";

export default function LookingForCards() {
  const contentTypes = [
    "Destination guides and travel itineraries",
    "Cultural experiences and local insights",
    "Adventure travel and outdoor activities",
    "Food and culinary travel experiences",
    "Budget travel tips and money-saving advice",
    "Solo travel stories and safety tips",
    "Sustainable and responsible travel practices",
    "Photography tips for travelers",
    "Travel gear reviews and recommendations",
    "Off-the-beaten-path discoveries",
  ];

  const qualityStandards = [
    "Original, well-researched content with personal insights",
    "Proper grammar, spelling, and formatting",
    "Engaging headlines and subheadings for readability",
    "Practical tips and actionable advice for readers",
    "High-quality, original photography or properly licensed images",
    "SEO-friendly content with natural keyword integration",
    "Accurate information with up-to-date details",
    "Respect for local cultures and communities",
    "No promotional or heavily commercial content",
    "Fact-checked information and reliable sources",
  ];

  const sections = [
    {
      title: "Content Types We Accept",
      items: contentTypes,
    },
    {
      title: "Quality Standards",
      items: qualityStandards,
    },
  ];

  return (
    <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
      {sections.map((section) => (
        <div
          key={section.title}
          className="rounded-2xl border border-neutral-700 bg-[#191919] p-4 sm:p-5"
        >
          <h3 className="text-sm font-bold text-white sm:text-base">
            {section.title}
          </h3>

          <ul className="mt-4 space-y-3">
            {section.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-xs leading-relaxed text-neutral-300 sm:text-sm"
              >
                <Check
                  size={16}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-brand-400"
                />

                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}