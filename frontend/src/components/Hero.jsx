import { useState, useEffect } from "react";
import { Search, VideoOff, Video } from "lucide-react";
import HeroVideo from "./HeroVideo";
import { quickChips, searchHints } from "../data/navData";

// Replace with your stitched file (or an array of the 17-18 clips)
const CLIPS = ["/videos/hero.mp4"];

export default function Hero() {
  const [videoOff, setVideoOff] = useState(() => {
    try { return localStorage.getItem("hero-video-off") === "1"; } catch { return false; }
  });
  const [q, setQ] = useState("");
  const [hint, setHint] = useState(0);

  useEffect(() => {
    try { localStorage.setItem("hero-video-off", videoOff ? "1" : "0"); } catch {}
  }, [videoOff]);

  useEffect(() => {
    const t = setInterval(() => setHint((h) => (h + 1) % searchHints.length), 2500);
    return () => clearInterval(t);
  }, []);

  const submit = (e) => { e.preventDefault(); if (q.trim()) window.location.href = `/search?q=${encodeURIComponent(q.trim())}`; };

  return (
    <section className="relative flex min-h-[calc(100svh-9rem)] items-center justify-center overflow-hidden text-white">
      <HeroVideo clips={CLIPS} poster="/videos/hero-poster.jpg" disabled={videoOff} />

      {/* Video toggle: always visible, top-right of the banner */}
      <button onClick={() => setVideoOff((v) => !v)} aria-pressed={videoOff}
        title={videoOff ? "Play background video" : "Turn off video to save data"}
        className="absolute right-3 top-3 z-20 flex items-center gap-2 rounded-full bg-black/50 px-3.5 py-2 text-xs font-medium backdrop-blur hover:bg-black/70 sm:right-5 sm:top-5 sm:text-sm">
        {videoOff ? <Video size={16} /> : <VideoOff size={16} />}
        <span>{videoOff ? "Play video" : "Turn off video"}</span>
      </button>

      <div className="relative z-10 flex w-full flex-col items-center px-4 py-16 text-center">
        <h1 className="text-5xl font-extrabold leading-none tracking-tight drop-shadow-lg sm:text-7xl lg:text-8xl">International Youth Club IYT</h1>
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
        <p className="mt-10 text-sm text-white/80 sm:text-base">#India's new-age youth travel brand</p>
      </div>
    </section>
  );
}