import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "Is International Youth Club a legitimate travel company?",
    answer:
      "Yes. International Youth Club is a registered travel community based in New Delhi, India. We operate with transparent processes, verified partners, and an experienced in-house team that plans and coordinates every trip.",
  },
  {
    question: "Can I join your trips as a solo traveller?",
    answer:
      "Absolutely. Most of our travellers join solo and leave with a close-knit group of friends. Our trip captains make introductions effortless from day one so everyone feels included.",
  },
  {
    question: "What type of trips does International Youth Club specialize in?",
    answer:
      "We curate youth-focused group tours, backpacking circuits, road trips, festival specials, and international getaways across destinations like Ladakh, Spiti, Meghalaya, Vietnam, Bali, Bhutan, and more.",
  },
  {
    question: "How do you ensure safety during trips?",
    answer:
      "Every departure is led by a vetted trip captain backed by our 24×7 operations team. We work only with trusted stays, licensed drivers, and well-scouted routes.",
  },
  {
    question: "Who plans and leads your IYT trips?",
    answer:
      "Our in-house travel creators and destination specialists scout each route personally. Trained trip captains host every batch from start to finish to keep logistics smooth and energy high.",
  },
  {
    question: "How can I book a trip with International Youth Club?",
    answer:
      "Pick your trip from Upcoming Trips, reserve your slot through our official booking link, or reach out directly on WhatsApp or phone at +91 78279 56046 for help choosing a batch.",
  },
  {
    question: "What is your cancellation and refund policy?",
    answer:
      "Cancellation terms vary by destination and departure window. Visit our Cancellation Policy page for exact timelines, credit options, and refund slabs before booking.",
  },
];

function FaqIllustration() {
  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustrated FAQ travel graphic"
      className="mt-10 w-full max-w-[340px]"
    >
      {/* Large editorial FAQ lettering */}
      <text
        x="10"
        y="150"
        fill="#16a34a"
        fillOpacity="0.16"
        fontFamily="Poppins, sans-serif"
        fontWeight="800"
        fontSize="128"
        letterSpacing="-4"
      >
        FA
      </text>
      <text
        x="192"
        y="150"
        fill="#15803d"
        fillOpacity="0.2"
        fontFamily="Poppins, sans-serif"
        fontWeight="800"
        fontSize="128"
        letterSpacing="-4"
      >
        Q
      </text>
      {/* Speech bubble pill */}
      <rect x="206" y="88" width="96" height="44" rx="22" fill="#22c55e" />
      <path d="M236 130 L248 144 L256 130 Z" fill="#22c55e" />
      <text
        x="254"
        y="117"
        textAnchor="middle"
        fill="#ffffff"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="24"
      >
        ...?
      </text>
      {/* Minimal suitcase accent */}
      <rect x="52" y="128" width="52" height="42" rx="8" fill="#141414" />
      <path
        d="M68 128 V120 C68 117 70 115 73 115 H83 C86 115 88 117 88 120 V128"
        stroke="#141414"
        strokeWidth="4"
      />
      <line x1="66" y1="128" x2="66" y2="170" stroke="#4ade80" strokeWidth="3" />
      <line x1="90" y1="128" x2="90" y2="170" stroke="#4ade80" strokeWidth="3" />
      {/* Camera icon accent */}
      <rect x="136" y="102" width="44" height="32" rx="7" fill="#166534" />
      <rect x="148" y="95" width="16" height="8" rx="2" fill="#166534" />
      <circle cx="158" cy="118" r="9" fill="#f0fdf4" />
      <circle cx="158" cy="118" r="5" fill="#15803d" />
      {/* Subtle compass dot accents */}
      <circle cx="316" cy="166" r="14" stroke="#16a34a" strokeWidth="2.5" strokeDasharray="4 4" />
      <circle cx="316" cy="166" r="4" fill="#16a34a" />
      <circle cx="42" cy="70" r="6" fill="#4ade80" />
      <circle cx="318" cy="54" r="5" fill="#16a34a" fillOpacity="0.4" />
    </svg>
  );
}

export default function AboutFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-t border-neutral-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.4fr] lg:gap-16">
          {/* Left column */}
          <div>
            <h2
              className="font-extrabold leading-[1.08] tracking-tight text-neutral-950"
              style={{ fontSize: "clamp(2.25rem, 4vw, 3.35rem)" }}
            >
              Frequently Asked{" "}
              <span className="relative inline-block text-brand-600">
                Questions
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-brand-400"
                />
              </span>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-neutral-600">
              your questions matter — and together, we&apos;re solving them.
            </p>
            <FaqIllustration />
          </div>

          {/* Right accordion */}
          <div className="divide-y divide-neutral-200 border-b border-neutral-200">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;
              return (
                <div key={item.question}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[17px] font-semibold text-neutral-900 transition-colors duration-150 hover:text-brand-700 focus-visible:outline-none focus-visible:text-brand-700 sm:text-[18px]"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <ChevronUp size={18} className="shrink-0 text-neutral-500" />
                    ) : (
                      <ChevronDown size={18} className="shrink-0 text-neutral-500" />
                    )}
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-6 pr-8 text-[15px] leading-relaxed text-neutral-600"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
