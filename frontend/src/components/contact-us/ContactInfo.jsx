import { MapPin, Mail, Phone, MessageCircle, Clock, ExternalLink } from "lucide-react";

const ADDRESS =
  "Plot No. 2A, Kh. No. 294, First Floor, Kehar Singh Estate, Lane No. 2, Westend Marg, Near Saket Metro Station, Saidulajab, New Delhi – 110030";
const PHONE_DISPLAY = "+91 78279 56046";
const PHONE_HREF = "tel:+917827956046";
const WHATSAPP_HREF = `https://wa.me/917827956046?text=${encodeURIComponent(
  "Hi! I'd like to know more about your trips."
)}`;
const INSTAGRAM_HREF =
  "https://www.instagram.com/internationalyouthclub?lqvp=MWNrc2o3ZWZ5bXRidw%3D%3D";
const EMAIL = "bookings@internationalyouthclub.org";
const MAP_QUERY = encodeURIComponent(
  "Kehar Singh Estate, Lane No. 2, Westend Marg, Saidulajab, Saket, New Delhi 110030"
);
const MAP_EMBED_SRC = `https://maps.google.com/maps?q=${MAP_QUERY}&t=h&z=16&output=embed`;
const MAP_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

function InstagramIcon({ size = 16 }) {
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
      className="shrink-0 text-neutral-700"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const tileCls =
  "flex items-center gap-2.5 rounded-lg bg-neutral-100 px-3.5 py-2.5 text-sm text-neutral-800 transition-colors duration-150 hover:bg-neutral-200/80 min-w-0";

export default function ContactInfo() {
  return (
    <div className="flex h-full flex-col gap-5 rounded-xl border border-neutral-300 bg-white p-6 sm:p-8">
      {/* Contact details box */}
      <div className="space-y-2.5 rounded-xl border border-neutral-300/90 p-3.5 sm:p-4">
        <a
          href={MAP_OPEN_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-start gap-2.5 rounded-lg bg-neutral-100 px-3.5 py-3 text-sm leading-relaxed text-neutral-800 transition-colors duration-150 hover:bg-neutral-200/80"
        >
          <MapPin size={16} className="mt-1 shrink-0 text-neutral-700" aria-hidden="true" />
          <span>{ADDRESS}</span>
        </a>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a href={`mailto:${EMAIL}`} className={tileCls}>
            <Mail size={16} className="shrink-0 text-neutral-700" aria-hidden="true" />
            <span className="truncate">{EMAIL}</span>
          </a>
          <div className="flex items-center gap-2.5 rounded-lg bg-neutral-100 px-3.5 py-2.5 text-sm text-neutral-800 min-w-0">
            <Clock size={16} className="shrink-0 text-neutral-700" aria-hidden="true" />
            <span className="truncate">Mon – Sat, 11 AM – 7 PM</span>
          </div>
          <a href={PHONE_HREF} className={`${tileCls} tabular-nums`}>
            <Phone size={16} className="shrink-0 text-neutral-700" aria-hidden="true" />
            <span className="truncate">{PHONE_DISPLAY}</span>
          </a>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noreferrer"
            className={tileCls}
          >
            <MessageCircle size={16} className="shrink-0 text-neutral-700" aria-hidden="true" />
            <span className="truncate">Message on WhatsApp</span>
          </a>
          <a
            href={INSTAGRAM_HREF}
            target="_blank"
            rel="noreferrer"
            className={tileCls}
          >
            <InstagramIcon size={16} />
            <span className="truncate">Instagram DM</span>
          </a>
        </div>
      </div>

      {/* Satellite Google Map embed */}
      <div className="flex flex-1 flex-col">
        <div className="relative h-[300px] w-full flex-1 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 sm:min-h-[320px]">
          <iframe
            title="International Youth Club Office Location Map"
            src={MAP_EMBED_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
        <a
          href={MAP_OPEN_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-2.5 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-neutral-600 transition-colors hover:text-brand-700"
        >
          Open in Google Maps
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
