import { useState, useEffect } from "react";
import { Phone, Menu as MenuIcon, ChevronDown } from "lucide-react";
import { mainNav, destinations, founders } from "../data/navData";

function InstagramIcon({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const WHATSAPP = "https://wa.me/917827956046";
const INSTAGRAM_URL =
  "https://www.instagram.com/internationalyouthclub?lqvp=MWNrc2o3ZWZ5bXRidw%3D%3D";

function DropPanel({ menu }) {
  if (menu === "founders")
    return (
      <div className="mx-auto flex max-w-3xl flex-wrap gap-3 p-5">
        {founders.map((f) => (
          <a
            key={f.name}
            href={f.href}
            className="rounded-xl bg-brand-50 px-5 py-3 text-sm font-medium text-brand-900 hover:bg-brand-100"
          >
            {f.name}
          </a>
        ))}
      </div>
    );
  const list = destinations[menu];
  if (!list)
    return (
      <p className="p-5 text-center text-sm text-neutral-500">Coming soon</p>
    );
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 p-6 md:grid-cols-3 lg:grid-cols-4">
      {list.map((c) => (
        <div key={c.slug}>
          <a
            href={`/tours/${c.slug}`}
            className="text-sm font-semibold text-brand-700 hover:underline"
          >
            {c.name}
          </a>
          <ul className="mt-2 space-y-1">
            {c.cities.map((city) => (
              <li key={city}>
                <a
                  href={`/tours/${c.slug}/${city.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-sm text-neutral-600 hover:text-brand-600"
                >
                  {city}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function Header({ onMenu }) {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <header
      className="sticky top-0 z-30 bg-white shadow-sm"
      onMouseLeave={() => setOpen(null)}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <a href="/" aria-label="Home">
          <img src="/logo.png" alt="Logo" className="h-11 w-auto sm:h-14" />
        </a>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium hover:border-brand-500 md:flex"
          >
            <InstagramIcon size={20} className="text-pink-600" /> 20.5k
          </a>
          <a
            href="tel:+917827956046"
            className="hidden items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium hover:border-brand-500 sm:flex"
          >
            <Phone size={18} /> +91 78279 56046
          </a>
          <a
            href={WHATSAPP}
            aria-label="WhatsApp"
            className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 text-white hover:bg-brand-700"
          >
            <WhatsAppIcon size={24} />
          </a>
          <button
            onClick={onMenu}
            className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium hover:border-brand-500"
          >
            Menu <MenuIcon size={18} />
          </button>
        </div>
      </div>

      <nav
        aria-label="Main"
        className="no-scrollbar flex gap-1 overflow-x-auto border-t border-neutral-100 px-3 sm:px-6"
      >
        {mainNav.map((n) => {
          const content = (
            <>
              {n.emoji && <span aria-hidden>{n.emoji}</span>}
              {n.label}
              {n.badge && (
                <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {n.badge}
                </span>
              )}
              {n.menu && (
                <ChevronDown
                  size={15}
                  className={`transition ${open === n.menu ? "rotate-180" : ""}`}
                />
              )}
            </>
          );
          const cls =
            "flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-3.5 text-sm font-medium text-neutral-800 hover:text-brand-600";
          return n.menu ? (
            <button
              key={n.label}
              className={cls}
              aria-expanded={open === n.menu}
              onMouseEnter={() => setOpen(n.menu)}
              onClick={() => setOpen(open === n.menu ? null : n.menu)}
            >
              {content}
            </button>
          ) : (
            <a
              key={n.label}
              href={n.href}
              className={cls}
              onMouseEnter={() => setOpen(null)}
            >
              {content}
            </a>
          );
        })}
      </nav>

      {open && (
        <div className="absolute left-0 right-0 top-full border-t bg-white shadow-xl">
          <DropPanel menu={open} />
        </div>
      )}
    </header>
  );
}
