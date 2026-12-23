import { useState, useEffect } from "react";
import { Search, VideoOff, Video, ArrowRight } from "lucide-react";
import HeroVideo from "./HeroVideo";
import { quickChips, searchHints } from "../../data/navData";

const CLIPS = ["/videos/hero.mp4"];

const stats = [
  "★ 4.9 rated by travellers",
  "10K+ travellers hosted",
  "20.5K on Instagram",
  "23 destinations",
  "24×7 support on trip",
  "Trips from ₹17,999",
];

// date is YYYY-MM-DD. Update it whenever the next trip changes.
const nextDeparture = { place: "Meghalaya", date: "2026-12-12", href: "/tours/meghalaya" };

function daysUntil(dateStr) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((new Date(dateStr) - today) / 86400000);
}

export default function Hero() {
  const [videoOff, setVideoOff] = useState(() => {
    try { return localStorage.getItem("hero-video-off") === "1"; } catch { return false; }
  });
  const [q, setQ] = useState("");
  const [hint, setHint] = useState(0);

  useEffect(() => {
    try { localStorage.setItem("hero-video-off", videoOff ? "1" : "0"); } catch { /* ignore storage errors */ }
  }, [videoOff]);

  useEffect(() => {
    const t = setInterval(() => setHint((h) => (h + 1) % searchHints.length), 2500);
    return () => clearInterval(t);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (q.trim()) window.location.href = `/search?q=${encodeURIComponent(q.trim())}`;
  };

  const days = daysUntil(nextDeparture.date);
  const dateLabel = new Date(nextDeparture.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

  return (
    <div className="bg-slate-50 pb-28 sm:pb-32">
<div className="relative px-3 sm:px-4">
      <section className="relative flex min-h-16 flex-col overflow-hidden rounded-[1.75rem] text-white sm:min-h-[calc(100svh-1rem)] sm:rounded-[2.5rem]">
        <HeroVideo clips={CLIPS} poster="/videos/hero-poster.jpg" disabled={videoOff} />

        <button onClick={() => setVideoOff((v) => !v)} aria-pressed={videoOff}
          title={videoOff ? "Play background video" : "Turn off video to save data"}
          className="absolute right-3 top-3 z-20 flex items-center gap-2 rounded-full bg-black/50 px-3.5 py-2 text-xs font-medium backdrop-blur hover:bg-black/70 sm:right-5 sm:top-5 sm:text-sm">
          {videoOff ? <Video size={16} /> : <VideoOff size={16} />}
          <span>{videoOff ? "Play video" : "Turn off video"}</span>
        </button>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-6 pt-16 text-center">
          <h1 className="max-w-5xl text-4xl font-extrabold leading-tight tracking-tight drop-shadow-lg sm:text-6xl lg:text-7xl">International Youth Club IYT</h1>
          <p className="mt-4 text-xl font-bold tracking-tight sm:text-3xl">
            MAKING TRAVEL <span className="text-yellow-300">GOATED</span>
          </p>

          <form onSubmit={submit} role="search" className="mt-8 flex w-full max-w-2xl items-center gap-2 rounded-full bg-white p-1.5 shadow-xl ring-4 ring-white/30">
            <Search size={20} className="ml-3 shrink-0 text-neutral-500" />
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search destinations"
              placeholder={`Try ${searchHints[hint]}…`}
              className="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-base text-neutral-800 placeholder:text-neutral-400 focus:outline-none" />
            <button type="submit" className="rounded-full bg-brand-500 px-5 py-2.5 font-semibold text-white hover:bg-brand-600 sm:px-8">Search</button>
          </form>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {quickChips.map((c) => (
              <a key={c.label} href={`/search?q=${encodeURIComponent(c.label)}`}
                className="rounded-full border border-white/40 bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur hover:bg-white/30">
                {c.emoji && <span className="mr-1">{c.emoji}</span>}{c.label}
              </a>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/80 sm:text-base">#India's new-age youth travel brand</p>
        </div>

        {/* Stats: one scrollable row on mobile, centered on desktop */}
        <div className="relative z-10 px-4 pb-24 sm:pb-28">
          <div className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto border-t border-white/20 pt-5 lg:justify-center">
            {stats.map((s) => (
              <span key={s} className="shrink-0 whitespace-nowrap rounded-full border border-white/30 bg-black/25 px-4 py-2 text-sm font-medium backdrop-blur">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Floating card overlapping the banner's bottom edge */}
      {days >= 0 && (
        <a href={nextDeparture.href}
          className="absolute -bottom-9 left-1/2 z-20 flex w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 items-center gap-3 rounded-2xl bg-white px-5 py-4 text-neutral-900 shadow-xl transition hover:shadow-2xl">
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-70" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-brand-500" />
          </span>
          <p className="min-w-0 flex-1 truncate text-sm sm:text-lg">
            Next departure: <b className="text-brand-700">{nextDeparture.place}</b>
            <span className="text-neutral-500"> · {dateLabel} · {days === 0 ? "today" : `in ${days} day${days > 1 ? "s" : ""}`}</span>
          </p>
          <span className="flex shrink-0 items-center gap-1 font-bold text-brand-700">See it <ArrowRight size={18} /></span>
        </a>
           )}
    </div>
    </div>
  );
}