import { useState } from "react";
import { X, ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="relative flex items-center justify-center gap-2 bg-gradient-to-r from-brand-100 via-brand-50 to-brand-100 px-10 py-2 text-xs sm:text-sm">
      <span className="hidden rounded-full bg-neutral-900 px-2.5 py-1 text-[11px] font-semibold text-white sm:inline">Founder Hosted</span>
      <p className="truncate text-center font-semibold text-neutral-900">
        🔥 Nepal New Year Special <span className="hidden font-normal sm:inline">— travel Nepal with our founder Sourabh</span>
      </p>
      <a href="/nepal" className="flex shrink-0 items-center gap-1 rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white hover:bg-brand-800">
        Book Now <ArrowRight size={12} />
      </a>
      <button onClick={() => setOpen(false)} aria-label="Dismiss announcement" className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-700 hover:text-black">
        <X size={18} />
      </button>
    </div>
  );
}