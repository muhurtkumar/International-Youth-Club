import { Mail, Phone, MessageCircle } from "lucide-react";
import ContactForm from "../components/contact-us/ContactForm";
import airplaneImage from "../assets/airplane.avif";

const EMAIL = "bookings@internationalyouthclub.org";
const PHONE_DISPLAY = "+91 78279 56046";
const PHONE_HREF = "tel:+917827956046";
const WHATSAPP_HREF = `https://wa.me/917827956046?text=${encodeURIComponent(
  "Hi! I'd like to book a trip with International Youth Club."
)}`;
const INSTAGRAM_HREF =
  "https://www.instagram.com/internationalyouthclub?lqvp=MWNrc2o3ZWZ5bXRidw%3D%3D";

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
      className="shrink-0"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const quickLinks = [
  {
    label: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: <Mail size={18} aria-hidden="true" className="shrink-0" />,
    external: false,
  },
  {
    label: PHONE_DISPLAY,
    href: PHONE_HREF,
    icon: <Phone size={18} aria-hidden="true" className="shrink-0" />,
    external: false,
    tabular: true,
  },
  {
    label: "Message on WhatsApp",
    href: WHATSAPP_HREF,
    icon: <MessageCircle size={18} aria-hidden="true" className="shrink-0" />,
    external: true,
  },
  {
    label: "Instagram DM",
    href: INSTAGRAM_HREF,
    icon: <InstagramIcon size={18} />,
    external: true,
  },
];

export default function BookNow() {
  return (
    <main>
      {/* Top heading band */}
      <section className="bg-white px-5 pb-12 pt-14 text-center sm:px-8 sm:pb-14 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="mx-auto max-w-5xl">
          <h1
            className="font-extrabold leading-[1.06] tracking-tight text-neutral-950"
            style={{ fontSize: "clamp(2.5rem, 6.2vw, 5.25rem)" }}
          >
            Book Your Dream Trip
            <br />
            Today
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base lg:text-[17px]">
            Ready to explore the world? Let us craft your perfect getaway. From exotic destinations
            to cultural adventures, your dream trip is just a booking away.
          </p>
        </div>
      </section>

      {/* Two-column form + quick contact links & atmospheric visual */}
      <section className="bg-neutral-100 px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
          {/* Left column: booking inquiry form + contact links */}
          <div className="flex flex-col gap-5">
            <div>
              <ContactForm />
            </div>

            <div className="rounded-xl border border-neutral-300 bg-white p-5 sm:p-6">
              <ul className="space-y-2.5">
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className={`flex items-center gap-3 rounded-lg bg-neutral-100 px-4 py-2.5 text-[15px] text-neutral-800 transition-colors hover:bg-neutral-200/75 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                        item.tabular ? "tabular-nums" : ""
                      }`}
                    >
                      {item.icon}
                      <span className="min-w-0 truncate">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: dark-framed visual panel */}
          <div className="flex flex-col rounded-2xl bg-[#111111] p-4 sm:p-5">
            <div className="relative min-h-[420px] flex-1 overflow-hidden rounded-xl bg-neutral-900 lg:min-h-0">
              <img
                src={airplaneImage}
                alt="Commercial airplane soaring straight up through moody clouds"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 px-6 pb-8 text-center sm:px-8 sm:pb-10">
                <p className="font-display text-3xl font-semibold italic leading-tight text-white sm:text-4xl lg:text-[40px]">
                  Journey Beyond Imagination
                </p>
                <p className="mt-2.5 text-sm italic text-white/90 sm:text-base">
                  Trust the best to guide your travels
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
