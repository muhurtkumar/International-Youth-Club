import { Lock } from "lucide-react";

const PHONE_DISPLAY = "+91 78279 56046";
const PHONE_HREF = "tel:+917827956046";
const WHATSAPP_HREF = `https://wa.me/917827956046?text=${encodeURIComponent(
  "Hi! I'd like to know more about your trips."
)}`;
const INSTAGRAM_HREF =
  "https://www.instagram.com/internationalyouthclub?lqvp=MWNrc2o3ZWZ5bXRidw%3D%3D";

function YouTubeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const footerFounders = [
  {
    name: "Sanyam Sharma",
    handle: "@sharmajikabaddabeta",
    initial: "S",
    href: "/founders/sanyam",
    gradient: "from-orange-500 to-yellow-400",
  },
  {
    name: "Sourabh Singh",
    handle: "@damnsourabh",
    initial: "S",
    href: "/founders/sourabh",
    gradient: "from-blue-600 to-sky-400",
  },
];

const exploreLinks = [
  { label: "Upcoming Trips", href: "/upcoming" },
  { label: "Christmas & New Year Sale", href: "/sale" },
  { label: "Weekend Trips", href: "/weekend" },
  { label: "Long Weekend", href: "/long-weekends" },
  { label: "Experiential Trips", href: "/experiential" },
  { label: "Events & Festivals", href: "/events" },
  { label: "Travel Blogs", href: "/travel-blogs" },
  { label: "Corporate Tours", href: "/corporate" },
  { label: "Gift Cards", href: "/gift-cards" },
  { label: "Write for Us", href: "/write" },
];

const aboutLinks = [
  { label: "Our Story", href: "/about-us" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Careers", href: "/careers" },
  { label: "Who Travel With Us", href: "/who" },
  { label: "What We Offer", href: "/what-we-offer" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contact-us" },
  { label: "Book Now", href: "/book-now" },
  { label: "Payment", href: "/payment" },
  { label: "No COST EMI", href: "/emi" },
  { label: "Feedback Form", href: "/feedback" },
  { label: "Visa Assistance", href: "/visa" },
];

const termsLinks = [
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Customer Success & Support", href: "/support" },
  { label: "Privacy", href: "/privacy" },
  { label: "Cancellation", href: "/cancellation" },
];

function LinkColumn({ title, links }) {
  return (
    <div className="min-w-0">
      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">{title}</h3>
      <ul className="mt-6 space-y-4">
        {links.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="text-[15px] leading-snug text-neutral-200 transition-colors duration-150 hover:text-brand-400 focus-visible:text-brand-400 focus-visible:outline-none"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-neutral-300">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12">
        {/* Top 5-column directory */}
        <div className="grid grid-cols-2 gap-x-10 gap-y-12 md:grid-cols-3 lg:grid-cols-[1.45fr_1fr_1fr_1fr_1fr]">
          {/* Brand, socials & founders */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 lg:pr-6">
            <a
              href="/"
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              <img
                src="/logo.png"
                alt="International Youth Club IYT"
                className="h-9 w-9 rounded-full object-contain"
              />
              <span className="text-xl font-bold tracking-tight text-white">
                International Youth Club
              </span>
            </a>

            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-neutral-400">
              India&apos;s new-age youth travel brand. Group trips with a trip captain, a gang of
              new friends and zero planning stress — making travel GOATed.
            </p>

            {/* Social icon tiles */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="grid h-11 w-11 place-items-center rounded-xl bg-[#242424] text-white transition-colors duration-150 hover:bg-[#333333]"
              >
                <YouTubeIcon size={18} />
              </a>
              <a
                href={INSTAGRAM_HREF}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-xl bg-[#242424] text-white transition-colors duration-150 hover:bg-[#333333]"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-xl bg-[#242424] text-white transition-colors duration-150 hover:bg-[#333333]"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-xl bg-[#242424] text-white transition-colors duration-150 hover:bg-[#333333]"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>

            {/* Founders */}
            <div className="mt-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-400">
                Founders
              </h3>
              <div className="mt-4 flex flex-col gap-3">
                {footerFounders.map((f) => (
                  <a
                    key={f.href}
                    href={f.href}
                    className="flex w-fit min-w-[235px] items-center gap-3 rounded-full bg-[#1f1f1f] py-2 pl-2.5 pr-6 transition-colors duration-150 hover:bg-[#2a2a2a]"
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br ${f.gradient} text-sm font-bold text-white`}
                    >
                      {f.initial}
                    </span>
                    <span className="min-w-0 leading-tight">
                      <span className="block truncate text-[15px] font-semibold text-white">
                        {f.name}
                      </span>
                      <span className="block truncate text-[13px] text-neutral-400">
                        {f.handle}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <LinkColumn title="Explore" links={exploreLinks} />
          <LinkColumn title="About Us" links={aboutLinks} />
          <LinkColumn title="Support" links={supportLinks} />
          <LinkColumn title="Terms & Info" links={termsLinks} />
        </div>

        {/* Contact & offices row */}
        <div className="mt-14 border-t border-white/10 pt-10">
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-[0.85fr_0.9fr_1.1fr_1.25fr_1.25fr]">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">Call</h3>
              <a
                href={PHONE_HREF}
                className="mt-4 inline-block text-[15px] text-neutral-200 tabular-nums transition-colors duration-150 hover:text-brand-400"
              >
                {PHONE_DISPLAY}
              </a>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                WhatsApp
              </h3>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-[15px] text-neutral-200 tabular-nums transition-colors duration-150 hover:text-brand-400"
              >
                {PHONE_DISPLAY}
              </a>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Business Hours
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-200">
                Mon – Sat, 11:00 AM – 7:00 PM
                <br />
                Sunday closed
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Corporate Office
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-200">
                Plot No. 2A, Kh. No. 294, First Floor, Kehar Singh Estate, Lane No. 2, Westend
                Marg, Near Saket Metro Station, Saidulajab, New Delhi – 110030
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                Registered Office
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-200">
                F 12/1, Third Floor, L/S, Malviya Nagar, New Delhi – 110017
              </p>
            </div>
          </div>
        </div>

        {/* Payment verification notice */}
        <div className="mt-10 flex items-center gap-3 rounded-xl border border-white/10 bg-[#1c1c1c] px-5 py-4 text-sm text-neutral-300">
          <Lock size={16} className="shrink-0 text-amber-400" aria-hidden="true" />
          <p className="leading-relaxed">
            Pay only to <strong className="font-semibold text-white">International Youth Club</strong>,
            on your official booking link or in the trip app. We never ask you to pay a personal
            account.
          </p>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-8 pb-16 text-xs text-neutral-400 sm:pb-0 sm:pr-20">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© {new Date().getFullYear()} INTERNATIONAL YOUTH CLUB IYT</span>
            <span aria-hidden="true">·</span>
            <span>All rights reserved</span>
            <span aria-hidden="true">·</span>
            <a href="/terms" className="transition-colors hover:text-white">
              Terms
            </a>
            <span aria-hidden="true">·</span>
            <a href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </a>
            <span aria-hidden="true">·</span>
            <a href="/cancellation" className="transition-colors hover:text-white">
              Cancellation
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
