import { ArrowRight, Gift } from "lucide-react";
import { useState } from "react";
import { giftCards } from "../../data/giftCardsData";

function GiftCardTile({ card }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href={`/book-now?giftCard=${encodeURIComponent(card.id)}`}
      className="group relative flex aspect-[3/4.05] w-full flex-col overflow-hidden rounded-2xl bg-neutral-200 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      {card.image && !imgFailed ? (
        <img
          src={card.image}
          alt={card.title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-neutral-200 to-neutral-300 p-6 text-center text-neutral-600">
          <Gift size={32} className="mb-2 opacity-60" aria-hidden="true" />
          <p className="text-xs font-medium">{card.image}</p>
        </div>
      )}

      {/* Bottom dark gradient scrim + card footer metadata */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
      />
      <div className="relative z-10 mt-auto p-4 text-white">
        {card.kicker && (
          <p className="text-xs font-medium text-white/90">{card.kicker}</p>
        )}
        <h3 className="mt-0.5 text-[18px] font-bold leading-snug tracking-tight drop-shadow-xs">
          {card.title}
        </h3>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-white/95">{card.amountLabel}</span>
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/25 text-white backdrop-blur-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-white/40"
          >
            <ArrowRight size={15} />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function GiftCardsGrid() {
  return (
    <section className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
      <div className="rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-xs sm:p-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {giftCards.map((card) => (
            <GiftCardTile key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
