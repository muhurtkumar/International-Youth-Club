import LookingForCards from "./LookingForCards";

export default function WhatWeLookingFor() {
  return (
    <section className="w-full border-b border-neutral-800 bg-[#191919] px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1800px]">
        {/* Section Introduction */}
        <div>
          <p className="text-[11px] font-medium text-neutral-400 sm:text-xs">
            Requirements
          </p>

          <h2 className="mt-3 text-xl leading-tight font-extrabold tracking-[-0.045em] text-white sm:text-2xl md:text-3xl lg:text-[40px]">
            What We're Looking For
          </h2>
        </div>

        {/* Requirements */}
        <LookingForCards />
      </div>
    </section>
  );
}