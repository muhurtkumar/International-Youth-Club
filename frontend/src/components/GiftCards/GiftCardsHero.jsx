export default function GiftCardsHero() {
  return (
    <section className="relative overflow-hidden bg-[#125d60] text-white">
      {/* Sunburst background */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 320"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="1440" height="320" fill="#0d5b5e" />
        <g transform="translate(720,160)" fill="#157073" opacity="0.55">
          {Array.from({ length: 16 }).map((_, i) => (
            <path
              key={i}
              d="M0 0 L-75 -620 L75 -620 Z"
              transform={`rotate(${i * 22.5})`}
            />
          ))}
        </g>
        {/* Subtle dark vignette edges */}
        <defs>
          <radialGradient id="gc-hero-vig" cx="50%" cy="50%" r="65%">
            <stop offset="40%" stopColor="rgba(0,0,0,0)" />
            <stop offset="100%" stopColor="rgba(4,24,26,0.45)" />
          </radialGradient>
        </defs>
        <rect width="1440" height="320" fill="url(#gc-hero-vig)" />
      </svg>

      {/* Left tilted gift card previews (desktop/tablet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-6 hidden h-[380px] w-[300px] md:block lg:left-0 lg:w-[340px]"
      >
        <div className="absolute left-36 -top-4 h-44 w-32 rotate-[12deg] rounded-lg border-4 border-[#f4a71c] bg-[#9f1c20] p-2 shadow-xl">
          <p className="text-[11px] font-extrabold leading-tight text-[#f8c94e]">Favourite<br />Sibling</p>
        </div>
        <div className="absolute left-8 top-10 h-44 w-32 -rotate-[8deg] rounded-lg border-4 border-[#e3b34c] bg-[#1d2730] p-2 shadow-xl">
          <p className="text-[11px] font-extrabold leading-tight text-white">NEW YEAR<br /><span className="text-[#f3c75a]">New Stamps!</span></p>
        </div>
        <div className="absolute left-28 top-36 h-40 w-32 rotate-[8deg] rounded-lg border-4 border-[#6c4899] bg-[#ece6dc] p-2 shadow-xl">
          <p className="text-[10px] font-bold text-[#e67ca3]">It&apos;s your</p>
          <p className="text-[12px] font-extrabold text-[#7f4f9c]">BIRTHDAY</p>
        </div>
        <div className="absolute -left-2 top-44 h-36 w-28 rotate-[10deg] rounded-lg border-4 border-[#f4b41a] bg-[#a62426] p-2 shadow-xl">
          <p className="text-[10px] font-extrabold leading-tight text-[#f7c43c]">BAND BAAJA<br />BAARAAT</p>
        </div>
      </div>

      {/* Right retro cloud & rainbow rays (desktop/tablet) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 bottom-0 hidden h-[280px] w-[300px] md:block lg:right-0 lg:w-[360px]"
        viewBox="0 0 360 280"
      >
        {/* Diagonal rainbow rays */}
        <g>
          <polygon points="180,150 220,150 110,280 50,280" fill="#a82a2a" stroke="#0c1b1c" strokeWidth="3" />
          <polygon points="220,150 265,150 175,280 110,280" fill="#d9772b" stroke="#0c1b1c" strokeWidth="3" />
          <polygon points="265,150 315,150 245,280 175,280" fill="#eab338" stroke="#0c1b1c" strokeWidth="3" />
          <polygon points="315,150 360,150 320,280 245,280" fill="#d8cca8" stroke="#0c1b1c" strokeWidth="3" />
        </g>
        {/* Retro cloud */}
        <path
          d="M110 155 C85 155, 85 115, 118 112 C128 74, 182 68, 206 94 C228 78, 268 88, 276 112 C310 112, 326 140, 306 155 Z"
          fill="#d2cbb8"
          stroke="#0c1b1c"
          strokeWidth="3.5"
        />
        <line x1="126" y1="138" x2="210" y2="138" stroke="#0c1b1c" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        <line x1="224" y1="138" x2="244" y2="138" stroke="#0c1b1c" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      </svg>

      {/* Center brand mark & title */}
      <div className="relative mx-auto flex min-h-[250px] max-w-[900px] flex-col items-center justify-center px-5 py-12 text-center sm:min-h-[290px] sm:py-16 lg:min-h-[320px]">
        <img
          src="/logo.png"
          alt="International Youth Club"
          className="mb-3 h-12 w-12 rounded-full bg-white/95 p-1 object-contain shadow-md sm:h-14 sm:w-14"
        />
        <h1 className="text-balance font-extrabold uppercase leading-[1.02] tracking-tight">
          <span
            className="block text-[#d6dbd7] drop-shadow-[0_2px_0_rgba(0,0,0,0.35)]"
            style={{ fontSize: "clamp(1.75rem, 3.6vw, 3.15rem)" }}
          >
            International Youth Club&apos;s
          </span>
          <span
            className="mt-1 block text-[#f2b82e] drop-shadow-[0_3px_0_rgba(0,0,0,0.45)]"
            style={{ fontSize: "clamp(2.35rem, 4.8vw, 4.25rem)" }}
          >
            Gift Cards
          </span>
        </h1>
      </div>
    </section>
  );
}
