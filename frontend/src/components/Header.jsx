import { useState, useEffect } from "react";
import { Phone, Menu as MenuIcon, ChevronDown, MessageCircle } from "lucide-react";
import { mainNav, destinations, founders } from "../data/navData";


function InstagramIcon({ size = 20, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}


const WHATSAPP = "https://wa.me/919821114436";

function DropPanel({ menu }) {
  if (menu === "founders")
    return (
      <div className="mx-auto flex max-w-3xl flex-wrap gap-3 p-5">
        {founders.map((f) => (
          <a key={f.name} href={f.href} className="rounded-xl bg-brand-50 px-5 py-3 text-sm font-medium text-brand-900 hover:bg-brand-100">{f.name}</a>
        ))}
      </div>
    );
  const list = destinations[menu];
  if (!list)
    return <p className="p-5 text-center text-sm text-neutral-500">Coming soon</p>;
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 p-6 md:grid-cols-3 lg:grid-cols-4">
      {list.map((c) => (
        <div key={c.slug}>
          <a href={`/tours/${c.slug}`} className="text-sm font-semibold text-brand-700 hover:underline">{c.name}</a>
          <ul className="mt-2 space-y-1">
            {c.cities.map((city) => (
              <li key={city}><a href={`/tours/${c.slug}/${city.toLowerCase().replace(/\s+/g, "-")}`} className="text-sm text-neutral-600 hover:text-brand-600">{city}</a></li>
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
    <header className="sticky top-0 z-30 bg-white shadow-sm" onMouseLeave={() => setOpen(null)}>
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <a href="/" aria-label="Home"><img src="/logo.png" alt="Logo" className="h-11 w-auto sm:h-14" /></a>
        <div className="flex items-center gap-2 sm:gap-3">
          <a href="https://instagram.com" className="hidden items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium hover:border-brand-500 md:flex">
           <InstagramIcon size={20} className="text-pink-600" /> 265k
          </a>
          <a href="tel:+919821114436" className="hidden items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium hover:border-brand-500 sm:flex">
            <Phone size={18} /> +91 98211 14436
          </a>
          <a href={WHATSAPP} aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 text-white hover:bg-brand-700">
            <MessageCircle size={22} />
          </a>
          <button onClick={onMenu} className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2.5 text-sm font-medium hover:border-brand-500">
            Menu <MenuIcon size={18} />
          </button>
        </div>
      </div>

      <nav aria-label="Main" className="no-scrollbar flex gap-1 overflow-x-auto border-t border-neutral-100 px-3 sm:px-6">
        {mainNav.map((n) => {
          const content = (
            <>
              {n.emoji && <span aria-hidden>{n.emoji}</span>}
              {n.label}
              {n.badge && <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">{n.badge}</span>}
              {n.menu && <ChevronDown size={15} className={`transition ${open === n.menu ? "rotate-180" : ""}`} />}
            </>
          );
          const cls = "flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-3.5 text-sm font-medium text-neutral-800 hover:text-brand-600";
          return n.menu ? (
            <button key={n.label} className={cls} aria-expanded={open === n.menu}
              onMouseEnter={() => setOpen(n.menu)}
              onClick={() => setOpen(open === n.menu ? null : n.menu)}>{content}</button>
          ) : (
            <a key={n.label} href={n.href} className={cls} onMouseEnter={() => setOpen(null)}>{content}</a>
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