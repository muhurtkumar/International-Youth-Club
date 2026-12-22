import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const BRAND = "International Youth Club";
const SITE_DOMAIN = "internationalyouthclub.org";
const CONTACT_EMAIL = "bookings@internationalyouthclub.org";
const PHONE_DISPLAY = "+91 78279 56046";
const PHONE_HREF = "tel:+917827956046";

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "clause-1", label: "1. Definitions" },
  { id: "clause-2", label: "2. Collection of Data" },
  { id: "clause-3", label: "3. Categories of Data" },
  { id: "clause-4", label: "4. Cookies & Session Data" },
  { id: "clause-5", label: "5. How We Use Data" },
  { id: "clause-6", label: "6. Sharing & Disclosure" },
  { id: "clause-7", label: "7. Storage & Security" },
  { id: "clause-8", label: "8. Your Rights & Choices" },
  { id: "clause-9", label: "9. Overseas Travellers" },
  { id: "clause-10", label: "10. Photos & Testimonials" },
  { id: "clause-11", label: "11. Legal Compliance" },
  { id: "clause-12", label: "12. Changes to Policy" },
  { id: "clause-13", label: "13. Contact & Redressal" },
];

const sections = [
  {
    id: "clause-1",
    number: "01",
    title: "Definitions",
    definitions: [
      {
        term: "Personal Data",
        text: "Means any information relating to an identified or identifiable individual, such as name, contact details, government ID, or online identifiers.",
      },
      {
        term: "Sensitive Personal Data",
        text: "Includes information such as passport numbers, health details, financial information, or information relating to minors.",
      },
      {
        term: "Processing",
        text: "Means any operation performed on personal data, including its collection, storage, use, disclosure, or deletion.",
      },
      {
        term: "Cookies",
        text: "Means small text files stored on your device to recognise repeat visits and improve functionality.",
      },
      {
        term: "Minor",
        text: "Means an individual under 18 years of age.",
      },
    ],
  },
  {
    id: "clause-2",
    number: "02",
    title: "Collection of Personal Data",
    paragraphs: [
      "We collect information you voluntarily share when enquiring about or booking a trip — your name, email, phone number, postal address, date of birth, passport and visa details, ID proofs, payment information, health or medical details relevant to trip suitability, dietary preferences, and emergency contact details. For group bookings, we may also collect information about your co-travellers.",
      "This information may reach us through our website enquiry forms, WhatsApp chats, emails, phone calls, or our sales representatives. We also automatically collect certain technical information when you browse our website — IP address, browser type, device identifiers, approximate location, session data, and cookies — using tools such as Google Analytics and Meta Pixel to understand usage and improve our platform.",
      "We do not purchase data from third-party brokers. Leads generated through our enquiry forms or ads may be stored in our internal systems for follow-up. Where international travel requires sensitive personal data — such as passport copies, visa forms, or fitness declarations — we collect this only where strictly necessary and with your consent.",
    ],
  },
  {
    id: "clause-3",
    number: "03",
    title: "Categories of Data We Collect",
    paragraphs: ["Depending on the service you use, we may collect and process:"],
    bullets: [
      "Contact Information — name, email, phone number, and emergency contact details.",
      "Identity Information — passport details, government ID, nationality, date of birth, and gender, where needed for booking or regulatory compliance.",
      "Financial Information — billing address and limited payment details (processed via secure third-party payment gateways), plus tax-related details where legally required.",
      "Travel & Booking Information — destination, preferences, accommodation, flight schedules, dietary needs, co-traveller details, and booking history.",
      "Health & Medical Information — voluntarily disclosed pre-existing conditions, allergies, or fitness declarations, particularly for adventure or high-altitude trips.",
      "Children's Information — where a minor is part of a booking, limited details (name, age, ID proof) collected strictly for booking purposes with verified parental/guardian consent.",
      "Technical & Usage Information — IP address, device/browser type, and cookies collected through our website to improve experience and security.",
    ],
  },
  {
    id: "clause-4",
    number: "04",
    title: "Cookies & Session Data",
    paragraphs: [
      "Our website uses cookies, pixels, and similar technologies to improve your experience, analyse traffic, and measure the effectiveness of our marketing. Essential cookies support core functions like session management and payment processing. Performance/analytics cookies (e.g. Google Analytics, Meta Pixel) help us understand site usage. Functional cookies remember preferences like saved itineraries, and marketing cookies help us show more relevant promotions.",
      "You can manage or disable cookies through your browser settings, though this may limit some site functionality. Continuing to use our website without disabling cookies is taken as consent to this use, in line with this Policy. We may also log technical details automatically — IP address, device identifiers, referral URLs, and clickstream data — mainly for analytics, fraud detection, and system security.",
    ],
  },
  {
    id: "clause-5",
    number: "05",
    title: "How We Use Your Data",
    paragraphs: [
      "We primarily use your data to manage your booking — hotel reservations, flights, transfers, and visa coordination — and to communicate with you about your trip, including pre-departure assistance and on-trip support.",
      "We also use it for customer service, grievance resolution, legal compliance (such as tax reporting or RBI's Liberalized Remittance Scheme declarations for international bookings), and internal analysis to improve our services. We process your data on the basis of your consent, the need to perform our contract with you, our legal obligations, and legitimate interests such as fraud prevention and system security.",
      "With your consent, we may send newsletters, trip recommendations, or promotional messages via email, WhatsApp, or SMS. You can opt out of marketing communications at any time. We may also use anonymised, aggregated data to study trends and improve our offerings — such data will not identify you individually.",
    ],
  },
  {
    id: "clause-6",
    number: "06",
    title: "Sharing & Disclosure of Data",
    paragraphs: [
      "To deliver your trip, we share relevant personal data with third-party vendors — airlines, hotels, transport operators, insurance providers, visa consultants, local guides, and destination partners — located in India or abroad depending on your itinerary. These vendors are expected to use your data only to the extent needed to deliver their part of the service; we are not responsible for a breach or misuse of data directly attributable to an independent third-party vendor.",
      "We do not sell or rent your data to advertisers. Ad-platform analytics (Google Ads, Meta) are run using aggregated, anonymised data rather than identifiable customer information. We may disclose your data where required by law, in response to valid legal process, or to protect the safety and integrity of our operations.",
    ],
  },
  {
    id: "clause-7",
    number: "07",
    title: "Storage, Retention & Security",
    paragraphs: [
      "Your data is stored on secure, access-controlled systems, limited to authorised personnel across our operations and support teams, each bound by confidentiality obligations. We use reasonable technical safeguards including password protection, role-based access, and encrypted transmission where applicable.",
      "We retain personal data only as long as necessary to fulfil the purpose it was collected for, or longer where required by law — typically from the date of booking through the conclusion of the client relationship, and longer where statutory record-keeping applies. No system is entirely immune to risk; in the unlikely event of a data breach, we will investigate, take corrective steps, and notify affected individuals and the relevant authorities as required under applicable Indian law, including the Digital Personal Data Protection Act, 2023.",
    ],
  },
  {
    id: "clause-8",
    number: "08",
    title: "Your Rights & Choices",
    paragraphs: [
      "You may request to review, correct, or delete the personal data we hold about you by writing to us through our official channels; we will act on verified requests within a reasonable time.",
      "You can unsubscribe from marketing communications at any time by clicking 'unsubscribe' in our emails or writing to us directly — you will continue to receive essential service communications about any active booking.",
      "We do not knowingly collect data from anyone under 18 without parental or guardian consent. Where a minor's details are part of a booking, that consent is verified and the data is subject to stricter access controls. If you believe your child has shared data with us without your consent, please contact us so we can address it.",
    ],
  },
  {
    id: "clause-9",
    number: "09",
    title: "Data of Overseas Travellers",
    paragraphs: [
      "We are an Indian entity and primarily comply with the Digital Personal Data Protection Act, 2023. For clients residing outside India, we extend equivalent safeguards — transparency, purpose limitation, and data minimisation — consistent with good international practice.",
      "Personal data of overseas travellers is collected and processed solely to deliver your trip, and is not disclosed to third parties beyond what is needed to fulfil your booking (airlines, hotels, ground handlers, insurers) or where legally required.",
    ],
  },
  {
    id: "clause-10",
    number: "10",
    title: "Use of Photos, Videos & Testimonials",
    paragraphs: [
      `Photos or videos may be captured during our trips by our team or authorised representatives for operational or promotional use. By joining an ${BRAND} trip, you consent to reasonable use of such media for our marketing, website, or social media. If you would prefer not to have identifiable images of you used, please notify us in writing before your trip begins.`,
    ],
  },
  {
    id: "clause-11",
    number: "11",
    title: "Legal Compliance",
    paragraphs: [
      "We comply with applicable Indian data protection law, including the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000, along with rules made under them. By using our services, you consent to your data being processed in line with these laws and this Policy.",
    ],
  },
  {
    id: "clause-12",
    number: "12",
    title: "Changes to This Policy",
    paragraphs: [
      "We may update this Policy from time to time to reflect changes in our operations, technology, or legal requirements. Updates will be published on our website with a revised 'Last Updated' date. We encourage you to review this Policy periodically.",
    ],
  },
];

export default function Privacy() {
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
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-neutral-500">Last updated: August 2026</p>
        </div>
      </header>

      {/* Main editorial layout */}
      <section className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[230px_1fr] lg:gap-20">
          {/* Quiet sticky section index on desktop */}
          <aside className="hidden lg:block">
            <nav
              aria-label="Privacy policy sections"
              className="no-scrollbar sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                On this page
              </p>
              <ul className="mt-4 space-y-2.5 border-l border-neutral-200 pl-4">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block text-[13.5px] leading-snug text-neutral-500 transition-colors hover:text-brand-700 focus-visible:text-brand-700 focus-visible:outline-none"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-neutral-200/80 pt-5">
                <p className="text-xs leading-relaxed text-neutral-500">
                  Questions about your personal data?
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
          <div className="max-w-[70ch]">
            {/* Overview */}
            <section id="overview" className="scroll-mt-28">
              <h2 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                Overview
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                <p>
                  {BRAND} (operating at {SITE_DOMAIN}) values the trust you place in us when you
                  use our services. This Privacy Policy explains how we collect, use, store, share
                  and protect your personal data when you engage with our website, WhatsApp, email,
                  or any other booking channel, and outlines your rights and choices regarding that
                  data.
                </p>
                <p>
                  This Policy applies to travellers and clients (in India and abroad) who book or
                  participate in any trip we organize; visitors who interact with our website,
                  booking forms, or WhatsApp/email channels; prospective clients who share details
                  during an enquiry even if no booking follows; and anyone else whose data we
                  process in connection with our services, including a parent/guardian sharing
                  details for a minor or a nominee providing emergency contact information.
                </p>
                <p>
                  By using our services, you acknowledge that you have read and understood this
                  Policy and consent to the practices described here.
                </p>
              </div>
            </section>

            {/* Clauses 1–12 */}
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="mt-10 scroll-mt-28 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12"
              >
                <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                  <span className="shrink-0 tabular-nums text-brand-600">{section.number}</span>
                  <span>{section.title}</span>
                </h2>

                {section.paragraphs && (
                  <div className="mt-4 space-y-4 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                    {section.paragraphs.map((text, pIdx) => (
                      <p key={pIdx}>{text}</p>
                    ))}
                  </div>
                )}

                {section.definitions && (
                  <dl className="mt-4 space-y-4 text-[15px] leading-[1.72] text-neutral-600 sm:text-[15.5px]">
                    {section.definitions.map((item) => (
                      <div key={item.term}>
                        <dt className="font-semibold text-neutral-900">
                          &lsquo;{item.term}&rsquo;
                        </dt>
                        <dd className="mt-0.5">{item.text}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15.5px] leading-[1.72] text-neutral-600 marker:text-brand-600 sm:text-[16px]">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* 13 Contact & Grievance Redressal */}
            <section
              id="clause-13"
              className="mt-10 scroll-mt-28 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12"
            >
              <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-[22px]">
                <span className="shrink-0 tabular-nums text-brand-600">13</span>
                <span>Contact &amp; Grievance Redressal</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.78] text-neutral-600 sm:text-[16px]">
                For any questions, requests, or grievances relating to your personal data, please
                write to us at:
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 rounded-xl border border-neutral-200/80 bg-neutral-50/70 p-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
                    Grievance Officer
                  </dt>
                  <dd className="mt-1.5 text-[15.5px] font-semibold text-neutral-950">
                    Grievance Redressal Desk
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
                    Phone
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={PHONE_HREF}
                      className="text-[15.5px] font-medium text-neutral-900 tabular-nums transition-colors hover:text-brand-700"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
                    Email &amp; General Queries
                  </dt>
                  <dd className="mt-1.5 break-all">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-[15.5px] font-medium text-brand-700 underline decoration-brand-200 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-brand-600"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
              </dl>
            </section>

            {/* Quiet closing link */}
            <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-neutral-200/80 pt-8 sm:flex-row sm:items-center">
              <p className="text-sm text-neutral-500">
                Want to review, update, or remove your data?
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
