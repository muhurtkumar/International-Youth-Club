import { giftCardFaqs } from "../../data/giftCardsData";

export default function GiftCardFaq() {
  return (
    <section className="border-t border-neutral-100 bg-white">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <p className="text-xs font-medium text-neutral-500">Clarity first</p>
        <h2
          className="mt-2 font-extrabold tracking-tight text-[#0b1420]"
          style={{ fontSize: "clamp(1.75rem, 3vw, 2.35rem)" }}
        >
          Frequently Asked Questions
        </h2>
        <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-neutral-600 sm:text-base">
          Still deciding if a travel gift card is right for you? These answers help you plan the
          perfect surprise.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {giftCardFaqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs sm:p-7"
            >
              <h3 className="text-base font-bold text-[#0b1420] sm:text-[17px]">
                {faq.question}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
