import { IndianRupee } from "lucide-react";

export default function PaymentsHero() {
  const stats = [
    { value: "3", label: "Methods" },
    { value: "24/7", label: "Support" },
    { value: "100%", label: "Secure" },
  ];

  return (
    <section className="w-full border-b border-neutral-200 bg-white px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
      <div className="mx-auto grid max-w-[1800px] grid-cols-1 items-center gap-7 md:grid-cols-[1.2fr_0.8fr] md:gap-8 lg:grid-cols-[1fr_0.55fr] lg:gap-16">

        {/* Left Content */}
        <div>
          <p className="mb-2 text-[12px] font-medium text-neutral-500 sm:text-[15px]">
            Payments
          </p>

          <h1 className="text-2xl leading-[0.98] font-extrabold tracking-[-0.045em] text-ink-800 sm:text-3xl md:text-4xl lg:text-[46px]">
            Payments Made Easy
          </h1>

          <p className="mt-3 text-xs font-medium text-neutral-600 sm:text-sm">
            Secure & convenient payment options
          </p>

          <p className="mt-2 text-[11px] leading-relaxed text-neutral-500 sm:text-xs">
            Find all the information you need to make payments for
            your dream vacation with complete security.
          </p>
        </div>

        {/* Right Payment Statistics Card */}
        <div className="w-full max-w-none justify-self-stretch rounded-2xl bg-[#191919] p-4 text-white sm:p-5 md:max-w-none">

          {/* Card Heading */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10">
              <IndianRupee size={16} strokeWidth={1.8} />
            </div>

            <div>
              <h2 className="text-xs font-bold sm:text-sm">
                Secure Payments
              </h2>

              <p className="text-[9px] text-white/60 sm:text-[10px]">
                Multiple payment options
              </p>
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-5 grid grid-cols-3 gap-2">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-base font-extrabold tracking-tight sm:text-lg">
                  {stat.value}
                </p>

                <p className="mt-0.5 text-[9px] text-white/60 sm:text-[10px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}