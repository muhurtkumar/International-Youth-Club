import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const CONTACT_EMAIL = "bookings@internationalyouthclub.org";
const SITE_DOMAIN = "www.internationalyouthclub.org";

const sections = [
  {
    id: "website-usage",
    number: "01",
    title: "Website Usage",
    paragraphs: [
      `International Youth Club provides the ${SITE_DOMAIN} website as a service to the public and website visitors.`,
      "International Youth Club is not responsible for, and expressly disclaims all liability for, damages of any kind arising out of use, reference to, or reliance on any information contained within the site. While the information contained within the site is periodically updated, no guarantee is given that the information provided on this website is correct, complete, and up-to-date.",
    ],
  },
  {
    id: "external-links",
    number: "02",
    title: "External Links",
    paragraphs: [
      "Although the International Youth Club website may include links providing direct access to other internet resources, including third-party websites, International Youth Club is not responsible for the accuracy or content of information contained on those sites.",
      `Links from ${SITE_DOMAIN} to third-party sites do not constitute an endorsement by International Youth Club of the parties or their products and services. The appearance on the website of advertisements and product or service information does not constitute an endorsement by International Youth Club.`,
    ],
  },
  {
    id: "travel-information",
    number: "03",
    title: "Travel Information",
    paragraphs: [
      "All travel information provided on this website is for general reference only. International Youth Club does not guarantee the accuracy of visa requirements, travel advisories, health warnings, or other regulatory information.",
      "Travelers are solely responsible for verifying all travel requirements with the appropriate authorities before booking and departure.",
    ],
  },
  {
    id: "image-asset-usage",
    number: "04",
    title: "Image & Asset Usage",
    paragraphs: [
      "Some images, graphics, and digital assets displayed on this website are sourced from Unsplash and other third-party platforms under their respective licenses. International Youth Club does not claim ownership of such assets, and all rights remain with their original creators.",
      "These visual elements are used strictly for illustrative and informational purposes, and no endorsement by the photographers, creators, or platforms is implied.",
    ],
    emailNote: true,
  },
];

export default function Disclaimer() {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <main className="bg-white text-neutral-900">
      {/* Subtle header band */}
      <header className="border-b border-neutral-200/80 bg-neutral-50/80">
        <div className="mx-auto max-w-[1160px] px-5 pb-12 pt-8 sm:px-8 sm:pb-14 sm:pt-10 lg:px-10 lg:pb-16 lg:pt-12">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back
          </button>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
            Terms &amp; Info
          </p>
          <h1
            className="mt-2 font-extrabold leading-[1.08] tracking-tight text-neutral-950"
            style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.25rem)" }}
          >
            Disclaimer
          </h1>
          <p className="mt-3 text-sm text-neutral-500">Last updated: December 2024</p>
        </div>
      </header>

      {/* Main editorial layout */}
      <section className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[230px_1fr] lg:gap-20">
          {/* Quiet sticky section index on desktop */}
          <aside className="hidden lg:block">
            <nav aria-label="Disclaimer sections" className="sticky top-28">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                On this page
              </p>
              <ul className="mt-4 space-y-3 border-l border-neutral-200 pl-4">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block text-[14px] leading-snug text-neutral-500 transition-colors hover:text-brand-700 focus-visible:text-brand-700 focus-visible:outline-none"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-neutral-200/80 pt-5">
                <p className="text-xs leading-relaxed text-neutral-500">
                  Have a question about this disclaimer?
                </p>
                <Link
                  to="/contact-us"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors hover:text-brand-800"
                >
                  Contact us
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </aside>

          {/* Reading column */}
          <div className="max-w-[68ch]">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-28 ${idx > 0 ? "mt-10 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12" : ""}`}
              >
                <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                  <span className="shrink-0 tabular-nums text-brand-600">
                    {section.number}
                  </span>
                  <span>{section.title}</span>
                </h2>

                <div className="mt-4 space-y-4 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}

                  {section.emailNote && (
                    <p>
                      If you are a copyright owner or creator and believe your work has been used
                      unintentionally, incorrectly, or without proper acknowledgment, you may
                      request modification or removal at any time by contacting{" "}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-medium text-brand-700 underline decoration-brand-200 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </section>
            ))}

            {/* Quiet closing link */}
            <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-neutral-200/80 pt-8 sm:flex-row sm:items-center">
              <p className="text-sm text-neutral-500">
                Need clarification on anything mentioned above?
              </p>
              <Link
                to="/contact-us"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 transition-colors hover:text-brand-700"
              >
                Get in touch
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
