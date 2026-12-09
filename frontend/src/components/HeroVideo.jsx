import { useEffect, useRef, useState } from "react";

/**
 * Plays `clips` back-to-back with no flicker (two stacked <video>s; the next clip is
 * preloaded in the hidden one). Pass ONE stitched file for best performance.
 * If `disabled` or the user prefers reduced motion / Data Saver, only the poster is shown.
 */
export default function HeroVideo({ clips, poster, disabled }) {
  const a = useRef(null), b = useRef(null);
  const [active, setActive] = useState(0);
  const idx = useRef(0);
  const refs = [a, b];

  const saveData = typeof navigator !== "undefined" && navigator.connection?.saveData;
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const off = disabled || saveData || reduced || !clips?.length;

  useEffect(() => {
    if (off) return;
    const first = a.current;
    first.src = clips[0];
    first.play().catch(() => {});
    if (clips.length > 1) { b.current.src = clips[1]; b.current.load(); }
  }, [off, clips]);

  const handleEnded = (i) => () => {
    if (i !== active) return;
    const n = clips.length;
    if (n === 1) { refs[i].current.play(); return; }
    const next = 1 - i;
    refs[next].current.play().catch(() => {});
    setActive(next);
    idx.current = (idx.current + 1) % n;
    // preload the clip after the one now playing into the video that just finished
    const done = refs[i].current;
    done.src = clips[(idx.current + 1) % n];
    done.load();
  };

  return (
    <div className="absolute inset-0 bg-brand-900">
      {poster && <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      {!off && refs.map((r, i) => (
        <video key={i} ref={r} muted playsInline preload="auto" onEnded={handleEnded(i)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
    </div>
  );
}