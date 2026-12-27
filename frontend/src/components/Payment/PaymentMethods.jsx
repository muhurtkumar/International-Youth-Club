import PaymentMethodCards from "../ui/PaymentMethodCards";

export default function PaymentMethods() {
  return (
    <section className="w-full border-b border-neutral-200 bg-white">
      <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="mx-auto max-w-[1800px]">

          {/* Section Heading */}
          <div>
            <p className="text-[12px] font-medium text-neutral-500 sm:text-[13px]">
              Payment Methods
            </p>

            <h2 className="mt-2 text-xl leading-tight font-extrabold tracking-[-0.045em] text-ink-800 sm:text-2xl md:text-3xl lg:text-[35px]">
              Choose Your Preferred{" "}
              <span className="text-brand-500">Option</span>
            </h2>
          </div>

          {/* Payment Method Cards */}
          <PaymentMethodCards />

        </div>
      </div>
    </section>
  );
}