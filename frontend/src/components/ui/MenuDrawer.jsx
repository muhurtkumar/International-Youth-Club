import { useEffect, useRef } from "react";
import { X, ExternalLink } from "lucide-react";
import { drawerSections } from "../../data/navData";

export default function MenuDrawer({ open, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
      <aside role="dialog" aria-modal="true" aria-label="Site menu"
        className={`absolute left-0 top-0 flex h-full w-[88vw] max-w-[420px] flex-col rounded-r-3xl bg-ink-800 text-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
          <button ref={closeRef} onClick={onClose} aria-label="Close menu" className="rounded-full p-2 hover:bg-white/10"><X size={24} /></button>
        </div>

        <div className="drawer-scroll flex-1 overflow-y-auto pb-8">
          {drawerSections.map((s) => (
            <section key={s.title} className="pt-5">
              <h2 className="px-5 pb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">{s.title}</h2>
              <ul>
                {s.items.map(({ label, href, icon: Icon, external }) => (
                  <li key={label}>
                    <a href={href} onClick={onClose} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}
                      className="group flex items-center gap-4 px-5 py-3.5 text-[15px] font-medium text-neutral-100 transition hover:bg-white/10 hover:text-brand-400 focus-visible:bg-white/10 focus-visible:outline-none">
                      <Icon size={21} strokeWidth={1.6} className="shrink-0 text-neutral-300 group-hover:text-brand-400" />
                      <span className="flex-1">{label}</span>
                      {external && <ExternalLink size={15} className="text-neutral-400" />}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </aside>
    </div>
  );
}